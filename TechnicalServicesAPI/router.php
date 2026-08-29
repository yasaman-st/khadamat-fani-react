<?php
declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(E_ALL);

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = $path !== '/' ? rtrim($path, '/') : '/';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Cache-Control: no-store');

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function response(array $data, int $statusCode = 200): never
{
    http_response_code($statusCode);

    $json = json_encode(
        $data,
        JSON_UNESCAPED_UNICODE
        | JSON_UNESCAPED_SLASHES
        | JSON_INVALID_UTF8_SUBSTITUTE
    );

    if ($json === false) {
        http_response_code(500);
        echo '{"status":"error","message":"JSON encoding failed"}';
        exit;
    }

    echo $json;
    exit;
}

function readJson(string $file): array
{
    if (!is_file($file)) {
        return [];
    }

    $content = file_get_contents($file);

    if ($content === false || trim($content) === '') {
        return [];
    }

    $data = json_decode($content, true);

    return is_array($data) ? $data : [];
}

function saveRequest(string $file, array $request): array
{
    $handle = fopen($file, 'c+');

    if ($handle === false) {
        throw new RuntimeException('Cannot open requests data file.');
    }

    try {
        if (!flock($handle, LOCK_EX)) {
            throw new RuntimeException('Cannot lock requests data file.');
        }

        rewind($handle);
        $content = stream_get_contents($handle);
        $items = [];

        if (is_string($content) && trim($content) !== '') {
            $decoded = json_decode($content, true);
            $items = is_array($decoded) ? $decoded : [];
        }

        $lastId = 0;

        foreach ($items as $item) {
            $lastId = max($lastId, (int)($item['id'] ?? 0));
        }

        $request['id'] = $lastId + 1;
        $items[] = $request;

        $json = json_encode(
            $items,
            JSON_UNESCAPED_UNICODE
            | JSON_UNESCAPED_SLASHES
            | JSON_PRETTY_PRINT
            | JSON_INVALID_UTF8_SUBSTITUTE
        );

        if ($json === false) {
            throw new RuntimeException('Cannot encode requests data.');
        }

        rewind($handle);

        if (!ftruncate($handle, 0) || fwrite($handle, $json) === false) {
            throw new RuntimeException('Cannot write requests data file.');
        }

        fflush($handle);
        flock($handle, LOCK_UN);

        return $request;
    } finally {
        fclose($handle);
    }
}

function sendSms(array $request): array
{
    $apiKey = 'domDuv23fzjXVkHbgZGV9VCYsZeytGanuRkcQNjylzDS4MW7jq';
    $url = 'https://api.iranpayamak.com/ws/v1/sms/pattern';

    $smsPayload = [
        'code' => 'ldnaCxfdAl',
        'attributes' => [
            'name' => $request['name'],
            'phone' => $request['phone'],
            'service' => $request['serviceId'],
            'description' => $request['description']
        ],
        'recipient' => "09037269312",
        'line_number' => '50002178584000',
        'number_format' => 'english'
    ];

    $requestBody = json_encode(
        $smsPayload,
        JSON_UNESCAPED_UNICODE
        | JSON_UNESCAPED_SLASHES
        | JSON_INVALID_UTF8_SUBSTITUTE
    );

    if ($requestBody === false) {
        return [
            'status' => 'error',
            'message' => 'SMS payload encoding failed'
        ];
    }

    $ch = curl_init($url);

    if ($ch === false) {
        return [
            'status' => 'error',
            'message' => 'Cannot initialize cURL'
        ];
    }

    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Accept: application/json',
            'Api-Key: ' . $apiKey,
            'Content-Type: application/json; charset=utf-8'
        ],
        CURLOPT_POSTFIELDS => $requestBody,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 30
    ]);

    $rawResponse = curl_exec($ch);
    $httpStatus = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    if ($rawResponse === false) {
        return [
            'status' => 'error',
            'httpStatus' => $httpStatus,
            'message' => $curlError !== '' ? $curlError : 'SMS request failed'
        ];
    }

    $decodedResponse = json_decode($rawResponse, true);

    return [
        'httpStatus' => $httpStatus,
        'response' => is_array($decodedResponse)
            ? $decodedResponse
            : [
                'status' => 'error',
                'message' => 'Invalid JSON received from SMS provider',
                'rawResponse' => $rawResponse
            ]
    ];
}

