import AdsBannerSlider from '../../components/AdsBannerSlider';
import HomeCatSlider from '../../components/HomeCatSlider'
import HomeSlider from '../../components/HomeSlider'
// import { LiaCarSideSolid } from "react-icons/lia"
import { TbTruckDelivery } from "react-icons/tb";
import banner_v3 from "../../assets/bannerv3.jpg"
import banner_v4 from "../../assets/bannerv4.jpg"

import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"

import { useState } from 'react';
import ProductsSlider from '../../components/ProductsSlider';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import BlogItem from '../../components/BlogItem';

import HomeBannerV2 from '../../components/HomeSliderV2';
import BannerBoxV2 from '../../components/bannerBoxV2';
import AdsBannerSliderV2 from '../../components/AdsBannerSliderV2';

const Home = () => {

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }
  return (
    <>
      <HomeSlider />

      <section className='py-6!'>
        <div className='container flex   gap-5!'>
          <div className='part1 w-[70%]'>
            <HomeBannerV2 />
          </div>
          <div className='part2 w-[30%]  flex items-center  justify-between flex-col'>
            <BannerBoxV2
              info="right"
              image={banner_v3}
              title="Buy women with low price"
              price="$129.00"
              link="/"
            />
            <BannerBoxV2
              info="right"
              image={banner_v4}
              title="Buy Men's Footwear with low price"
              price="$140.00"
              link="/"
            />
          </div>
        </div>
      </section>
      <HomeCatSlider />

      <section className='bg-white py-8!'>
        <div className='container'>
          <div className='flex items-center justify-between'>
            <div className='leftSec'>
              <h3 className='text-[20px] font-medium'>Popular Products</h3>
              <p className='text-[14px] font-medium'>Do not miss the current offers until the end of March.</p>
            </div>

            <div className='rightSec w-[65%]'>
              <Tabs
                value={value}
                onChange={handleChange}
                variant='scrollable'
                scrollButtons="auto"
                aria-label='scrollable auto tabs example'
              >
                <Tab label="Fashion" />
                <Tab label="Electronics" />
                <Tab label="Bags" />
                <Tab label="Footwear" />
                <Tab label="Groceries" />
                <Tab label="Beauty" />
                <Tab label="Wellness" />
                <Tab label="Jewellers" />
              </Tabs>
            </div>
          </div>

          <ProductsSlider items={6} />
        </div>
      </section>

      <section className='py-4! mt-2  bg-white'>
        <div className='container'>
          <div className='freeShipping w-[80%] m-auto!  py-4! p-4! border border-[#ff5252] flex
           items-center justify-between rounded-md mb-7!'>
            <div className='col1 flex items-center gap-4'>
              <TbTruckDelivery className='text-[50px]' />
              <span className='text-[20px] font-semibold uppercase'>Free Shipping</span>
            </div>

            <div className='col2'>
              <p className='mb-0 font-medium'>Free Delivery Now On Your First Order and over $200</p>
            </div>

            <p className='font-bold text-[25px]'>Only $200</p>

          </div>

          {/* <AdsBannerSlider items={4} /> */}
          <AdsBannerSliderV2 items={4}/>
        </div>
      </section>


      <section className='py-5! bg-white'>
        <div className='container'>
          <h2 className='text-[20px] font-semibold'>Latest Products</h2>
          <ProductsSlider items={6} />

          <AdsBannerSlider items={4} />
        </div>
      </section>


      <section className='py-5! bg-white'>
        <div className='container'>
          <h2 className='text-[20px] font-semibold'>Featured Products</h2>
          <ProductsSlider items={6} />

          <AdsBannerSlider items={3} />
        </div>
      </section>


      <section className='py-5! pt-0 bg-white blogSection'>
        <div className='container'>
          <h2 className='text-[20px] font-semibold'>From The Blog</h2>
          <Swiper
            slidesPerView={4}
            spaceBetween={20}
            navigation={true}
            modules={[Navigation]}
            className="blogSlider">
            <SwiperSlide>
              <BlogItem />
            </SwiperSlide>
            <SwiperSlide>
              <BlogItem />
            </SwiperSlide>
            <SwiperSlide>
              <BlogItem />
            </SwiperSlide>
            <SwiperSlide>
              <BlogItem />
            </SwiperSlide>
          </Swiper>
        </div>
      </section>


    



    </>
  )
}

export default Home