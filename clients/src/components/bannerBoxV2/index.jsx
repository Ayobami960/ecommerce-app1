import { Link } from "react-router-dom"
import "../bannerBoxV2/style.css"
const BannerBoxV2 = (props) => {
  return (
    <div className='bannerBoxV2 w-full overflow-hidden rounded-md group relative'>
        <img src={props.image} className='w-full transition-all duration-150 group-hover:scale-105' alt="" />

        <div className={`info absolute p-5! top-0 ${props.info==="left" ? 'left-0' : 'right-0'}
             w-[70%] h-full z-50 flex items-center justify-center flex-col gap-2 ${props.info === "left" ? '' : 'pl-12!'}`}>
            <h2 className="text-[18px] font-semibold text-[rgba(0,0,0,0.6)]">{props.title}</h2>

            <span className="text-[20px] text-[#ff5252] w-full">{props.price}</span>
            <div className="w-full">
                <Link to={props.link} className="text-16px font-semibold link">SHOP NOW</Link>
            </div>
        </div>
    </div>
  )
}

export default BannerBoxV2