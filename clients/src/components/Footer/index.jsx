import React, { useContext } from "react";

import { LiaShippingFastSolid } from "react-icons/lia";
import { PiKeyReturnLight } from "react-icons/pi";
import { BsWallet2 } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { LiaGiftSolid } from "react-icons/lia";
import { IoMdChatboxes } from "react-icons/io";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";

import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";

import { FaFacebookF } from "react-icons/fa";
import { AiOutlineYoutube } from "react-icons/ai";
import { FaPinterestP, FaInstagram } from "react-icons/fa";

import carte_bleue from "../../assets/carte_bleue.png";
import visa from "../../assets/visa.png";
import master_card from "../../assets/master_card.png";
import paypal from "../../assets/paypal.png";

import Drawer from "@mui/material/Drawer";

import { MyContext } from "../../App";
import { IoCloseSharp } from "react-icons/io5";
import CartPanel from "../CartPanel";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const context = useContext(MyContext);

  return (
    <>
      <footer className="py-6! bg-[#fafafa]!">
        <div className="container">
          <div className="flex items-center justify-center gap-2 py-8! pb-8!">
            <div className="col flex items-center justify-center  flex-col group w-[15%]">
              <LiaShippingFastSolid
                className="text-[60px] transition-all duration-300
                         group-hover:text-[#ff5252]! group-hover:-translate-y-1"
              />
              <h3 className="text-[16px] font-semibold mt-3">Free Shipping</h3>
              <p className="text-[12px] font-semibold">
                For all Orders Over $100
              </p>
            </div>
            <div className="col flex items-center justify-center  flex-col group w-[15%]">
              <PiKeyReturnLight
                className="text-[60px] transition-all duration-300
                         group-hover:text-[#ff5252]! group-hover:-translate-y-1"
              />
              <h3 className="text-[16px] font-semibold mt-3">
                30 Days Returns
              </h3>
              <p className="text-[12px] font-semibold">
                For as Exchange Product
              </p>
            </div>
            <div className="col flex items-center justify-center  flex-col group w-[15%]">
              <BsWallet2
                className="text-[60px] transition-all duration-300
                         group-hover:text-[#ff5252]! group-hover:-translate-y-1"
              />
              <h3 className="text-[16px] font-semibold mt-3">
                Secured Payment
              </h3>
              <p className="text-[12px] font-semibold">
                Payment Cards Accepted
              </p>
            </div>
            <div className="col flex items-center justify-center  flex-col group w-[15%]">
              <LiaGiftSolid
                className="text-[60px] transition-all duration-300
                         group-hover:text-[#ff5252]! group-hover:-translate-y-1"
              />
              <h3 className="text-[16px] font-semibold mt-3">Special Gifts</h3>
              <p className="text-[12px] font-semibold">
                Our First Product Order
              </p>
            </div>
            <div className="col flex items-center justify-center  flex-col group w-[15%]">
              <BiSupport
                className="text-[60px] transition-all duration-300
                         group-hover:text-[#ff5252]! group-hover:-translate-y-1"
              />
              <h3 className="text-[16px] font-semibold mt-3">Support 24/7</h3>
              <p className="text-[12px] font-semibold">Contact us Anytime</p>
            </div>
          </div>
          <br />

          <hr />

          <div className="footer flex  py-8!">
            <div className="part1 w-[25%] border-r border-[rgba(0,0,0,0.1)]">
              <h2 className="text-[20px] font-semibold mb-4!">Contact us</h2>
              <p className="text-[13px] font-normal pb-4!">
                Classyshop - Mega Super Store 507-Uion <br /> Trade Centre
                France
              </p>

              <Link
                className="link text-[13px]"
                to="mailto:someone@example.com"
              >
                sales@yourcompany com
              </Link>

              <span className="text-[25px] font-semibold block w-full">
                (+91) 9876-543-210
              </span>

              <div className="flex items-center gap-2">
                <IoMdChatboxes className="text-[40px] text-[#ff5252]" />
                <span className="text-[16px] font-semibold">
                  Online Chat Get Expert Help
                </span>
              </div>
            </div>

            <div className="part2 w-[40%] flex pl-5!">
              <div className="part2_col1 w-[50%]">
                <h2 className="text-[18px] font-semibold mb-4!">Products</h2>

                <ul className="list">
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Prices drop
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      New products
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Best sales
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Contact us
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Sitemap
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Stores
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="part2_col1 w-[50%]">
                <h2 className="text-[18px] font-semibold mb-4!">Our Company</h2>

                <ul className="list">
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Delivery
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Legal Notice
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Terms and conditions of use
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      About us
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Secure payment
                    </Link>
                  </li>
                  <li className="list-none text-[14px] w-full mb-2!">
                    <Link to="/" className="link">
                      Login
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="part2 w-[35%] flex pl-8! flex-col pr-8!">
              <h2 className="text-[18px] font-semibold mb-4!">
                Subscribe to newsletter
              </h2>
              <p className="text-[13px]">
                Subscribe to our latest newsletter to get news about special
                discounts
              </p>

              <form className="mt-5!">
                <input
                  type="text"
                  className="w-full h-8.75 border outline-none px-4! 
                                rounded-sm mb-4! focus:border-[rgba(0,0,0,0.3)]"
                  placeholder="Your Email Address"
                />
                <Button className="btn-org">Subscribe</Button>

                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="I agree to the terms and conditions and the privacy policy"
                />
              </form>
            </div>
          </div>
        </div>

        <div className="bottomStrip border-t border-[rgba(0,0,0,0.1)] py-3! bg-white">
          <div className="container flex items-center justify-between">
            <ul className="flex items-center gap-2">
              <li className="list-none">
                <Link
                  to="/"
                  target="_blank"
                  className="w-8.75 h-8.75 rounded-full border border-[rgba(0,0,0,0.1)] flex items-center
                             justify-center group hover:bg-[#ff5252] transition-all"
                >
                  <FaFacebookF className="text-[15px] group-hover:text-white" />
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to="/"
                  target="_blank"
                  className="w-8.75 h-8.75 rounded-full border border-[rgba(0,0,0,0.1)] flex items-center
                             justify-center group hover:bg-[#ff5252] transition-all"
                >
                  <AiOutlineYoutube className="text-[15px] group-hover:text-white" />
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to="/"
                  target="_blank"
                  className="w-8.75 h-8.75 rounded-full border border-[rgba(0,0,0,0.1)] flex items-center
                             justify-center group hover:bg-[#ff5252] transition-all"
                >
                  <FaPinterestP className="text-[15px] group-hover:text-white" />
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to="/"
                  target="_blank"
                  className="w-8.75 h-8.75 rounded-full border border-[rgba(0,0,0,0.1)] flex items-center
                             justify-center group hover:bg-[#ff5252] transition-all"
                >
                  <FaInstagram className="text-[15px] group-hover:text-white" />
                </Link>
              </li>
            </ul>

            <p className="text-[13px] text-center mb-0">
              © {currentYear} - Classyshop big mega shope
            </p>

            <div className="flex items-center gap-2">
              <img src={carte_bleue} alt="image" />
              <img src={visa} alt="image" />
              <img src={master_card} alt="image" />
              <img src={paypal} alt="image" />
            </div>
          </div>
        </div>
      </footer>

      <Drawer
        open={context.openCartPanel}
        onClose={()=> context.toggleCartPanel(false)}
        anchor={"right"}
        className=" cartPanel"
      >
        <div className="flex items-center justify-between py-3! px-4! gap-3 border-b border-[rgba(0,0,0,0.1)] overflow-hidden">
          <h4>Shopping Cart (1)</h4>
          <IoCloseSharp
            className="text-[20px] cursor-pointer"
            onClick={()=> context.toggleCartPanel(false)}
          />
        </div>
        <CartPanel />
      </Drawer>
    </>
  );
};

export default Footer;
