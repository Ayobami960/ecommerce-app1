// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from "react-router-dom"
// Import Swiper styles
import 'swiper/css';
// import 'swiper/css/pagination';
import 'swiper/css/navigation';

import banner1 from "../../assets/banner1.webp";

// import required modules
import { Navigation } from 'swiper/modules';
import ProductItem from '../ProductItem';



const ProductsSlider = (props) => {
    return (
        <section className='productsSlider py-3!'>
            <Swiper
                slidesPerView={props.items}
                spaceBetween={10}
                navigation={true}
                modules={[Navigation]}
                className="mySwiper">
                <SwiperSlide>
                    <ProductItem/>
                </SwiperSlide>
                <SwiperSlide>
                    <ProductItem/>
                </SwiperSlide>
                <SwiperSlide>
                    <ProductItem/>
                </SwiperSlide>
                <SwiperSlide>
                    <ProductItem/>
                </SwiperSlide>
                <SwiperSlide>
                    <ProductItem/>
                </SwiperSlide>
                <SwiperSlide>
                    <ProductItem/>
                </SwiperSlide>
            </Swiper>
        </section>
    )
}

export default ProductsSlider