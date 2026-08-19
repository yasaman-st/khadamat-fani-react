import RoushanLogo from "../assets/images/RoushanLogo/RoushanLogo.png";
import { Link } from "react-router-dom";
import Nav from "./Nav";

const Navbar = () => {
  return (
    <header className="page-head">
      <div
        className="col-12 list-group-item-secondary d-none d-lg-flex justify-content-between align-items-center "
        style={{height: "32px"}}
      >
        <span
          className="small col-5 px-3 d-flex align-items-center"
          style={{height:"32px"}}
        >
          به مرکز خدمات ما خوش آمدید! ما برای راحتی شما کار می کنیم!
        </span>
        <div
          className="col-5 d-none d-lg-flex justify-content-end align-items-center"
          style={{height:"32px"}}
        >
          <div className="px-3">
            <Link to="#">
              <i className="far fa-paper-plane text-muted mx-2"></i>
            </Link>
            <Link to="#">
              <span className="bi bi-whatsapp text-muted mx-1"> </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-3">
        <div
          className="col-12 d-none d-lg-flex justify-content-between align-items-center"
          style={{height:"130px"}}
        >
          <div
            className="col-3 d-flex justify-content-center align-items-center"
            style={{height: "100px"}}
          >
            <div className=" d-flex align-items-center justify-content-center pe-2">
              <img
                src={RoushanLogo}
                className="mx-2"
                width="210"
                height="170"
                alt="Home service"
              />
              <div className="row">
                <Link style={{textDecoration:"none"}} to="/">
                  <span className="brand-logo brand--hover fs-5 mx-2">
                    خدمات خانه
                  </span>
                </Link>
                <span className="brand-logo text-muted small mx-2">
                  تعمیر لوازم خانگی
                </span>
              </div>
            </div>
          </div>
          <div
            className="col-3  d-flex justify-content-center align-items-center"
            style={{height: "100px"}}
          >
            <span className="bi bi-telephone-inbound color--icon--B"></span>
            <div className="row mx-1">
              <span className="small text-muted mx-2">
                پشتیبانی از مشتری و فروش
              </span>
              <Link className="text-decoration-none" to="/contactUs">
                <span className="brand--hover mx-2">013-4432-7413</span>
              </Link>
            </div>
          </div>
          <div
            className="col-3 d-flex justify-content-center align-items-center"
            style={{height: "100px"}}
          >
            <Link>
              <span className="bi bi-geo-alt  color--icon--B"></span>
            </Link>
            <div className="row mx-1 pt-3">
              <span className="small text-muted mx-2">اطلاعات آدرس</span>
              <Link
                className="text-decoration-none text-break"
                to="/contactUs"
              >
                <p className="brand--hover mx-2">
                  گیلان - صومعه سرا - خیابان سردارجنگل - خدمات فنی روشن یوسف
                  نژاد
                </p>
              </Link>
            </div>
          </div>
          <div
            className="col-3 d-flex justify-content-center align-items-center"
            style={{height: "100px"}}
          >
            <Link to="#">
              <span className="bi bi-clock  color--icon--B"></span>
            </Link>
            <div className="row mx-1">
              <span className="small text-muted mx-2">ساعات کاری</span>
              <Link
                className="text-decoration-none text-break"
                to="/contactUs"
              >
                <span className="brand--hover mx-2">
                  شنبه-پنجشنبه : 9:00-20:00
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
     <Nav />
    </header>
  );
};
export default Navbar;
