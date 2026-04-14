import React from 'react'
import { IoSearch } from "react-icons/io5"
import Button from "@mui/material/Button"

const Search = () => {
    return (
        <div className='searchBox w-full h-12.5  bg-[#e5e5e5] rounded-[5px]! relative p-2'>
            <input
                type='text'
                placeholder='Search for products...'
                className='w-full h-8.75 focus:outline-none bg-inherit p-2! text-[15px]' />

            {/* install material ui */}
            <Button className='absolute!  top-1.25 right-1.25 z-50 w-9.25 min-w-9.25 h-9.25 rounded-full! text-black!'>
                <IoSearch className='text-[#4e4e4e] text-[22px]' />
            </Button>
            
        </div>
    )
}

export default Search