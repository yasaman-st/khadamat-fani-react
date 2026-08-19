import { useNavigate } from "react-router-dom";
const ShowSuccessPopup = () => {
    const navigate = useNavigate();
  const closeSuccessPopup = () => {
    navigate("/", {
      replace: true,
      state: null,
    });
  };
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{
        zIndex: 99999,
        backgroundColor: "rgba(0, 0, 0, 0.65)",
      }}
      dir="rtl"
    >
      <div
        className="card border-0 shadow-lg rounded-4 text-center w-100 position-relative"
        style={{ maxWidth: "480px" }}
      >
        <button
          type="button"
          className="btn-close position-absolute top-0 start-0 m-3"
          aria-label="بستن"
          onClick={closeSuccessPopup}
        />

        <div className="card-body p-4 p-md-5">
          <div
            className="d-flex align-items-center justify-content-center mx-auto mb-4 rounded-circle bg-success bg-opacity-10 text-success"
            style={{
              width: "75px",
              height: "75px",
              fontSize: "42px",
              fontWeight: "bold",
            }}
          >
            ✓
          </div>

          <h2 className="fw-bold text-dark mb-3">درخواست شما ارسال شد</h2>

          <p className="text-secondary fs-5 lh-lg mb-0">
            درخواست شما با موفقیت ثبت شد.
            <br />
            به‌زودی با شما تماس خواهیم گرفت.
          </p>
        </div>
      </div>
    </div>
  );
};
export default ShowSuccessPopup;
