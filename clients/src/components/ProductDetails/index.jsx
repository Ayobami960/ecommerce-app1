import React, { useState } from "react";
import QtyBox from "../QtyBox";
import { MdOutlineShoppingCart } from "react-icons/md";
import Button from "@mui/material/Button";
import { IoGitCompareOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa6";
import Rating from "@mui/material/Rating";

const ProductDetailsComponent = () => {
  const [productionActionIndex, setProductActionIndex] = useState(null);
  return (
    <>
      <h1 className="text-[24px] font-semibold mb-4">Apple Watch Series</h1>
      <div className="flex items-center gap-3">
        <span className="text-gray-400 text-[13px]">
          Brands :{" "}
          <span className="font-medium text-black opacity-75">
            Fashion
          </span>
        </span>

        <Rating name="size-small" defaultValue={4} size="small" readOnly />
        <span className="text-[13px] cursor-pointer">Review (5)</span>
      </div>

      <div className="flex items-center gap-4 mt-4!">
        <span className="oldPrice line-through text-gray-500 text-[20px] font-medium">
          $58.00
        </span>
        <span className="price line-through text-[#ff5252] text-[20px] font-medium">
          $58.00
        </span>
        <span className="text-[14px]">
          Available In Stock:{" "}
          <span className="text-green-600 text-[14px] font-bold">
            147 Items
          </span>
        </span>
      </div>

      <br />

      <p className="pt-3 pr-10">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo excepturi
        voluptatum atque temporibus tempore debitis culpa quasi placeat tenetur
        amet!
      </p>

      <div className="flex items-center gap-3">
        <span className="text-[16px]">Size</span>
        <div className="flex items-center gap-1 actions">
          <Button
            className={`${productionActionIndex === 0 ? "bg-[#ff5252]! text-white!" : "bg-gray-200 text-black"}`}
            onClick={() => setProductActionIndex(0)}
          >
            S
          </Button>
          <Button
            className={`${productionActionIndex === 1 ? "bg-[#ff5252]! text-white!" : "bg-gray-200 text-black"}`}
            onClick={() => setProductActionIndex(1)}
          >
            M
          </Button>
          <Button
            className={`${productionActionIndex === 2 ? "bg-[#ff5252]! text-white!" : "bg-gray-200 text-black"}`}
            onClick={() => setProductActionIndex(2)}
          >
            L
          </Button>
          <Button
            className={`${productionActionIndex === 3 ? "bg-[#ff5252]! text-white!" : "bg-gray-200 text-black"}`}
            onClick={() => setProductActionIndex(3)}
          >
            XL
          </Button>
        </div>
      </div>

      <p className="text-[14px] mt-5! mb-2! text-black">
        Free Shipping (Est. Delivery Time 2-3 Days)
      </p>
      <div className="flex items-center mt-4 gap-4 py-4!">
        <div className="qtyBoxWrapper w-17.5">
          <QtyBox />
        </div>

        <Button className="btn-org flex gap-2">
          <MdOutlineShoppingCart className="text-[22px]" /> Add to Cart
        </Button>
      </div>

      <div className="flex items-center gap-4 mt-4!">
        <span className="flex items-center gap-2 text-[14px] link cursor-pointer font-medium">
          <FaRegHeart className="text-[18px]" /> Add to Wishlist
        </span>
        <span className="flex items-center gap-2 text-[14px] link cursor-pointer font-medium">
          <IoGitCompareOutline className="text-[18px]" /> Add to Compare
        </span>
      </div>
    </>
  );
};

export default ProductDetailsComponent;
