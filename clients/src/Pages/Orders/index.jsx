import React, { useState } from 'react'
import AccountSidebar from '../../components/AccountSidebar'
import Button from '@mui/material/Button'
import { FaAngleDown } from 'react-icons/fa'
import Badge from '../../components/Badge'
import profile from "../../assets/wellness.png"
import {FaAngleUp} from "react-icons/fa6"
const Orders = () => {
  const [isOpenOrderProduct, setIsOpenOrderProduct] = useState()
  const isShowOrderdProduct = (index) => {
    if (isOpenOrderProduct === index) {
      setIsOpenOrderProduct(null)
    } else {
      setIsOpenOrderProduct(index)
    }

  }
  return (
    <section className='py-10! w-full'>
      <div className='container flex gap-5'>
        <div className='col1 w-[20%]'>
          <AccountSidebar />
        </div>


        <div className='col2 w-[80%]'>
          <div className="shadow-md rounded-md  bg-white!">
            <div className="py-2! px-3! border-b border-[rgba(0,0,0,0.1)]">
              <h2>My Orders</h2>
              <p className="mt-0">
                There are{" "}
                <span className="font-bold text-[#ff5252]">
                  2 products in my orders
                </span>
              </p>
              <div className="relative overflow-x-auto mt-5!">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                  <thead className="text-xs text-gray-800 uppercase bg-gray-100!">
                    <tr>

                      <th scope="col" className="px-6! py-3!">
                        &nbsp;
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Orderid
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Payment id
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Products
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Name
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Phone Number
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Address
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Pincode
                      </th><th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Total Amount
                      </th><th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Email
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        User id
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Order Status
                      </th>
                      <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b  dark:text-gray-800">
                      <td className='px-6 py-4 font-medium'>
                        <Button onClick={() => isShowOrderdProduct(0)} className='w-10! h-10! min-w-10! rounded-full! bg-[#f1f1f1]!'>
                           
                          {
                            isOpenOrderProduct === 0 ? <FaAngleDown 
                            className='text-[16px] text-[rgba(0,0,0,0.7)]' /> : <FaAngleUp 
                            className='text-[16px] text-[rgba(0,0,0,0.7)]' /> 
                          }
                        </Button>

                      </td>
                      <td className="px-6! py-4! whitespace-nowrap ">
                        <span className='text-[#ff5252]'>1492435i53i25i395i4i35i45i9634</span>
                      </td>
                      <td className="px-6! py-4! whitespace-nowrap ">32.5"L x 18.5"W x 16.5"H</td>
                      <td className="px-6! py-4! whitespace-nowrap ">32."L x 24"W x 18.5"H</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                      <td className="px-6! py-4! whitespace-nowrap "><Badge status="delivered" /></td>
                      <td className="px-6! py-4! whitespace-nowrap ">24</td>
                    </tr>
                    {
                      isOpenOrderProduct === 0 && <tr>
                        <td className=' pl-20!' colSpan={6}>
                          <div className="relative overflow-x-auto ">
                            <table className="w-full text-sm text-left rtl:text-right text-body">
                              <thead className="text-xs text-gray-800 uppercase bg-gray-100!">
                                <tr>

                                  <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                                    Product Id
                                  </th>
                                  <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                                    Product Title
                                  </th>
                                  <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                                    Image
                                  </th>
                                  <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                                    Quantity

                                  </th>
                                  <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                                    Price

                                  </th>
                                  <th scope="col" className="px-6! py-3! whitespace-nowrap ">
                                    Sub Total
                                  </th>

                                </tr>
                              </thead>
                              <tbody>
                                <tr className="bg-white border-b  dark:text-gray-800">

                                  <td className="px-6! py-4! whitespace-nowrap ">
                                    <span className='text-[#ff5252]'>1492435i53i25i395i4i35i45i9634</span>
                                  </td>
                                  <td className="px-6! py-4! whitespace-nowrap ">32.5"L x 18.5"W x 16.5"H</td>
                                  <td className="px-6! py-4! whitespace-nowrap ">32."L x 24"W x 18.5"H</td>
                                  <td className="px-6! py-4! whitespace-nowrap ">
                                    <img src={profile} className='w-15 h-15 object-cover rounded-md' alt="" />
                                  </td>
                                  <td className="px-6! py-4! whitespace-nowrap ">24</td>
                                  <td className="px-6! py-4! whitespace-nowrap ">24</td>


                                </tr>


                                <tr>
                                  <td className='bg-[#f1f1f1]' colSpan={12}>

                                  </td>

                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </td>

                      </tr>
                    }


                  </tbody>
                </table>
              </div>
            </div>




          </div>
        </div>
      </div>
    </section>
  )
}

export default Orders