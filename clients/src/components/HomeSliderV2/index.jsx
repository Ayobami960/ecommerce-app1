
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// import required modules
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';

import banner_v1 from "../../assets/bannerv1.jpg"
import banner_v2 from "../../assets/bannerv2.jpg"
import Button from '@mui/material/Button';


const HomeBannerV2 = () => {
    return (

        <Swiper
            loop={true}
            spaceBetween={30}
            effect={"fade"}
            navigation={true}
            pagination={{
                clickable: true
            }}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false
            }}

            modules={[EffectFade, Navigation, Pagination, Autoplay]}
            className="homeSliderV2">
            <SwiperSlide>
                <div className='item w-full rounded-md overflow-hidden relative'>
                    <img src={banner_v1} alt="" />
                    <div className='info absolute top-16 -right-full opacity-0 w-[50%] z-50 p-8!
                        flex items-center flex-col justify-center transition-all duration-700'>
                        <h4 className='text-[20px] font-medium w-full text-left mb-3! relative -right-full opacity-0 '>Big Saving Days Sale</h4>
                        <h2 className='text-[35px] font-semibold w-full relative -right-full opacity-0'>Women Solid Round Green T-Shirt</h2>

                        <h3 className='flex items-center gpa-3 text-[18px] font-medium w-full text-left relative -right-full opacity-0
                            mt-3 mb-3 '>Starting At Only <span className='text-[#ff5252] text-[30px] ml-2! font-semibold'>$59.00</span></h3>

                        <div className='w-full relative -right-full opacity-0 btn_'>
                            <Button className='uppercase! btn-org '>Shop now</Button>
                        </div>
                    </div>
                </div>
            </SwiperSlide>

            <SwiperSlide>
                <div className='item w-full rounded-md overflow-hidden relative'>
                    <img src={banner_v2} alt="" />
                    <div className='info absolute top-16 -right-full opacity-0 w-[50%] z-50 p-8!
                        flex items-center flex-col justify-center transition-all duration-700'>
                        <h4 className='text-[20px] font-medium w-full text-left mb-3! relative -right-full opacity-0'>Big Saving Days Sale</h4>
                        <h2 className='text-[35px] font-semibold w-full relative -right-full opacity-0'>Apple iphone 13 128 GB, Pink </h2>

                        <h3 className='flex items-center gpa-3 text-[18px] font-medium w-full text-left
                            mt-3 mb-3 relative -right-full opacity-0'>Starting At Only <span className='text-[#ff5252] text-[30px] font-semibold ml-2!'>$1000.00</span></h3>

                        <div className='w-full relative -right-full opacity-0 btn_'>
                            <Button className='uppercase! btn-org '>Shop now</Button>
                        </div>
                    </div>
                </div>

            </SwiperSlide>
        </Swiper>

    )
}

export default HomeBannerV2