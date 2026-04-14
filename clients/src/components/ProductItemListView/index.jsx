import { Link } from 'react-router-dom'
import fashion1 from "../../assets/fashion_step1.jpg"
import fashion2 from "../../assets/fashion_step2.jpg"
import Rating from "@mui/material/Rating"
import { FaRegHeart } from "react-icons/fa"
import { IoGitCompareOutline } from "react-icons/io5"
import { MdZoomOutMap } from "react-icons/md"
import { MdOutlineShoppingCart } from "react-icons/md"


import "../ProductItem/style.css"
import Button from '@mui/material/Button'
import { MyContext } from '../../App'
import { useContext } from 'react'
const ProductItemListView = () => {
  const context = useContext(MyContext)
  return (
    <div className='productItem shadow-lg rounded-md overflow-hidden border border-[rgba(0,0,0,0.1)]
    flex items-center'>
      <div className='group imgWrapper w-[25%] h-55 overflow-hidden rounded-md relative'>
        {/* <img src='https://res.cloudinary.com/dkgonwhvj/image/upload/v1731488541/1731488537574_KmYlu1_048aca8ee860449f8dde8da4e34ee54d.jpg'/> */}
        <Link to={"/"}>
          <div className='img h-55 overflow-hidden'>
            <img src={fashion1} className="w-full" alt="" />
            <img src={fashion2} className="w-full transition-all duration-700 absolute top-0 left-0 opacity-0
             group-hover:opacity-100 group-hover:scale-100 " alt="" />
          </div>
        </Link>
        <span className='discount flex items-center absolute top-2.5! left-2.5! z-50! bg-[#ff5252] text-white rounded-lg p-1! text-[12px] font-medium'>
          10%
        </span>
        <div className='actions absolute -top-50 right-1.25 z-50 flex items-center gap-4
        flex-col w-12.5 transition-all duration-300  group-hover:top-3.75 opacity-0 group-hover:opacity-100'>
          <Button className='w-8.75!  h-8.75! min-w-8.75! rounded-full! bg-white!
          text-black hover:bg-[#ff5252]! hover:text-white group'
           onClick={() => context.setOpenProductDetailsModal(true)}
          >
            <MdZoomOutMap className='text-[18px] text-black! group-hover:text-white hover:text-white!' />
          </Button>
          <Button className='w-8.75!  h-8.75! min-w-8.75! rounded-full! bg-white!
          text-black hover:bg-[#ff5252]! hover:text-white group'>
            <IoGitCompareOutline className='text-[18px] text-black! group-hover:text-white hover:text-white!' />
          </Button>
          <Button className='w-8.75!  h-8.75! min-w-8.75! rounded-full! bg-white!
          text-black hover:bg-[#ff5252]! hover:text-white group'>
            <FaRegHeart className='text-[18px] text-black! group-hover:text-white hover:text-white!' />
          </Button>
        </div>
      </div>

      <div className='info p-3! py-5! px-8! w-[75%]'>
        <h6 className='text-[15px]'>
          <Link to="/" className='link transition-all'>Soylent Green</Link>
        </h6>
        <h3 className='text-[18px] title mt-2! mb-3! font-medium  text-black'>
          <Link to="/" className='link transition-all'>
            Siril Georgette Pink Color Saree with Blouse piece
          </Link>
        </h3>

        <p className="text-[14px] mb-2!">We denounce with righteous indignation and dislike men who are so beguiled and
          demoralized by the charms of pleasure of the moment, so blinded by desire that they cannot
        </p>

        <Rating name="size-small" defaultValue={4} size="small" readOnly />

        <div className='flex items-center gap-4'>
          <span className='oldPrice line-through text-gray-500 text-[15px] font-medium'>$58.00</span>
          <span className='price text-[#ff5252] font-semibold text-[15px]'>$58.00</span>
        </div>

        <div className='mt-3!'>
          <Button className='btn-org flex gap-2'>Add to Cart <MdOutlineShoppingCart className='text-[20px]'/></Button>
        </div>
      </div>
    </div>
  )
}

export default ProductItemListView