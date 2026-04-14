// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';

import banner_v1 from "../../assets/AdsBannerSliderV1.png"
import banner_v2 from "../../assets/AdsBannerSliderV2.jpg"
import banner_v3 from "../../assets/AdsBannerSliderV3.jpg"
import banner_v4 from "../../assets/AdsBannerSliderV4.jpg"


// import required modules
import { Navigation } from 'swiper/modules';
import BannerBoxV2 from '../bannerBoxV2';


const AdsBannerSliderV2 = (props) => {
  return (
    <div className='py-5! w-full smlBtn'>
      <Swiper
        slidesPerView={props.items}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper">
        <SwiperSlide>

          <BannerBoxV2
            info="left"
            image={banner_v1}
            title="Buy Men`s Bags with low price"
            price="$50.00"
            link="/"
          />
        </SwiperSlide>
        <SwiperSlide>
          <BannerBoxV2 
          info="left"
            image={banner_v2}
            title="Buy Apple Iphone"
            price="$200.00"
            link="/"
          />
        </SwiperSlide>
        <SwiperSlide>
          <BannerBoxV2 
          info="right"
            image={banner_v3}
            title="Buy Men's Footwear with low price"
            price="$100.00"
            link="/"
          />
        </SwiperSlide>
        <SwiperSlide>
          <BannerBoxV2 
          info="right"
            image={banner_v4}
            title="Buy women with low price"
            price="$129.00"
            link="/"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default AdsBannerSliderV2