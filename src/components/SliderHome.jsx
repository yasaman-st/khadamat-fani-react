import slider1 from "../assets/images/pictures/slider1.jpg";
import slider2 from "../assets/images/pictures/slide2.jpg";
import { useEffect, useRef } from "react";
import Carousel from "bootstrap/js/dist/carousel";
const SliderHome = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = new Carousel(carouselRef.current, {
      interval: 3000,
      ride: "carousel",
      pause: false,
      wrap: true,
    });

    carousel.cycle();

    return () => {
      carousel.dispose();
    };
  }, []);
  return (
    <div
      id="carouselExampleIndicators"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="اسلاید اول"
        />

        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="1"
          aria-label="اسلاید دوم"
        />

        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="2"
          aria-label="اسلاید سوم"
        />
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active" data-bs-interval="6000">
          <img src={slider1} className="d-block w-100" alt="اسلاید اول" />
        </div>

        <div className="carousel-item" data-bs-interval="6000">
          <img src={slider2} className="d-block w-100" alt="اسلاید دوم" />
        </div>

        <div className="carousel-item" data-bs-interval="6000">
          <img src={slider1} className="d-block w-100" alt="اسلاید سوم" />
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">قبلی</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">بعدی</span>
      </button>
    </div>
  );
};
export default SliderHome;
