import TextField from '@mui/material/TextField'
import fashion2 from "../../assets/fashion_step2.jpg"
import Button from '@mui/material/Button'
import {BsFillBagCheckFill} from "react-icons/bs"

const Checkout = () => {
  return (
    <section className='py-10!'>
      <div className='container flex gap-5'>
        <div className='leftCol w-[70%]'>
          <div className='card bg-white shadow-md p-5! rounded-md w-full'>
            <h1>Billing Details</h1>


            <form className='w-full mt-5!'>

              <div className='flex items-center gap-5! pt-2! pb-5!'>
                <div className='col w-[50%]'>
                  <TextField
                    type='Full Name'
                    className="w-full"
                    label="Full Name"
                    variant='outlined'
                    size='small' />
                </div>

                <div className='col w-[50%]'>
                  <TextField
                    type='email'
                    className="w-full"
                    label="Email"
                    variant='outlined'
                    size='small' />
                </div>

              </div>

              <h6 className='text-[14px] font-medium mb-3!'>Street address *</h6>

              <div className='flex items-center gap-5! pb-5!'>
                <div className='col w-full'>
                  <TextField

                    className="w-full"
                    label="House No. and Street Name"
                    variant='outlined'
                    size='small' />
                </div>

              </div>

              <div className='flex items-center gap-5! pb-5!'>
                <div className='col w-full'>
                  <TextField

                    className="w-full"
                    label="Apartment, suite, unit, etc. (optional)"
                    variant='outlined'
                    size='small' />
                </div>

              </div>


              <div className='flex items-center gap-5!  pb-5!'>
                <div className='col w-[50%]'>
                  <TextField

                    className="w-full"
                    label="Town / City *"
                    variant='outlined'
                    size='small' />
                </div>

                <div className='col w-[50%]'>
                  <TextField
                    type='text'
                    className="w-full"
                    label="State / County"
                    variant='outlined'
                    size='small' />
                </div>

              </div>


              <h6 className='text-[14px] font-medium '>Postcode/ZIP *</h6>

              <div className='flex items-center gap-5!  pb-5!'>
                <div className='col w-full'>
                  <TextField
                    className="w-full"
                    label="Zip Code *"
                    variant='outlined'
                    size='small' />
                </div>

              </div>

              <div className='flex items-center gap-5!  pb-5!'>
                <div className='col w-[50%]'>
                  <TextField

                    className="w-full"
                    label="Phone Number *"
                    variant='outlined'
                    size='small' />
                </div>

                <div className='col w-[50%]'>
                  <TextField
                    type='text'
                    className="w-full"
                    label="Email Address"
                    variant='outlined'
                    size='small' />
                </div>

              </div>


            </form>
          </div>
        </div>

        <div className='rightCol w-[30%]'>
          <div className='card shadow-md bg-white p-5! rouded-md'>
            <h2>Your Order</h2>

            <div className='flex items-center justify-between py-3! border-t border-b border-[rgba(0,0,0,0.1)]'>
              <span className='text-[14px] font-semibold'>Product</span>
              <span className='text-[14px] font-semibold'>Subtotal</span>
            </div>

            <div className='mb-5! scroll max-h-62.5 overflow-y-scroll overflow-x-hidden pr-2!'>
              <div className='flex items-center justify-between py-2!'>
                <div className='part1 flex items-center gap-3'>
                  <div className='img w-12.5 h-12.5 object-cover overflow-hidden rounded-md group'>
                    <img src={fashion2} className='w-full transition-all group-hover:scale-105' alt="" />
                  </div>


                  <div className='info'>
                    <h4 className='text-[14px]'>A-Line Kurti With Sh...</h4>
                    <span className='text-[13px]'>Qty : 1</span>
                  </div>
                </div>

                <span className='text-[14px] font-medium'>$200</span>
              </div>

              <div className='flex items-center justify-between py-2!'>
                <div className='part1 flex items-center gap-3'>
                  <div className='img w-12.5 h-12.5 object-cover overflow-hidden rounded-md group'>
                    <img src={fashion2} className='w-full transition-all group-hover:scale-105' alt="" />
                  </div>


                  <div className='info'>
                    <h4 className='text-[14px]'>A-Line Kurti With Sh...</h4>
                    <span className='text-[13px]'>Qty : 1</span>
                  </div>
                </div>

                <span className='text-[14px] font-medium'>$200</span>
              </div>


              <div className='flex items-center justify-between py-2!'>
                <div className='part1 flex items-center gap-3'>
                  <div className='img w-12.5 h-12.5 object-cover overflow-hidden rounded-md group'>
                    <img src={fashion2} className='w-full transition-all group-hover:scale-105' alt="" />
                  </div>


                  <div className='info'>
                    <h4 className='text-[14px]'>A-Line Kurti With Sh...</h4>
                    <span className='text-[13px]'>Qty : 1</span>
                  </div>
                </div>

                <span className='text-[14px] font-medium'>$200</span>
              </div>

               <div className='flex items-center justify-between py-2!'>
                <div className='part1 flex items-center gap-3'>
                  <div className='img w-12.5 h-12.5 object-cover overflow-hidden rounded-md group'>
                    <img src={fashion2} className='w-full transition-all group-hover:scale-105' alt="" />
                  </div>


                  <div className='info'>
                    <h4 className='text-[14px]'>A-Line Kurti With Sh...</h4>
                    <span className='text-[13px]'>Qty : 1</span>
                  </div>
                </div>

                <span className='text-[14px] font-medium'>$200</span>
              </div>
            </div>


            <Button className='btn-org btn-lg w-full flex items-center gap-2!'><BsFillBagCheckFill className='text-[20px]'/> Checkout</Button>



          </div>
        </div>
      </div>
    </section>
  )
}

export default Checkout