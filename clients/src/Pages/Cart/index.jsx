import React, { useState } from "react";
import { Link } from "react-router-dom";
import Jewellers from "../../assets/Bliss_Blush.jpg";
import Rating from "@mui/material/Rating";
import { IoMdCloseCircle } from "react-icons/io"
import { GoTriangleDown } from "react-icons/go"
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
const CartPage = (props) => {
  const [sizeAnchorEl, setSizeAnchorEl] = useState(null);
  const [selectedSize, setSelectedSize] = useState(props.size || "S");
  const openSize = Boolean(sizeAnchorEl);

  const [qtyAnchorEl, setQtyAnchorEl] = useState(null);
  const [selectedQty, setSelectedQty] = useState(props.qty || 1);
  const openQty = Boolean(qtyAnchorEl);


  // SIZE
  const handleClickSize = (event) => {
    setSizeAnchorEl(event.currentTarget);
  };

  const handleCloseSize = (value = null) => {
    setSizeAnchorEl(null);
    if (value) setSelectedSize(value);
  };


  // QTY
  const handleClickQty = (event) => {
    setQtyAnchorEl(event.currentTarget);
  };

  const handleCloseQty = (value = null) => {
    setQtyAnchorEl(null);
    if (value) setSelectedQty(value);
  };
  return (
    <section className="section py-10! pb-10!">
      <div className="container w-[80%]! max-w-[80%] flex gap-5">
        <div className="leftPart w-[75%]">

          <div className="shadow-md rounded-md  bg-white!">
            <div className="py-2! px-3! border-b border-[rgba(0,0,0,0.1)]">
              <h2>Your Cart</h2>
              <p className="mt-0">
                There are{" "}
                <span className="font-bold text-[#ff5252]">
                  2 products in your cart
                </span>
              </p>
            </div>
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


                <div className="flex items-center gap-4 mt-2!">
                  <div className="relative">
                    <span
                      className="flex items-center justify-center bg-[#f1f1f1] text-[11px] font-bold py-1! px-2! rounded-md cursor-pointer"
                      onClick={handleClickSize}
                    >
                      Size: {selectedSize} <GoTriangleDown />
                    </span>

                    <Menu
                      id="size-menu"
                      anchorEl={sizeAnchorEl}
                      open={openSize}
                      onClose={() => handleCloseSize()}
                    >
                      {["S", "M", "L", "XL", "XXL"].map((size) => (
                        <MenuItem key={size} onClick={() => handleCloseSize(size)}>
                          {size}
                        </MenuItem>
                      ))}
                    </Menu>
                  </div>
                  <div className="relative">
                    <span
                      className="flex items-center justify-center bg-[#f1f1f1] text-[11px] font-bold py-1! px-2! rounded-md cursor-pointer"
                      onClick={handleClickQty}
                    >
                      Qty: {selectedQty} <GoTriangleDown />
                    </span>

                    <Menu
                      id="qty-menu"
                      anchorEl={qtyAnchorEl}
                      open={openQty}
                      onClose={() => handleCloseQty()}
                    >
                      {[...Array(10)].map((_, i) => (
                        <MenuItem key={i + 1} onClick={() => handleCloseQty(i + 1)}>
                          {i + 1}
                        </MenuItem>
                      ))}
                    </Menu>
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2">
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
              </div>
            </div>

          </div>
        </div>


        <div className="rightPart  w-[25%]">
          <div className="shadow-md rounded-md bg-white p-5!">
            <h3 className="pb-3">CART TOTALS</h3>

            <hr />

            <p className="flex items-center justify-between">
              <span className="text-[14px font-medium">Subtotal</span>
              <span className="text-[#ff5252] font-bold">$1, 300.00</span>
            </p>

            <p className="flex items-center justify-between">
              <span className="text-[14px font-medium">Shipping</span>
              <span className="font-bold">Free</span>
            </p>

            <p className="flex items-center justify-between">
              <span className="text-[14px font-medium">Estimate for</span>
              <span className="font-bold">United Kingdom</span>
            </p>
            <p className="flex items-center justify-between">
              <span className="text-[14px font-medium">Total</span>
              <span className="text-[#ff5252] font-bold">$1, 300.00</span>
            </p>
            <br />

            <Button className="btn-org btn-lg w-full!">Checkout</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
