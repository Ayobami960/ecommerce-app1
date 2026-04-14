import React from 'react'
import {FaRegImages} from "react-icons/fa6";
const UploadBox = (props) => {
  return (
    <div className='uploadBox p-3 rounded-md overflow-hidden border border-dashed
    border-[rgba(0,0,0,0.3)] h-37.5 w-full b-gray-100 cursor-pointer hover:bg-gray-200 flex
    items-center justify-center flex-col relative'>
        <FaRegImages className=""/>
        <h4 className='text-[14px]'>Image Upload</h4>
        <input type="file" multiple={props.multiple} className='absolute top-14 left-0 w-full z-50 opacity-0' />
    </div>
  )
}

export default UploadBox