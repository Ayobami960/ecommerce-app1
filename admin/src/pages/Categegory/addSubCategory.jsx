import React, { useState } from 'react'
import { IoMdClose } from 'react-icons/io'
import UploadBox from '../../Components/UploadBox'
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { FaCloudUploadAlt } from 'react-icons/fa';
import ImageCategory from "../../assets/footwear.png"
import { Button, MenuItem, Select } from '@mui/material';

const AddSubCategory = () => {
    const [productCat, setProductCat] = useState('');
    const handleChangeProductCat = (event) => {
        setProductCat(event.target.value)
    }
    return (
        <section className='p-5 bg-gray-50'>
            <form className='form py-3 p-8'>
                <div className='scroll max-h-[72vh] overflow-y-scroll pr-4'>
                    <div className="grid grid-cols-4 gap-5">
                        <div className='col'>
                            <h3 className='text-[14px] font-bold mb-1 text-black'>Product Category</h3>
                            <Select
                                className='w-full h-10'
                                id="productCatDrop"
                                size='smail'
                                value={productCat}
                                label="Category"
                                onChange={handleChangeProductCat}
                            >
                                <MenuItem value="">None</MenuItem>
                                <MenuItem value={10}>Fashion</MenuItem>
                            </Select>
                        </div>

                        <div className='col'>
                            <h3 className='text-[14px] font-bold mb-1 text-black'>Sub Category Name</h3>
                            <input type="text" className='w-full h-10 border border-[rgba(0,0,0,0.1)]
          focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm bg-[#fafafa]' />
                        </div>

                        {/* <div className='uploadBoxWrapper relative'>
                            <span className='absolute w-4 h-4 rounded-full overflow-hidden
                               bg-red-700 top-0 right-0 flex items-center justify-center
                                z-50 cursor-pointer '>
                                <IoMdClose className='text-white text-[17px]' />
                            </span>
                            <div className='uploadBox p-3 rounded-md overflow-hidden border border-dashed
                              border-[rgba(0,0,0,0.3)] h-37.5 w-full bg-gray-100 cursor-pointer hover:bg-gray-200 flex
                              items-center justify-center flex-col relative'>
                                <LazyLoadImage
                                    className="h-full w-full object-cover"
                                    alt={'image'}
                                    effect="blur"
                                    wrapperProps={{
                                        // If you need to, you can tweak the effect transition using the wrapper style.
                                        style: { transitionDelay: "1s" },
                                    }}
                                    src={ImageCategory}
                                />
                            </div>

                        </div>
                        <UploadBox multiple={false} /> */}
                    </div>
                </div>

                <br />
                <div className='w-62.5'>
                    <Button type='button' className='btn-blue btn-lg w-full flex gap-2 '>
                        <FaCloudUploadAlt className='text-[25px] text-white' />
                        Publish and View</Button>
                </div>
            </form>
        </section>
    )
}

export default AddSubCategory