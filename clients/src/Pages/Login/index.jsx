import React, { useContext, useState } from "react";
import TextField from "@mui/material/TextField";

import Button from "@mui/material/Button";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { MyContext } from "../../App";
const Login = () => {
  const navigate = useNavigate();

  const [isShowPassword, setIsShowPassword] = useState(false);
  const context = useContext(MyContext)


  const [formFields, setFormsFields] = useState({
    email: "",
    password: "",
  });


  // forgot password navigation
  const forgetPassword = (e) => {
    e.preventDefault();
    context.openAlertBox("Success", "OTP Send")
    navigate("/verify");

    
  };
  return (
    <section className="section py-10!">
      <div className="container">
        <div className="card shadow-md w-100 m-auto! rounded-md bg-white! p-5! px-10!">
          <h3 className="text-center text-[18px] text-black">
            Login to your account
          </h3>

          <form className="w-full! mt-5!">
            <div className="form-group w-full! mb-5!">
              <TextField
                type="email"
                id="email"
                label="Email Id *"
                variant="outlined"
                className="w-full"
                name="email"
              />
            </div>

            <div className="form-group w-full! mb-5! relative">
              <TextField
                type={isShowPassword === false ? "password" : "text"}
                id="password"
                label="Password *"
                variant="outlined"
                className="w-full"
                name="password"
              />
              <Button

                className="absolute! top-2.5 right-2.5 z-50 w-8.75! h-8.75!
               min-w-8.75! rounded-full! text-black! opacity-75"
                onClick={() => setIsShowPassword(!isShowPassword)}
              >

                {isShowPassword === false ? (
                  <IoMdEye className="text-[20px] opacity-75" />
                ) : (
                  <IoMdEyeOff IoMdEye className="text-[20px] opacity-75" />
                )}
              </Button>
            </div>

            <a
              href=""
              className="link cursor-pointer text-[14px] font-semibold"
              onClick={forgetPassword}
            >
              Forget Password?
            </a>



            <div className="flex items-center w-full mt-3! mb-3!">
              <Button className="btn-org btn-lg w-full">Login</Button>
            </div>

            <p>
              Not Registered?{" "}
              <Link className="link text-[14px] font-semibold" to="/register">
                Sign Up
              </Link>
            </p>

            <p className="text-center font-medium">
              Or continue with social account
            </p>

            <Button className="flex gap-3 w-full bg-[#f1f1f1]! btn-lg text-black! font-bold!"><FcGoogle className="text-[20px]" /> Login with Google</Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
