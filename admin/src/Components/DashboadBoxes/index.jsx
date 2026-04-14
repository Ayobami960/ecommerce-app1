import React from 'react'
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import {AiTwotoneGift} from "react-icons/ai"
import {IoStatsChartSharp} from "react-icons/io5"
import {FiPieChart} from "react-icons/fi"
import {BsBank} from "react-icons/bs"
import {RiProductHuntLine} from "react-icons/ri"



import {Navigation} from "swiper/modules";
const Dashboadboxes = () => {
    const data = [
        { title: "Total Images", value: "1,390", icon: <AiTwotoneGift />, color: "text-blue-500", bg: "hover:border-blue-200" },
        { title: "Net Sales", value: "$57,890", icon: <FiPieChart />, color: "text-emerald-500", bg: "hover:border-emerald-200" },
        { title: "Revenue", value: "$12,390", icon: <BsBank />, color: "text-purple-500", bg: "hover:border-purple-200" },
        { title: "Total Products", value: "1,390", icon: <RiProductHuntLine />, color: "text-indigo-500", bg: "hover:border-indigo-200" },
    ];

    return (
        <div className="mb-8 group">
            <Swiper
                slidesPerView={4}
                spaceBetween={10}
                navigation={true}
                modules={[Navigation]}
                // breakpoints={{
                //     640: { slidesPerView: 2 },
                //     1024: { slidesPerView: 4 },
                // }}
                className="mySwiper pb-2"
            >
                {data.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className={`bg-white p-6 rounded-md border border-gray-100 shadow-sm transition-all duration-300 cursor-pointer flex items-center justify-between group/box ${item.bg} hover:shadow-md`}>
                            <div className="flex items-center gap-4">
                                <div className="p-3 text-[40px]  bg-gray-50 rounded-xl group-hover/box:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.title}</p>
                                    <h3 className="text-xl font-extrabold text-gray-900 mt-0.5">{item.value}</h3>
                                </div>
                            </div>
                            <IoStatsChartSharp className={`text-[50px] ${item.color}`} />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Dashboadboxes