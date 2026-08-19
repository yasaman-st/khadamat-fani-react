import SliderHome from "../components/SliderHome";
import home3 from "../assets/images/pictures/home-3-parallax-1.jpg";
import home3jpg from "../assets/images/pictures/home-3.jpg";
import home from "../assets/images/pictures/home.jpg";
import home4 from "../assets/images/pictures/home-4.jpg";
import home2 from "../assets/images/pictures/home-2.jpg";
import homeAbout from "../assets/images/pictures/home-about.jpg";
import SectionHome from "../components/SectionHome";
import ShowSuccessPopup from "../components/ShowSuccessPopup";
import {
  Link,
  useLocation,
} from "react-router-dom";

const Home = () => {
  const location = useLocation();

  const showSuccessPopup =
    location.state?.showRequestSuccess === true;

 

  return (
    <>
      <main className="page-content">
        <SliderHome />

        <div className="container-fluid">
          <div className="row m-3 justify-content-center">
            <div className="col-lg-5 mb-3">
              <div
                className="box-info-custom"
                style={{ backgroundImage: `url(${home3jpg})` }}
              >
                <div className="box-info-custom-inner">
                  <h5 className="box-info-custom-title">
                    <Link to="./service.html?ID=1&Title=تعمیر-یخچال">
                      تعمیر یخچال
                    </Link>
                  </h5>

                  <p>
                    تقریباً هر مشکل یخچال با خدمات شرکت ما قابل رفع
                    است. ما می‌توانیم هر وضعیتی را که مربوط به یخچال
                    است، درست کنیم.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-5 mb-3">
              <div
                className="box-info-custom"
                style={{ backgroundImage: `url(${home})` }}
              >
                <div className="box-info-custom-inner">
                  <h5 className="box-info-custom-title">
                    <Link to="./service.html?ID=2&Title=تعمیر-ماشین-لباسشویی">
                      تعمیر ماشین لباسشویی
                    </Link>
                  </h5>

                  <p>
                    خواه ماشین لباسشویی شما در بارگیری از جلو باشد یا
                    از بالا، کارشناسان ما می‌توانند تعمیر سریع و
                    کارآمد را برای شروع دوباره آن انجام دهند.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-5 mb-3">
              <div
                className="box-info-custom"
                style={{ backgroundImage: `url(${home4})` }}
              >
                <div className="box-info-custom-inner">
                  <h5 className="box-info-custom-title">
                    <Link to="./service.html?ID=3&Title=تعمیر-کولر-گازی">
                      تعمیر کولر گازی
                    </Link>
                  </h5>

                  <p>
                    صرف نظر از اینکه نیاز به تعمیر، تعویض یا نگهداری
                    سیستم AC فعلی خود دارید یا قصد نصب تهویه مطبوع
                    جدید دارید، ما می‌توانیم کمک کنیم.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-5 mb-3">
              <div
                className="box-info-custom"
                style={{ backgroundImage: `url(${home2})` }}
              >
                <div className="box-info-custom-inner">
                  <h5 className="box-info-custom-title">
                    <Link to="./service.html?ID=4&Title=تعمیر-فر">
                      تعمیر فر
                    </Link>
                  </h5>

                  <p>
                    مطمئن باشید که با تیمی از متخصصان کار می‌کنید که
                    می‌توانند در هر مرحله به شما در رفع نیازهای تعمیر
                    اجاق گاز کمک کنند.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-0 bg-light position-relative d-flex justify-content-center">
            <div className="col-xl-4 mb-md-0 p-md-4 d-flex align-items-center">
              <img
                src={homeAbout}
                className="w-100"
                alt="خدمات تعمیر لوازم خانگی"
              />
            </div>

            <div className="col-xl-5 p-4 ps-md-0 d-flex flex-column justify-content-center">
              <h2>
                اجازه دهید حرفه‌ای‌های ما برای راحتی شما کار کنند!
              </h2>

              <h6 className="pt-3">
                تکنسین‌های تعمیر لوازم خانگی ما تمیز و حرفه‌ای هستند
                و خدمات تعمیراتی را ارائه می‌دهند که می‌توانید به
                آن‌ها اعتماد کنید.
              </h6>

              <p className="pt-3">
                ما کلیه لوازم خانگی اصلی از جمله ماشین لباسشویی، خشک‌کن
                لباس، یخچال، فریزر، یخ‌ساز، ماشین ظرفشویی، اجاق گاز،
                مایکروویو، هود هواکش و دفع زباله را سرویس می‌دهیم.
              </p>
            </div>
          </div>

          <section
            className="bg-image-filter bg-image bg-image-fixed section-xxl my-5"
            style={{ backgroundImage: `url(${home3})` }}
          >
            <div className="shell filter-inner-wrap">
              <div className="range range-xs-center text-center">
                <div className="cell-xs-10 cell-sm-8 cell-md-6">
                  <h2 className="text-white veil reveal-md-block">
                    <span className="small text-white">
                      راه‌حل‌های تعمیر مقرون‌به‌صرفه
                    </span>

                    با کیفیت بالا و دوستانه
                    <br />
                    خدمات با قیمت منصفانه
                  </h2>

                  <Link className="btn btn--btn px-2 py-3" to="/contact">
                    با ما تماس بگیرید
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <SectionHome />
        </div>
      </main>

      {showSuccessPopup && (<ShowSuccessPopup />)}
    </>
  );
};

export default Home;