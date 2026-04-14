import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Jewellers from "../../assets/Bliss_Blush.jpg";
import { MdOutlineDeleteOutline } from "react-icons/md"
import Button from '@mui/material/Button';
import { MyContext } from '../../App';

const CartPanel = () => {
    const context = useContext(MyContext)
    return (
        <>
            <div className="scroll w-full max-h-75 overflow-y-scroll overflow-x-hidden py-3! px-5!">
                <div className="cartItem w-full flex items-center gap-4! border-b border-[rgba(0,0,0,0.1)] pb-4!">
                    <div className="img w-[25%] overflow-hidden h-20 rounded-md">
                        <Link to="/product/328743894"
                            className='block group'
                            onClick={() => context.toggleCartPanel(false)}
                        >
                            <img src={Jewellers} className="w-full group-hover:scale-105" alt="" />
                        </Link>
                    </div>

                    <div className="info w-[75%] pr-5! relative">
                        {/* <Link to="productListing"> */}
                        <Link to="/product/328743894"
                            onClick={() => context.toggleCartPanel(false)}
                        >
                            <h4 className="text-[16px] font-medium w-65">
                                A-Line Kurti With Sharara & Dupatta
                            </h4>
                        </Link>

                        {/* </Link> */}
                        <p className='flex items-center gap-5! mt-2! mb-2!'>
                            <span>Qty : <span>2</span></span>
                            <span className='text-[#ff5252] font-bold'>Price : $25</span>
                        </p>

                        <MdOutlineDeleteOutline className='absolute top-2.5 right-2.5  cursor-pointer text-[20px] link transition-all' />

                    </div>
                </div>

            </div>

            <br />

            <div className='bottomSec absolute bottom-2.5 left-2.5 w-full overflow-hidden pr-5!'>
                <div className='bottomInfo py-3! px-4! w-full border-t border-[rgba(0,0,0,0.1)] flex items-center justify-between flex-col'>
                    <div className='flex items-center justify-between w-full'>
                        <span className='text-[14px] font-bold'>1 item</span>
                        <span className='text-[#ff5252] font-bold'>$86.00</span>
                    </div>
                    <div className='flex items-center justify-between w-full'>
                        <span className='text-[14px] font-bold'>Shipping</span>
                        <span className='text-[#ff5252] font-bold'>$86.00</span>
                    </div>
                </div>
                <div className='bottomInfo py-3! px-4! w-full border-t border-[rgba(0,0,0,0.1)] flex items-center justify-between flex-col'>
                    <div className='flex items-center justify-between w-full'>
                        <span className='text-[14px] font-bold'>Total (tax excl.)</span>
                        <span className='text-[#ff5252] font-bold'>$93.00</span>
                    </div>

                    <br />

                    <div className='flex items-center justify-between w-full! gap-5!'>
                        <Link to="/cart" className='w-[50%]! d-block'
                         onClick={() => context.toggleCartPanel(false)}
                        >
                            <Button className='btn-org btn-lg w-full'>View Cart</Button>
                        </Link>
                        <Link to="/checkout" className='w-[50%]! d-block'
                         onClick={() => context.toggleCartPanel(false)}
                        >
                            <Button className='btn-org btn-border btn-lg w-full'>Checkout</Button>
                        </Link>

                    </div>
                </div>
            </div>


        </>
    )
}

export default CartPanel