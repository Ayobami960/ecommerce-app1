import React, { useRef, useState } from "react";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";

import Img from "../../assets/apple_watch.webp";
import Img1 from "../../assets/apple_watch1.webp";
import Img2 from "../../assets/apple_watchr2.webp";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const images = [Img, Img1, Img2];

const ProductZoom = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const zoomSliderBig = useRef(null);
  const zoomSliderSml = useRef(null);

  const goto = (index) => {
    setActiveIndex(index);
    zoomSliderBig.current.swiper.slideTo(index);
    zoomSliderSml.current.swiper.slideTo(index);
  };

  return (
    <div className="flex gap-3 h-112.5">
      {/* Thumbnails */}
      <div className="w-[15%]">
        <Swiper
          ref={zoomSliderSml}
          direction="vertical"
          slidesPerView={5}
          spaceBetween={0}
          modules={[Navigation]}
          className="h-full"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div
                onClick={() => goto(index)}
                className={`rounded-md overflow-hidden cursor-pointer border transition
                  ${activeIndex === index ? "border-black" : "border-transparent"}
                `}
              >
                <img
                  src={img}
                  alt="thumbnail"
                  className="w-full h-20 object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main zoom slider */}
      <div className="flex-1 border border-gray-400 rounded-md overflow-hidden bg-white ">
        <Swiper
          ref={zoomSliderBig}
          slidesPerView={1}
          spaceBetween={0}
          className="h-full"
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            zoomSliderSml.current.swiper.slideTo(swiper.activeIndex);
          }}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index} className="h-full flex">
              <InnerImageZoom
                src={img}
                zoomType="hover"
                zoomScale={1.3}
                className="w-full h-full"
                imgAttributes={{
                  className: "w-full h-full object-cover",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductZoom;
