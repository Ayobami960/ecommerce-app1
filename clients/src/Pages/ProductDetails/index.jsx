import Breadcrumbs from "@mui/material/Breadcrumbs";
import { Link as RouterLink } from "react-router-dom";
import ProductZoom from "../../components/ProductZoom";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import { useState } from "react";
import QtyBox from "../../components/QtyBox";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { IoGitCompareOutline } from "react-icons/io5";
import TextField from "@mui/material/TextField";

import img from "../../assets/profile.jpg";
import ProductsSlider from "../../components/ProductsSlider";
import ProductDetailsComponent from "../../components/ProductDetails";

const ProductDetails = () => {
  const [productionActionIndex, setProductActionIndex] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      {/* Breadcrumb */}
      <div className="py-5! bg-gray-50">
        <div className="container mx-auto">
          <Breadcrumbs aria-label="breadcrumb">
            <RouterLink
              color="inherit"
              to="/"
              className="link transition text-[14px]!"
            >
              Home
            </RouterLink>
            <RouterLink
              color="inherit"
              to="/"
              className="link transition text-[14px]!"
            >
              Fashion
            </RouterLink>
            <RouterLink
              color="inherit"
              className="link transition text-[14px]!"
            >
              Apple Watch 2026
            </RouterLink>
          </Breadcrumbs>
        </div>
      </div>

      {/* Product section */}
      <section className="bg-white py-10!">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image */}
            <div className="w-full lg:w-[45%]">
              <ProductZoom />
            </div>

            {/* Product info placeholder */}
            <div className="productContent w-[60%]">
             <ProductDetailsComponent/>
            </div>
          </div>
        </div>

        <div className="container mt-10! ">
          <div className="flex items-center gap-8 mb-5">
            <span
              className={`link text-[17px] cursor-pointer font-medium  ${activeTab === 0 && "text-[#ff5252]"}`}
              onClick={() => setActiveTab(0)}
            >
              Description
            </span>
            <span
              className={`link text-[17px] cursor-pointer font-medium  ${activeTab === 1 && "text-[#ff5252]"}`}
              onClick={() => setActiveTab(1)}
            >
              Product Details
            </span>
            <span
              className={`link text-[17px] cursor-pointer font-medium  ${activeTab === 2 && "text-[#ff5252]"}`}
              onClick={() => setActiveTab(2)}
            >
              Reviews (5)
            </span>
          </div>

          {activeTab === 0 && (
            <>
              <div className="shadow-md! w-full py-5! px-8! rounded-md">
                <p>
                  The best is yet to come! Give your walls a voice with a framed
                  poster This aesthethic, optimistic poster will look great in
                  your desk or in an open-space office. Painted wooden frame
                  with passe-partout for more depth
                </p>

                <h4>Lightweight Design</h4>

                <p>
                  Designed with a super light geometric case, the versa family
                  watches are slim, casual and comfortable to wear all day and
                  night. Switch up your lok with classic, leather, metal and
                  woven accessory bands.
                </p>

                <h4>Free Shipping & Return</h4>

                <p>
                  We offer free shipping for products on orders above 50$ and
                  offer free delivery for all orders in US.
                </p>

                <h4>Money Back Guarantee</h4>
                <p>
                  We guarantee our products and you could get back all f your
                  Money anytime you want in 30 days{" "}
                </p>

                <h4>Lightweight Design</h4>
                <p>
                  You will get 24 hour support with this purchase product and
                  you can return
                </p>
              </div>
            </>
          )}

          {activeTab === 1 && (
            <div className="shadow-md! w-full py-5! px-8! rounded-md">
              <div class="relative overflow-x-auto mt-5!">
                <table class="w-full text-sm text-left rtl:text-right text-body">
                  <thead class="text-xs text-gray-800 uppercase bg-gray-100!">
                    <tr>
                      <th scope="col" class="px-6! py-3!">
                        Stand Up
                      </th>
                      <th scope="col" class="px-6! py-3!">
                        Folded (w/o wheels)
                      </th>
                      <th scope="col" class="px-6! py-3!">
                        Folded (w/ wheels)
                      </th>
                      <th scope="col" class="px-6! py-3!">
                        Door Pass Through
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="bg-white border-b  dark:text-gray-800">
                      <td class="px-6! py-4!">
                        35"L x 24"W X 37-45"H(front to back wheel)
                      </td>
                      <td class="px-6! py-4!">32.5"L x 18.5"W x 16.5"H</td>
                      <td class="px-6! py-4!">32."L x 24"W x 18.5"H</td>
                      <td class="px-6! py-4!">24</td>
                    </tr>
                    <tr class="bg-white border-b  dark:text-gray-800">
                      <td class="px-6! py-4!  font-medium">
                        35"L x 24"W X 37-45"H(front to back wheel)
                      </td>
                      <td class="px-6! py-4! font-medium">
                        32.5"L x 18.5"W x 16.5"H
                      </td>
                      <td class="px-6! py-4! font-medium">
                        32."L x 24"W x 18.5"H
                      </td>
                      <td class="px-6! py-4! font-medium">24</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div className="shadow-md! w-[70%] py-5! px-8! rounded-md">
              <div className="w-full productReviewContainer">
                <h2 className="text-[18px]">Customer question & answers</h2>

                <div className="reviewScroll w-full max-h-75 overflow-y-scroll overflow-hidden mt-5! pr-5!">
                  <div className="review  pt-5! pb-5! border-b border-[rgba(0,0,0,0.1)] w-full flex items-center justify-between">
                    <div className="info w-[60%] flex items-center gap-2">
                      <div className="img w-20 h-20 overflow-hidden rounded-full">
                        <img src={img} className="w-full" />
                      </div>

                      <div className="w-[80%]">
                        <h4 className="text-[16px]">Rinku Verma</h4>
                        <h5 className="text-[13px] mb-0">2024-12-01</h5>
                        <p className="mt-0 mb-0">
                          Lorem ipsum, dolor sit amet consectetur adipisicing
                          elit. Soluta assumenda dolores natus eum ut. Autem
                          perspiciatis unde nam culpa obcaecati rem error
                        </p>
                      </div>
                    </div>
                    <Rating name="size-small" defaultValue={4} readOnly />
                  </div>
                </div>

                <br />

                <div className="reviewForm bg-[#f1f1f1] p-4!">
                  <h2 className="text-[18px]">Add a review</h2>

                  <form className="w-full">
                    <TextField
                      id="outlined-multiline-flexible"
                      label="write a review"
                      className="w-full mb-5!"
                      multiline
                      rows={5}
                    />

                    <br />
                    <br />

                    <Rating name="size-small" defaultValue={4} />

                    <div className="flex items-center mt-5!">
                      <Button className="btn-org">Submit Review</Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="container mt-8!">
          <h2 className="text-[20px] font-semibold pb-0!">Related Products</h2>
          <ProductsSlider items={6} />
        </div>
      </section>
    </>
  );
};

export default ProductDetails;
