import React from 'react'
import { Link } from 'react-router-dom'

const BannerBox = (props) => {
    return (
        <div className='box bannerBg overflow-hidden rounded-lg group'>
           <Link to={props.link}>
            <img src={props.img} className='w-full group-hover:scale-105 group-hover:rotate-1 transition-all' alt='banner' />
            </Link>
        </div>
    )
}

export default BannerBox