
import React, { useRef } from 'react'
import profile from "../../assets/wellness.png"
import { FaCloudUploadAlt, FaRegUser } from "react-icons/fa"
import Button from "@mui/material/Button";
import { MdOutlineShoppingCart } from 'react-icons/md';
import { FaRegHeart } from 'react-icons/fa6'
import { IoIosLogOut } from 'react-icons/io';
import { IoBagCheckOutline } from 'react-icons/io5';
import { NavLink } from 'react-router-dom';


const AccountSidebar = () => {
     const fileInputRef = useRef(null);
    
        const handleFileChange = (e) => {
            const file = e.target.files[0];
            if (file) {
                console.log("File selected:", file);
                // Handle file upload here
            }
        };
    
        const handleUploadClick = () => {
            fileInputRef.current?.click();
        };
  return (
     <div className='card bg-white shadow-md rounded-md sticky top-2.5'>
                        <div className='w-full p-3! flex items-center justify-center flex-col'>
                            <div className='w-20 h-20 rounded-full overflow-hidden mb-4 relative group'>
                                <img src={profile} alt="" className='w-full h-full' />

                                <div className='overlay w-full h-full absolute top-0! left-0! z-50 bg-[rgba(0,0,0,0.7)]
                                flex items-center justify-center group-hover:opacity-100 cursor-pointer opacity-0 transition-all' onClick={handleUploadClick}>
                                    <FaCloudUploadAlt className='text-white text-[25px]' />
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        className='hidden'
                                        onChange={handleFileChange}
                                    />
                                </div>
                            </div>

                            <h3>Rajesh Sharma</h3>
                            <h6 className='text-[13px] font-medium'>john.smith@gamil.com</h6>
                        </div>


                        <ul className='list-none pb-5! bg-[#f1f1f1] myAccountTabs'>
                            <li className='w-full'>

                                <NavLink to="/my-account" exact={true} activeClassName="isActive"
                                    className="relative">
                                    <Button
                                        className='w-full text-left! px-5! py-2! justify-start! capitalize! text-[rgba(0,0,0,0.8)]! rounded-none flex  items-center gap-2'>
                                        <FaRegUser className='text-[18px]' />
                                        My Profile
                                    </Button>
                                </NavLink>
                            </li>
                            <li className='w-full '>
                                <NavLink to="/my-list" exact={true} activeClassName="isActive"
                                    className="relative">
                                    <Button className='w-full  text-left! px-5! py-2! justify-start! capitalize! text-[rgba(0,0,0,0.8)]! rounded-none flex  items-center gap-2'>
                                        <FaRegHeart className='text-[18px]' />
                                        My List
                                    </Button>
                                </NavLink>
                            </li>
                            <li className='w-full'>
                                <NavLink to="/my-orders" exact={true} activeClassName="isActive"
                                    className="relative">
                                    <Button className='w-full text-left! px-5! py-2! justify-start! capitalize! text-[rgba(0,0,0,0.8)]! rounded-none flex  items-center gap-2'>
                                        <IoBagCheckOutline className='text-[18px]' />
                                        My Orders
                                    </Button>
                                </NavLink>
                            </li>
                            <li className='w-full'>
                                <NavLink to="/logout" exact={true} activeClassName="isActive"
                                    className="relative">
                                    <Button className='w-full text-left! px-5! py-2! justify-start! capitalize! text-[rgba(0,0,0,0.8)]! rounded-none flex  items-center gap-2'>
                                        <IoIosLogOut className='text-[18px]' />
                                        Logout
                                    </Button>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
  )
}

export default AccountSidebar