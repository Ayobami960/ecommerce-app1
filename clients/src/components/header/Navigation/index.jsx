import Button from "@mui/material/Button";
import { RiMenu2Fill } from "react-icons/ri";
import { LiaAngleDownSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import { navigation_link } from "../../../Data/data";
import { GoRocket } from "react-icons/go";
import CategoryPanel from "./CategoryPanel";
import { useState } from "react";

const Navigation = () => {
  const [isOpenCatPanel, setIsOpenCatPanel] = useState(false);

  // controls main dropdown open
  const [submenuIndex, setSubmenuIndex] = useState(null);

  // controls which item inside fashion_dropdown is hovered (Men, Women etc)
  const [activeSubIndex, setActiveSubIndex] = useState(null);

  const openCategoryPanel = () => setIsOpenCatPanel(true);

  return (
    <>
      <nav>
        <div className=" container flex items-center justify-end">
          <div className="col_1 w-[20%] mr-5!">
            <Button
              className="text-black! gap-2 w-full"
              onClick={openCategoryPanel}
            >
              <RiMenu2Fill className="text-[18px]" />
              Shop By Categories
              <LiaAngleDownSolid className="text-[14px] ml-auto! font-bold cursor-pointer" />
            </Button>
          </div>

          <div className="col_2 w-[60%]">
            <ul className="flex items-center gap-5 nav relative">
              {navigation_link.map((link, index) => {
                const hasDropdown =
                  link.fashion_dropdown && link.fashion_dropdown.length > 0;

                // get active submenu2 list
                const activeSubmenu2 =
                  hasDropdown &&
                  activeSubIndex !== null &&
                  link.fashion_dropdown[activeSubIndex] &&
                  link.fashion_dropdown[activeSubIndex].fashion_dropdown2
                    ? link.fashion_dropdown[activeSubIndex].fashion_dropdown2
                    : [];

                return (
                  <li
                    key={index}
                    className="list-none relative"
                    onMouseEnter={() => {
                      if (hasDropdown) {
                        setSubmenuIndex(index);
                        setActiveSubIndex(0); // default highlight first item
                      }
                    }}
                    onMouseLeave={() => {
                      if (hasDropdown) {
                        setSubmenuIndex(null);
                        setActiveSubIndex(null);
                      }
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        to={link.path}
                        className="text-[14px] font-medium link capitalize"
                      >
                        {link.name}
                      </Link>

                      {/* {hasDropdown && (
                        <LiaAngleDownSolid className="text-[12px] cursor-pointer" />
                      )} */}
                    </div>

                    {/* DROPDOWN */}
                    {hasDropdown && submenuIndex === index && (
                      <div className="submenu absolute top-[120%] left-0 bg-white shadow-md z-50 rounded-md overflow-hidden">
                        <div className="flex">
                          {/* COLUMN 1 */}
                          <ul className="min-w-50 py-2 border-r border-gray-200">
                            {link.fashion_dropdown.map((sub, subIndex) => {
                              return (
                                <li
                                  key={subIndex}
                                  className="list-none"
                                  onMouseEnter={() => setActiveSubIndex(subIndex)}
                                >
                                  <Link to={sub.pathName} className="block transition text-[14px] font-medium">
                                    <Button
                                      className={`text-[rgba(0,0,0,0.8)]! font-medium w-full text-left! 
                                        justify-start! rounded-none! hover:text-[#ff5252]! py-2! text-[14px]
                                      ${
                                        activeSubIndex === subIndex
                                          ? "bg-gray-100!"
                                          : ""
                                      }`}
                                    >
                                      <span className="flex w-full items-center justify-between">
                                        {sub.nameLink}
                                        {/* {hasSubmenu2 && (
                                          <span className="text-[12px]">{">"}</span>
                                        )} */}
                                      </span>
                                    </Button>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>

                          {/* COLUMN 2 (shows only when hover Men that has submenu2) */}
                          {activeSubmenu2.length > 0 && (
                            <ul className="min-w-50 py-2">
                              {activeSubmenu2.map((sub2, sub2Index) => (
                                <li key={sub2Index} className="list-none">
                                  <Link
                                    to={sub2.pathName}
                                    onClick={() => setSubmenuIndex(null)}
                                    className="block"
                                  >
                                    <Button className="text-[rgba(0,0,0,0.8)]! font-medium w-full text-left! justify-start!
                                    hover:text-[#ff5252]! rounded-none! px-4 py-2 text-[14px] hover:bg-gray-100!">
                                      {sub2.nameLink}
                                    </Button>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col_2 w-[20%]">
            <p className="text-[14px] font-medium flex items-center gap-3 mb-0 mt-0">
              <GoRocket className="text-[18px]" />
              Free International Delivery
            </p>
          </div>
        </div>
      </nav>

      <CategoryPanel
        isOpenCatPanel={isOpenCatPanel}
        setIsOpenCatPanel={setIsOpenCatPanel}
      />
    </>
  );
};

export default Navigation;
