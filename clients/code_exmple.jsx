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

    const [submenuIndex, setSubmenuIndex] = useState(null);

    const openCategoryPanel = () => {
        setIsOpenCatPanel(true);
    };

    const handleToggleSubmenu = (index) => {
        setSubmenuIndex((prev) => (prev === index ? null : index));
    };

 const navigation_link = [
    {
        path: "/",
        name: "Home"
    },
    {
        path: "/",
        name: "Fashion",
        fashion_dropdown:[
           {
             pathName: "/",
             nameLink: "Men"
           },
           {
             pathName: "/",
             nameLink: "Women"
           },
           {
             pathName: "/",
             nameLink: "Kids"
           },
           {
             pathName: "/",
             nameLink: "Girls"
           },
           {
             pathName: "/",
             nameLink: "Boys"
           },

        ],
        fashion_dropdown2:[
           {
             pathName: "/",
             nameLink: "T-Shirt"
           },
           {
             pathName: "/",
             nameLink: "Jeans"
           },
           {
             pathName: "/",
             nameLink: "Footwear"
           },
           {
             pathName: "/",
             nameLink: "Watch"
           },
           {
             pathName: "/",
             nameLink: "Pants"
           },

        ],
       
    },
    {
        path: "/",
        name: "Electronics"
    },
    {
        path: "/",
        name: "Bags"
    },
    {
        path: "/",
        name: "Footwear"
    },
    {
        path: "/",
        name: "Groceries"
    },

    {
        path: "/",
        name: "Beauty"
    },

    {
        path: "/",
        name: "Wellness"
    },
    {
        path: "/",
        name: "Jewellery"
    },
]
    return (
        <>
            <nav className="py-2!">
                <div className="container flex items-center justify-end">
                    <div className="col_1 w-[20%] mr-5!">
                        <Button className="text-black! gap-2 w-full" onClick={openCategoryPanel}>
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

                                return (
                                    <li
                                        key={index}
                                        className="list-none relative"
                                        onMouseEnter={() => hasDropdown && setSubmenuIndex(index)}
                                        onMouseLeave={() => hasDropdown && setSubmenuIndex(null)}
                                    >
                                        <div className="flex items-center gap-1">
                                            <Link
                                                to={link.path}
                                                className="text-[14px] font-medium link capitalize"
                                            >
                                                {link.name}
                                            </Link>

                                            {hasDropdown && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleSubmenu(index)}
                                                    className="cursor-pointer"
                                                >
                                                    <LiaAngleDownSolid className="text-[12px]" />
                                                </button>
                                            )}
                                        </div>

                                        {/* submenu */}
                                        {/* submenu */}
                                        {hasDropdown && submenuIndex === index && (
                                            <div className="submenu absolute top-[120%] left-0 bg-white shadow-md z-50 rounded-md overflow-hidden">
                                                <div className="flex gap-8 p-4">
                                                    {/* COLUMN 1 */}
                                                    <ul className="min-w-45">
                                                        {link.fashion_dropdown.map((sub, subIndex) => (
                                                            <li key={subIndex} className="list-none">

                                                                <Link
                                                                    to={sub.pathName}
                                                                    className=""
                                                                    onClick={() => setSubmenuIndex(null)}
                                                                >
                                                                    <Button className="text-[rgba(0,0,0,0.8)]! font-medium w-full text-left! justify-start! rounded-none!  px-4 py-2 text-[14px]">

                                                                        {sub.nameLink}
                                                                    </Button>
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>

                                                    {/* COLUMN 2 */}
                                                    {link.fashion_dropdown2 && link.fashion_dropdown2.length > 0 && (
                                                        <ul className="min-w-45">
                                                            {link.fashion_dropdown2.map((sub2, subIndex2) => (
                                                                <li key={subIndex2} className="list-none">
                                                                    <Link
                                                                        to={sub2.pathName}
                                                                        className=""
                                                                        onClick={() => setSubmenuIndex(null)}
                                                                    >
                                                                        <Button className="text-[rgba(0,0,0,0.8)]! font-medium w-full text-left! justify-start! rounded-none!  px-4 py-2 text-[14px]">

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

