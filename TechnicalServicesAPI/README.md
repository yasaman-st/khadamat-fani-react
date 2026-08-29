# خدمات فنی

اجرای محلی:

```bash
php -S 0.0.0.0:8000 router.php
```

نمونه ثبت درخواست:

```text
http://localhost:8000/request-service?name=محمدرضا&phone=09037269312&serviceId=1&description=تعمیر%20لباسشویی
```

مستندات:

```text
http://localhost:8000/help
```

برای اجرای endpoint پیامک، افزونه cURL در PHP باید فعال باشد. پوشه data نیز باید دسترسی نوشتن داشته باشد.
