import React, { useContext, useState } from "react";
import TextField from "@mui/material/TextField";

import Button from "@mui/material/Button";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { MyContext } from "../../App";
const ForgotPassword = () => {

  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowPassword2, setIsShowPassword2] = useState(false);

  const context = useContext(MyContext)

  
  return (
    <section className="section py-10!">
      <div className="container">
        <div className="card shadow-md w-100 m-auto! rounded-md bg-white! p-5! px-10!">
          <h3 className="text-center text-[18px] text-black">
            Forgot Password
          </h3>

          <form className="w-full! mt-5!">
            <div className="form-group w-full! mb-5! relative">
              <TextField
                type={isShowPassword === false ? "password" : "text"}
                id="password"
                label="New Password *"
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

            <div className="form-group w-full! mb-5! relative">
              <TextField
                type={isShowPassword2 === false ? "password" : "text"}
                id="confirm_password"
                label="Confirm password *"
                variant="outlined"
                className="w-full"
                name="password"
              />
              <Button

                className="absolute! top-2.5 right-2.5 z-50 w-8.75! h-8.75!
               min-w-8.75! rounded-full! text-black! opacity-75"
                onClick={() => setIsShowPassword2(!isShowPassword2)}
              >

                {isShowPassword2 === false ? (
                  <IoMdEye className="text-[20px] opacity-75" />
                ) : (
                  <IoMdEyeOff IoMdEye className="text-[20px] opacity-75" />
                )}
              </Button>
            </div>


            <div className="flex items-center w-full mt-3! mb-3!">
              <Button className="btn-org btn-lg w-full">Login</Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;
