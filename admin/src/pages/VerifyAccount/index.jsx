import Button from '@mui/material/Button'
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Isomorphic from '../../assets/isomorphic.svg'
import pcIcon from '../../assets/logo-short.svg'

import { CgLogIn } from "react-icons/cg"
import { FaRegUser } from "react-icons/fa6"
import LoadingButton from '@mui/lab/LoadingButton';
import { FcGoogle } from "react-icons/fc"
import { BsFacebook } from "react-icons/bs"
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa'
import { IoShieldCheckmarkSharp } from 'react-icons/io5'
import OtpBox from '../../Components/OtpBox'

// import GoogleIcon from '@mui/icons-material/FcGoogle';



const VerifyAccount = () => {
  
  const [otp, setOtp] = useState("");
  const handleOtpChange = (value) => {
    setOtp(value);
  }

  const verityOTP = (e) => {
    e.preventDefault()
    alert(otp)
  }
    
  
    return (
        <section className='bg-white w-full h-screen'>
            <header className='w-full  px-4 py-3 flex items-center justify-between'>
                <Link to="/">
                    <img
                        src={Isomorphic}
                        className='w-50'
                        alt="" />
                </Link>

                <div className='flex items-center gap-0'>
                    <NavLink to="/login" exact={true} activeClassName="isActive">
                        <Button className='rounded-full! text-[rgba(0,0,0,0.8)]! px-5! flex gap-2'> <CgLogIn className='text-[18px]' /> Login</Button>
                    </NavLink>

                    <NavLink to="/sign-up" exact={true} activeClassName="isActive">
                        <Button className='rounded-full! text-[rgba(0,0,0,0.8)]! px-5! flex gap-2'> <FaRegUser className='text-[18px]' /> Sign Up</Button>
                    </NavLink>
                </div>
            </header>

            <div className='loginBox card w-150 h-auto pb-52 mx-auto mt-20 relative z-50'>
                <div className='text-center'>
                    <img src={pcIcon} className='m-auto' />
                </div>

                <h1 className='text-center text-[35px] font-extrabold mt-4'>Welcome Back! <br />
                    Please Verify your Account
                </h1>
                <p className='text-center text-[15px]'>OTP send to <span className='text-blue-300 font-bold'>smith@gmail.com</span></p>

                 <br/>
                 <div className='text-center flex items-center justify-center flex-col'>
                     <OtpBox length={6} onChange={handleOtpChange} />
                 </div>

                 <br/>

                 <div className='w-75 m-auto'>
                    <Button className='btn-blue w-full'>Verify OTP</Button>
                 </div>
              <br/>
            </div>
        </section>
    )
}

export default VerifyAccount