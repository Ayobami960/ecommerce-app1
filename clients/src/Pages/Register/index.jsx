import React, { useState } from "react";
import TextField from "@mui/material/TextField";

import Button from "@mui/material/Button";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
const Register = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    password: ""
  })

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value
      }
    })
  }


  const handleSubmit=(e) => {
    
  }

  return (
    <section className="section py-10!">
      <div className="container">
        <div className="card shadow-md w-100 m-auto! rounded-md bg-white! p-5! px-10!">
          <h3 className="text-center text-[18px] text-black">
            Register with a new account
          </h3>

          <form className="w-full! mt-5!" onSubmit={handleSubmit}>
            <div className="form-group w-full! mb-5!">
              <TextField
                type="text"
                name="name"
                id="name"
                label="Full Name"
                variant="outlined"
                className="w-full"
                onChange={onChangeInput}
              />
            </div>
            <div className="form-group w-full! mb-5!">
              <TextField
                type="email"
                id="email"
                name="email"
                label="Email Id"
                variant="outlined"
                className="w-full"
                onChange={onChangeInput}
              />
            </div>

            <div className="form-group w-full! mb-5! relative">
              <TextField
                type={isShowPassword === false ? "password" : "text"}
                id="password"
                name="password"
                label="Password *"
                variant="outlined"
                className="w-full"
                onChange={onChangeInput}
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
            >
              Forget Password?
            </a>

            <div className="flex items-center w-full mt-3! mb-3!">
              <Button className="btn-org btn-lg w-full">Register</Button>
            </div>

            <p>
              Already have an account?{" "}
              <Link className="link text-[14px] font-semibold" to="/login">
                Login In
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

export default Register;
