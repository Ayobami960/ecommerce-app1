// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';

import banner1 from "../../assets/banner1.webp";
import banner2 from "../../assets/banner2.webp";
import banner3 from "../../assets/banner3.webp";
import banner4 from "../../assets/banner4.webp";

// import required modules
import { Navigation } from 'swiper/modules';
import BannerBox from '../BannerBox';


const AdsBannerSlider = (props) => {
    return (
        <div className='py-5! w-full smlBtn'>
            <Swiper
                slidesPerView={props.items}
                spaceBetween={10}
                navigation={true}
                modules={[Navigation]}
                className="mySwiper">
                <SwiperSlide>
                  <BannerBox img={banner1} link={'/'}/>
                </SwiperSlide>
                <SwiperSlide>
                  <BannerBox img={banner2} link={'/'}/>
                </SwiperSlide>
                <SwiperSlide>
                  <BannerBox img={banner3} link={'/'}/>
                </SwiperSlide>
                <SwiperSlide>
                  <BannerBox img={banner4} link={'/'}/>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default AdsBannerSlider