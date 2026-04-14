import { IoShieldCheckmarkSharp } from "react-icons/io5"
import OtpBox from "../../components/OtpBox"
import Button from "@mui/material/Button"
import { useState } from "react"
const Verify = () => {
  const [otp, setOtp] = useState("");
  const handleOtpChange = (value) => {
    setOtp(value);
  }

  const verityOTP = (e) => {
    e.preventDefault()
    alert(otp)
  }
  return (
    <section className='section py-10!'>
      <div className='container'>
        <div className='card shadow-md w-100 m-auto! rounded-md bg-white p-5! px-10!'>
          <div className="text-center flex items-center justify-center mb-3!">
            <IoShieldCheckmarkSharp className="text-[24px] md:text-[32px] text-green-600" />
          </div>
          <h3 className='text-center text-[18px]  text-black mt-4! mb-1!'>Verify OTP</h3>

          <p className="text-center mt-0 mb-4!">OTP send to <span className="text-[#ff5252] font-bold">smith@gmail.com</span></p>
          <form onSubmit={verityOTP}>
            <OtpBox length={6} onChange={handleOtpChange} />
            <div className="flex items-center justify-center mt-5! px-5!">
              <Button type="submit" className="w-full btn-org btn-lg">Verify OTP</Button>
            </div>
          </form>

        </div>
      </div>
    </section>
  )
}

export default Verify