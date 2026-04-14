import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

import banner1 from "../../assets/banner_1.jpg"
import banner2 from "../../assets/banner_2.jpg"
import banner3 from "../../assets/banner_3.jpg"
import banner4 from "../../assets/banner_4.jpg"


// import required modules
import { Autoplay, Navigation } from 'swiper/modules';

const HomeSlider = () => {
    return (
        <div className='homeSlider py-3!'>
            <div className='container'>
                <Swiper
                    loop={true}
                    spaceBetween={10}
                    navigation={true}
                    modules={[Navigation, Autoplay]}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false
                    }}
                    className="sliderHome">
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img
                                src={banner1}
                                alt='Banner slide' className='w-full'
                            />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img
                                src={banner2}
                                alt='Banner slide' className='w-full'
                            />
                        </div>

                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img
                                src={banner3}
                                alt='Banner slide' className='w-full'
                            />
                        </div>

                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='item rounded-[20px] overflow-hidden'>
                            <img
                                src={banner4}
                                alt='Banner slide' className='w-full'
                            />
                        </div>

                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    )
}

export default HomeSlider