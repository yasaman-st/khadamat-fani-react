import { Link } from "react-router-dom";
const ContactUs = () => {
  return (
    <main className="container  my-5 d-flex justify-content-center">
      <div className="col-10 bg-light rounded-top rounded-bottom">
        <div className="color--header--service rounded-top">
          <div className="padding--x pt-2">تماس با ما</div>
          <div className="mx-3 px-4">
            <hr className="my-2" />
          </div>
        </div>
        <div className=" d-flex justify-content-center mt-3">
          <section className="col-10 py-2">
            <div className="d-flex align-items-start align-items-lg-center py-1">
              <span className="bi bi-geo-alt color--icon--B pt-1"></span>
              <Link className="text-decoration-none hover--sec" to="">
                <span className="mx-2">
                  گیلان - صومعه سرا - خیابان سردارجنگل - ضلع جنوبی میدان
                  سردارجنگل - خدمات فنی روشن یوسف نژاد
                </span>
              </Link>
            </div>
            <div className="d-flex align-items-start align-items-lg-center py-1">
              <span className="bi bi-telephone-inbound color--icon--B pt-1"></span>
              <Link className="text-decoration-none hover--sec" to="">
                <span className="px-2">013-4432-7413</span>
              </Link>
            </div>
            <div className="d-flex align-items-start align-items-lg-center py-1">
              <span className="bi bi-envelope color--icon--B pt-1"></span>
              <Link className="text-decoration-none hover--sec" to="">
                <span className="px-2">Info@khadamate-fani.ir</span>
              </Link>
            </div>
            <div className="d-flex align-items-start align-items-lg-center py-1">
              <span className="bi bi-clock color--icon--B pt-1"></span>
              <Link className="text-decoration-none hover--sec" to="">
                <span className="px-2">شنبه - پنجشنبه : 9:00 - 20:00</span>
              </Link>
            </div>
            <div className="mx-3 mt-3">
              <div className="text-start">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d198.3458638456765!2d49.31116983700163!3d37.306180992070196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x401fd1fc680b5759%3A0xd17033ce48be8018!2z2K7Yr9mF2KfYqiDZgdmG24wg2LHZiNi02YYg24zZiNiz2YEg2YbamNin2K8sIEdpbGFuIFByb3ZpbmNlLCBTb21laCBTYXJhLCBTYXJzaGFkIEJsdmQsIDg4NDYrQ0ZKLCBJcmFu!3m2!1d37.30609!2d49.3111385!5e0!3m2!1sen!2s!4v1663086118537!5m2!1sen!2s"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقعیت روی نقشه"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
export default ContactUs;
