import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';


import bags from "../../assets/bags.png";
import beauty from "../../assets/beauty.png";
import fashion from "../../assets/fashion.png";
import electronics from "../../assets/electronics.png";
import groceries from "../../assets/groceries.png";
import footwear from "../../assets/footwear.png";
import jewellers from "../../assets/jewellers.png";
import wellness from "../../assets/wellness.png";


const HomeCatSlider = () => {
  return (
    <div className="homeCatSlider pt-4 py-8!">
      <div className='container'>
        <Swiper
          slidesPerView={8}
          spaceBetween={10}
          navigation={true}
          modules={[Navigation]}
          className="sliderHome">

          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={fashion}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Fashion</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={electronics}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Electronics</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={bags}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Bags</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={footwear}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Footwear</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={groceries}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Groceries</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={beauty}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Beauty</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={wellness}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Wellness</h3>
              </div>

            </Link>

          </SwiperSlide>

        
          <SwiperSlide>
            <Link to={"/"}>
              <div className='item py-7! px-3! bg-white rounded-sm text-center flex items-center justify-center flex-col'>
                <img
                  src={jewellers}
                  alt='Banner slide'
                  className='w-15 transition-all'
                />
                <h3 className='text-[15px] font-medium mt-3'>Jewellers</h3>
              </div>

            </Link>

          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}

export default HomeCatSlider