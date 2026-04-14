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

// import GoogleIcon from '@mui/icons-material/FcGoogle';



const ForgotPassword = () => {
    const [loadingGoogle, setLoadingGoogle] = React.useState(false);
    const [loadingFacebook, setLoadingFacebook] = React.useState(false);

    const [isPasswordShow, setisPasswordShow] = useState(false)
    function handleClickGoogle() {
        setLoadingGoogle(true)
    }

    function handleClickFacebook() {
        setLoadingFacebook(true)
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

                <h1 className='text-center text-[35px] font-extrabold mt-4'>Having trouble to sign in? <br />
                    Reset your password.
                </h1>



                <br />
                <form className='w-full px-8'>
                    <div className='form-group mb-4 w-full'>
                        <h4 className='text-[14px] font-medium mb-1'>Email</h4>
                        <input type='email' className='w-full h-12.5  border-2 border-[rgba(0,0,0,0.1)] rounded-md
                    focus:order-[rgba(0,0,0,0.7)] focus:outline-none px-3'/>
                    </div>


                    <Button className='btn-blue btn-lg w-full'>Reset Password</Button>
                    <br/>
                    <br/>
                    <div className='text-center flex items-center justify-center gap-2'>
                        <span>Don't want to reset?</span>
                        <Link to="/forgot-password" className='text-blue-700 font-semibold
                        text-[15px] hover:underline hover:text-gray-700'>Sign In?</Link>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default ForgotPassword