function validateServiceRequest(array $input): array
{
    $name = trim((string)($input['name'] ?? ''));
    $phone = trim((string)($input['phone'] ?? ''));
    $serviceIdRaw = $input['serviceId'] ?? null;
    $description = trim((string)($input['description'] ?? ''));

    $errors = [];

    if ($name === '') {
        $errors['name'] = 'Name is required.';
    } elseif (mb_strlen($name, 'UTF-8') > 50) {
        $errors['name'] = 'Name must not exceed 50 characters.';
    }

    if (!preg_match('/^[0-9]{11}$/', $phone)) {
        $errors['phone'] = 'Phone must contain exactly 11 digits.';
    }

    $serviceId = filter_var(
        $serviceIdRaw,
        FILTER_VALIDATE_INT,
        ['options' => ['min_range' => 0, 'max_range' => 99]]
    );

    if ($serviceId === false) {
        $errors['serviceId'] = 'ServiceId must be an integer between 0 and 99.';
    }

    if ($description === '') {
        $errors['description'] = 'Description is required.';
    } elseif (mb_strlen($description, 'UTF-8') > 50) {
        $errors['description'] = 'Description must not exceed 50 characters.';
    }

    if ($errors !== []) {
        response([
            'status' => 'error',
            'message' => 'Validation failed.',
            'errors' => $errors
        ], 422);
    }

    return [
        'name' => $name,
        'phone' => $phone,
        'serviceId' => (int)$serviceId,
        'description' => $description
    ];
}

$servicesFile = __DIR__ . '/data/services.json';
$brandsFile = __DIR__ . '/data/brands.json';
$requestsFile = __DIR__ . '/data/requests.json';

try {
    if ($method === 'GET' && $path === '/ok') {
        response([
            'status' => 'ok',
            'message' => 'Technical Services API is running'
        ]);
    }

    if ($method === 'GET' && $path === '/help') {
        response([
            'project' => 'خدمات فنی',
            'version' => '1.3',
            'cors' => true,
            'endpoints' => [
                [
                    'method' => 'GET',
                    'url' => '/ok',
                    'description' => 'بررسی وضعیت API'
                ],
                [
                    'method' => 'GET',
                    'url' => '/help',
                    'description' => 'نمایش مستندات API'
                ],
                [
                    'method' => 'GET',
                    'url' => '/services',
                    'description' => 'دریافت همه خدمات'
                ],
                [
                    'method' => 'GET',
                    'url' => '/services/{id}',
                    'description' => 'دریافت یک خدمت بر اساس شناسه'
                ],
                [
                    'method' => 'GET',
                    'url' => '/brands',
                    'description' => 'دریافت همه برندها'
                ],
                [
                    'method' => 'GET',
                    'url' => '/brands/{id}',
                    'description' => 'دریافت یک برند بر اساس شناسه'
                ],
                [
                    'method' => 'GET',
                    'url' => '/request-service',
                    'description' => 'ثبت درخواست، ذخیره در requests.json و ارسال پیامک',
                    'queryParameters' => [
                        'name' => 'الزامی، حداکثر 50 کاراکتر',
                        'phone' => 'الزامی، دقیقاً 11 رقم',
                        'serviceId' => 'الزامی، عدد صحیح بین 0 و 99',
                        'description' => 'الزامی، حداکثر 50 کاراکتر'
                    ],
                    'example' => '/request-service?name=محمدرضا&phone=09037269312&serviceId=1&description=تعمیر%20لباسشویی'
                ]
            ]
        ]);
    }

    if ($method === 'GET' && $path === '/services') {
        $data = readJson($servicesFile);

        response([
            'status' => 'success',
            'count' => count($data),
            'data' => $data
        ]);
    }

    if ($method === 'GET' && preg_match('#^/services/([0-9]+)$#', $path, $matches)) {
        $id = (int)$matches[1];

        foreach (readJson($servicesFile) as $item) {
            if ((int)($item['id'] ?? 0) === $id) {
                response([
                    'status' => 'success',
                    'data' => $item
                ]);
            }
        }

        response([
            'status' => 'error',
            'message' => 'Service not found'
        ], 404);
    }

    if ($method === 'GET' && $path === '/brands') {
        $data = readJson($brandsFile);

        response([
            'status' => 'success',
            'count' => count($data),
            'data' => $data
        ]);
    }

    if ($method === 'GET' && preg_match('#^/brands/([0-9]+)$#', $path, $matches)) {
        $id = (int)$matches[1];

        foreach (readJson($brandsFile) as $item) {
            if ((int)($item['id'] ?? 0) === $id) {
                response([
                    'status' => 'success',
                    'data' => $item
                ]);
            }
        }

        response([
            'status' => 'error',
            'message' => 'Brand not found'
        ], 404);
    }

    if ($method === 'GET' && $path === '/request-service') {
        $request = validateServiceRequest($_GET);

        $request['created_at'] = date(DATE_ATOM);
        $request = saveRequest($requestsFile, $request);

        $smsResult = sendSms($request);

        $smsAccepted = ($smsResult['httpStatus'] ?? 0) >= 200
            && ($smsResult['httpStatus'] ?? 0) < 300;

        response([
            'status' => $smsAccepted ? 'success' : 'partial_success',
            'message' => $smsAccepted
                ? 'Request saved and SMS request submitted.'
                : 'Request saved, but SMS submission was not successful.',
            'data' => $request,
            'sms' => $smsResult
        ], $smsAccepted ? 201 : 202);
    }

    response([
        'status' => 'error',
        'message' => 'Endpoint not found'
    ], 404);
} catch (Throwable $exception) {
    response([
        'status' => 'error',
        'message' => 'Internal server error'
    ], 500);
}
