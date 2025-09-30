import React from "react";
import Slider from "react-slick";
import c1 from '../assets/banners/c1.webp';
import c2 from '../assets/banners/c2.webp';
import c3 from '../assets/banners/c3.webp';
import c4 from '../assets/banners/c4.webp';
import '../styles/OfferCarousel.css';

const images = [c1, c2, c3, c4];

function OfferCarousel() {
  const settings = {
    dots: true,             // show bottom dots
    infinite: true,          // loop infinitely
    speed: 500,              // transition speed in ms
    slidesToShow: 1,         // show 1 slide at a time
    slidesToScroll: 1,       // scroll 1 slide at a time
    autoplay: true,          // automatic sliding
    autoplaySpeed: 3000,     // slide every 3 seconds
    arrows: true,            // show left/right arrows
    pauseOnHover: true,      
  };

  return (
    <div className="carousel-wrapper">
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index}>
            <img src={img} alt={`Slide ${index + 1}`} className="carousel-image"/>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default OfferCarousel;
