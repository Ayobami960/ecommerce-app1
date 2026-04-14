import React, { useState } from 'react'
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import "../Sidebar/style.css"
import { Collapse } from 'react-collapse';
import { FaAngleDown, FaAngleUp } from "react-icons/fa6"
import Button from '@mui/material/Button';
import RangeSlider from 'react-range-slider-input';
import Rating from "@mui/material/Rating"
import 'react-range-slider-input/dist/style.css';

const Sidebar = () => {
    const [isOpenCategoryFilter, setIsOpenCategoryFilter] = useState(true)
    const [isOpenAvailFilter, setIsOpenAvailFilter] = useState(true)
    const [isOpenSizeFilter, setIsOpenSizeFilter] = useState(true)
    const [value, setValue] = useState()
    return (
        <aside className='sidebar py-5'>
            <div className='box'>
                <h3 className='w-full mb-3! text-[16px] font-semibold flex items-center pr-5!'>Shop by Category
                    <Button className="w-7.5! h-7.5! min-w-7.5! rounded-full! ml-auto! text-black!"
                        onClick={() => setIsOpenCategoryFilter(!isOpenCategoryFilter)}>
                        {isOpenCategoryFilter === true ? <FaAngleUp /> : <FaAngleDown />}

                    </Button>
                </h3>

                <Collapse isOpened={isOpenCategoryFilter}>
                    <div className='scroll  relative px-4! -left-3.25'>
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Fashion"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Electronics"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Bags"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Footwear"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Groceries"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Beauty"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Wellness"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Jewellery"
                            className='w-full'
                            size="small" />
                    </div>
                </Collapse>
            </div>
            <div className='box'>
                <h3 className='w-full mb-3! text-[16px] font-semibold flex items-center pr-5!'>Available
                    <Button className="w-7.5! h-7.5! min-w-7.5! rounded-full! ml-auto! text-black!"
                        onClick={() => setIsOpenAvailFilter(!isOpenAvailFilter)}>
                        {isOpenAvailFilter === true ? <FaAngleUp /> : <FaAngleDown />}

                    </Button>
                </h3>

                <Collapse isOpened={isOpenAvailFilter}>
                    <div className='  relative px-4! -left-3.25'>
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Available (17)"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="In stock (17)"
                            className='w-full'
                            size="small" />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Not Available (1)"
                            className='w-full'
                            size="small" />

                    </div>
                </Collapse>
            </div>

            <div className='box mt-3!'>
                <h3 className='w-full mb-3! text-[16px] font-semibold flex items-center pr-5!'>Size
                    <Button className="w-7.5! h-7.5! min-w-7.5! rounded-full! ml-auto! text-black!"
                        onClick={() => setIsOpenSizeFilter(!isOpenSizeFilter)}>
                        {isOpenSizeFilter === true ? <FaAngleUp /> : <FaAngleDown />}

                    </Button>
                </h3>

                <Collapse isOpened={isOpenSizeFilter}>
                    <div className='scroll  relative px-4! -left-3.25'>
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Small (6)"
                            className='w-full'
                            size="small"
                        />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Medium (5)"
                            className='w-full'
                            size="small"
                        />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Not Available (1)"
                            className='w-full'
                            size="small"
                        />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="Large (7)"
                            className='w-full'
                            size="small"
                        />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="XL"
                            className='w-full'
                            size="small"
                        />
                        <FormControlLabel
                            required
                            control={<Checkbox />}
                            label="XXL"
                            className='w-full'
                            size="small"
                        />
                    </div>
                </Collapse>
            </div>

            <div className='box mt-4!'>
                <h3 className='w-full mb-3! text-[16px] font-semibold flex items-center pr-5!'>Filter By Price</h3>

                <RangeSlider />
                <div className='flex items-center gap-2! pt-4! pb-2! priceRange'>
                    <span className='text-[13px]'>
                        From: <strong className='text-dark'>Rs: {100}</strong>
                    </span>
                    <span className='ml-auto text-[13px]'>
                        From: <strong className='text-dark'>Rs: {5000}</strong>
                    </span>
                </div>
            </div>

            <div className='box mt-4!'>
                <h3 className='w-full mb-3! text-[16px] font-semibold flex items-center pr-5!'>Filter By Rating</h3>

                <div className='w-full'>
                    <Rating name='size-small' defaultValue={5} size='small' className="cursor-pointer" readOnly />
                </div>
                <div className='w-full'>
                    <Rating name='size-small' defaultValue={4} size='small' className="cursor-pointer" readOnly />
                </div>
                <div className='w-full'>
                    <Rating name='size-small' defaultValue={3} size='small' className="cursor-pointer" readOnly />
                </div>
                <div className='w-full'>
                    <Rating name='size-small' defaultValue={2} size='small' className="cursor-pointer" readOnly />
                </div>
                <div className='w-full'>
                    <Rating name='size-small' defaultValue={1} size='small' className="cursor-pointer" readOnly />
                </div>
            </div>

        </aside>
    )
}

export default Sidebar