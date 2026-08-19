import home111 from '../assets/images/pictures/home-111.jpg';
import home112 from '../assets/images/pictures/home-112.jpg';
import home113 from '../assets/images/pictures/home-113.jpg'
import { Link } from "react-router-dom";
const SectionHome = () => {
    return(
        <section className="rounded-3 bg--slidbar--color px-3 py-3 mb-5 list-group-item-secondary">
          <div className="pt-2 pe-2">
            <h2 className="pb-2">
              <span className="small">آخرین خبرها</span>خبرها و رویدادها
            </h2>
          </div>
          <div className="container bg-transparent w-80">
            <div className="d-flex flex-column flex-md-row justify-content-center">
              <div className="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
                <div
                  className="card text-end card--margin"
                  style={{ width: "25rem" }}
                >
                  <img
                    src={home111}
                    className="card-img-top"
                    alt="..."
                  />
                  <div className="card-body">
                    <h5 className="card-title">
                      چگونه یک محدوده گاز را تعمیر کنیم؟
                    </h5>
                    <p className="card-text">
                      اگر مشعل های اجاق گاز شما روشن نمی شود یا اجاق گاز گرم نمی
                      شود، معمولاً می توانید مشکل را در پنج دقیقه حل کنید و در
                      هزینه یک تماس سرویس صرفه جویی کنید.
                    </p>
                    <Link to="#" className="btn btn--color mb-2">
                      ادامه
                    </Link>
                    <div className="card-footer text-muted bg-transparent">
                      <div className="text-start">
                        <span>1400/2/20</span>
                        <span className="bi bi-calendar-week"></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-4  d-flex justify-content-center">
                <div
                  className="card text-end card--margin"
                  style={{ width: "25rem" }}
                >
                  <img
                    src={home112}
                    className="card-img-top"
                    alt="..."
                  />
                  <div className="card-body">
                    <h5 className="card-title">
                      20 ابزاری که هر صاحب خانه باید داشته باشد
                    </h5>
                    <p className="card-text">
                      احتمالاً یک چکش دارید، اما این فقط یک شروع است. این 20
                      ابزار و ...دستگاه فوق ستاره برای پروژه های خانگی و تعمیرات
                      هستند...
                    </p>
                    <Link to="#" className="btn btn--color mb-2">
                      ادامه
                    </Link>
                    <div className="card-footer text-muted bg-transparent">
                      <div className="text-start">
                        <span>1400/6/7</span>
                        <span className="bi bi-calendar-week"></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-6 col-lg-4 d-flex d-md-none d-lg-flex justify-content-center ">
                <div
                  className="card text-end card--margin"
                  style={{ width: "25rem" }}
                >
                  <img
                    src={home113}
                    className="card-img-top"
                    alt="..."
                  />
                  <div className="card-body">
                    <h5 className="card-title">آموزش تعمیر تبلت اندروید</h5>
                    <p className="card-text">
                      آیا به خدمات تعمیر تبلت نیاز دارید؟ عاشق تبلت خود آسان
                      است، زیرا ترکیبی عالی از اندازه و عملکرد را ارائه می دهد.
                      چه برای کار، مدرسه یا بازی از آن استفاده کنید...
                    </p>
                    <Link to="#" className="btn btn--color mb-2">
                      ادامه
                    </Link>
                    <div className="card-footer text-muted bg-transparent">
                      <div className="text-start">
                        <span>1400/11/1</span>
                        <span className="bi bi-calendar-week"></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    )
}
export default SectionHome