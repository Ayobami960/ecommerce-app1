import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Rating from '@mui/material/Rating'
import React, { useState } from 'react'
import { GoTriangleDown } from 'react-icons/go'
import { IoMdCloseCircle } from 'react-icons/io'
import { Link } from 'react-router-dom'
import Jewellers from "../../assets/Bliss_Blush.jpg";
import Button from '@mui/material/Button'
const MyListItems = (props) => {
  
  return (
    <div className="cartItem w-full p-3! flex items-center gap-4 pb-5! border-b border-[rgba(0,0,0,0.1)]">
      <div className="img w-[10%] rounded-md overflow-hidden">
        <Link to={"/product/24334"} className="group">
          <img
            src={Jewellers}
            className="w-full group-hover:scale-105 transition-all"
          />
        </Link>
      </div>

      <div className="info  w-[90%] relative">
        <IoMdCloseCircle className="cursor-pointer absolute top-0 right-0 link transition-all text-[22px]" />
        <span className="text-[13px]">Sangria</span>
        <h3 className="text-[15px]">
          <Link to={""} className="link">
            A-Line Kurti With Sharara & Dupatte
          </Link>
        </h3>

        <Rating name="size-small" defaultValue={4} size="small" readOnly />


       
        <div className="flex items-center gap-4 mt-2! mb-2!">
          <span className="price text-black font-semibold text-[15px]">
            $58.00
          </span>
          <span className="oldPrice line-through text-gray-500 text-[15px] font-medium">
            $58.00
          </span>

          <span className="price text-[#ff5252] font-semibold text-[15px]">
            50% Offer
          </span>
        </div>

       


        <Button className='btn-org btn-sm'>Add to Cart</Button>
      </div>
    </div>
  )
}

export default MyListItems