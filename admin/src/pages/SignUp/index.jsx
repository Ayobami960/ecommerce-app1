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



const SignUp = () => {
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
        <section className='bg-white w-full h-full'>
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

                <h1 className='text-center text-[35px] font-extrabold mt-4'>Join us today! Get special <br />
                    benefits and stay up-to-date.
                </h1>

                <div className="flex items-center justify-center w-full mt-5 gap-2">
                    <LoadingButton
                        size='small'
                        onClick={handleClickGoogle}
                        loading={loadingGoogle}
                        endIcon={<FcGoogle />}
                        loadingPosition='end'
                        variant='outlined'
                        className='bg-none! text-[15px] capitalize px-5! text-[rgba(0,0,0,0.7)]!'
                    >
                        Sigin with Google
                    </LoadingButton>

                    <LoadingButton
                        size='small'
                        onClick={handleClickFacebook}
                        loading={loadingFacebook}
                        endIcon={<BsFacebook />}
                        loadingPosition='end'
                        variant='outlined'
                        className='bg-none! text-[15px] capitalize px-5! text-[rgba(0,0,0,0.7)]!'
                    >
                        Sigin with Facebook
                    </LoadingButton>
                </div>

                <br />

                <div className='w-full flex items-center justify-center gap-3'>
                    <span className='flex items-center w-25 h-0.5 bg-slate-500'></span>
                    <span className="text-[15px] font-medium">Or, Sigup in with your email</span>
                    <span className='flex items-center w-25 h-0.5 bg-slate-500'></span>
                </div>

                <br />
                <form className='w-full px-8'>

                    <div className='form-group mb-4 w-full'>
                        <h4 className='text-[14px] font-medium mb-1'>Full Name</h4>
                        <input type='text' className='w-full h-12.5  border-2 border-[rgba(0,0,0,0.1)] rounded-md
                    focus:order-[rgba(0,0,0,0.7)] focus:outline-none px-3'/>
                    </div>

                    <div className='form-group mb-4 w-full'>
                        <h4 className='text-[14px] font-medium mb-1'>Email</h4>
                        <input type='email' className='w-full h-12.5  border-2 border-[rgba(0,0,0,0.1)] rounded-md
                    focus:order-[rgba(0,0,0,0.7)] focus:outline-none px-3'/>
                    </div>

                    <div className='form-group mb-4 w-full'>
                        <h4 className='text-[14px] font-medium mb-1'>Password</h4>
                        <div className='relative w-full'>
                            <input type={isPasswordShow === false ? `password` : `text`}
                                className='w-full h-12.5 border-2 border-[rgba(0,0,0,0.1)] rounded-md
                    focus:order-[rgba(0,0,0,0.7)] focus:outline-none px-3'

                            />
                            <Button className='absolute! top-1.75 right-2.5 z-50
                             rounded-full! w-8.75 h-8.75 min-w-8.75!'
                                onClick={() => setisPasswordShow(!isPasswordShow)}
                            >
                                {isPasswordShow === false ? (
                                    <FaRegEye className='text-[18px]' />
                                ) : (
                                    <FaRegEyeSlash className='text-[18px]' />
                                )}
                            </Button>
                        </div>
                    </div>


                    <div className='form-group mb-4 w-full flex items-center justify-between'>
                        <FormControlLabel
                            control={<Checkbox />}
                            label="Remember Me"
                        />

                        <Link to="/forgot-password" className='text-blue-700 font-semibold
                     text-[15px] hover:underline hover:text-gray-700'>Forgot Password?</Link>
                    </div>

                    <Button className='btn-blue btn-lg w-full'>Sign In</Button>
                </form>
            </div>
        </section>
    )
}

export default SignUp