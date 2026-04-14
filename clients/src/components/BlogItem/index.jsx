import { Link } from "react-router-dom"
import Blog1 from "../../assets/blog1.jpg"
import {IoMdTime} from "react-icons/io"
import {IoIosArrowForward} from "react-icons/io"
const BlogItem = () => {
    return (
        <div className="blogItem group">
            <div className="imgWrapper w-full overflow-hidden rounded-md cursor-pointer relative">
                <img src={Blog1} className="w-full transition-all group-hover:scale-105 group-hover:rotate-1" alt="blog image" />
                <span className="flex items-center justify-center text-white absolute bottom-3.75 right-3.75 z-50 bg-[#ff5252] font-semibold">
                    <IoMdTime className="text-[16px]"/> 5 APRIL, 2023
                </span>
            </div>

            <div className="info py-4">
                <h2 className="text-[16px] font-semibold text-black"></h2>
                <Link to={"/"} className="link">Nice product in the place</Link>
                <p className="text-[13px] font-normal text-[rgba(0,0,0,0.8)] mb-4!">Lorem ipsum dolor sit amet consectetur adipisicing elit.  in qui ipsam quia sapiente officiis dolorem aliquid expedita .</p>

                <Link className="link font-medium text-[14px] flex items-center gap-1">Read More <IoIosArrowForward/></Link>
            </div>
        </div>
    )
}

export default BlogItem