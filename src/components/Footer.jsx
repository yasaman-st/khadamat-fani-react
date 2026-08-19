import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="container-fluid bg-dark">
      <div className="container pt-3 pb-3 pb-md-0">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 d-flex justify-content-between">
          <div className="col col-md-3 my-1 p-1">
            <header>
              <h6 className="border--bottom text--color--footer">
                بخش های سایت
              </h6>
            </header>
            <section className="row line--height">
              <ul className="row pe-1 style--card--ul">
                <li className="">
                  <span className="px-1 text-muted">{">"}</span>
                  <Link className="text--link--footer" to="....">
                    قوانین و مقررات
                  </Link>
                </li>
                <li className="">
                  <span className="px-1 text-muted">{">"}</span>
                  <Link className="text--link--footer" to="...">
                    خدمات ما
                  </Link>
                </li>
                <li className="">
                  <span className="px-1 text-muted">{">"}</span>
                  <Link className="text--link--footer" to="/aboutUS">
                    درباره ما
                  </Link>
                </li>
              </ul>
            </section>
          </div>
          <div className="col col-md-5  my-1">
            <header>
              <h6 className="border--bottom text--color--footer">تماس با ما</h6>
            </header>
            <section className="row line--height">
              <div className="row style--card--ul">
                <div className="row me-lg-1">
                  <span className="col-1 p-0 color--icon--F bi bi-geo-alt mt-1 text-center text-lg-end"></span>
                  <div className="col-11 me-0 pe-0 text-break">
                    <Link className="text--link--footer" to="/contactUs">
                      صومعه سرا-خیابان سردارجنگل-ضلع جنوبی میدان سردار جنگل-
                      خدمات فنی روشن یوسف نژاد
                    </Link>
                  </div>
                </div>
                <div className="row me-lg-1">
                  <span className="col-1 p-0 color--icon--F bi bi-telephone-inbound text-center text-lg-end"></span>
                  <div className="col-11 me-0 pe-0 text-break">
                    <Link className="text--link--footer" to="/contactUs">
                      013-4432-7413
                    </Link>
                  </div>
                </div>
                <div className="row me-lg-1">
                  <span className="col-1 p-0 color--icon--F bi bi-envelope text-center text-lg-end"></span>
                  <div className="col-11 me-0 pe-0 text-break">
                    <Link className="text--link--footer" to="/contactUs">
                      Info@khadamate-fani.ir
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <div className="col col-md-4 my-1 p-1">
            <header>
              <h6 className="border--bottom text--color--footer">نقشه مسیر</h6>
            </header>
            <section
              className="row line--height"
              style={{ borderRadius: "5px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d198.3458638456765!2d49.31116983700163!3d37.306180992070196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x401fd1fc680b5759%3A0xd17033ce48be8018!2z2K7Yr9mF2KfYqiDZgdmG24wg2LHZiNi02YYg24zZiNiz2YEg2YbamNin2KfYjSwgR2lsYW4gUHJvdmluY2UsIFNvbWVoIFNhcmEsIFNhcnNoYWQgQmx2ZCwgODg0NitDRkosIElyYW4!3m2!1d37.30609!2d49.3111385!5e0!3m2!1sen!2s!4v1663086118537!5m2!1sen!2s"
                width="150"
                height="150"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقعیت شرکت روی نقشه"
              />
            </section>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
