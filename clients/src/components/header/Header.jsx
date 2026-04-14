import React, { useContext } from 'react'
import { top_link } from '../../Data/data'
import { Link } from 'react-router-dom'
import Search from '../Search'
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { IoGitCompareOutline } from 'react-icons/io5';
import { FaRegHeart, FaRegUser } from 'react-icons/fa6'
import Tooltip from '@mui/material/Tooltip';
import Navigation from './Navigation';
import { MyContext } from '../../App';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import Divider from '@mui/material/Divider';
import { BsFillBagCheckFill } from 'react-icons/bs';
import { IoIosLogOut, IoMdHeartEmpty } from 'react-icons/io';






const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
        padding: '0 4px',
    },
}));

const Header = () => {


    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };


    const context = useContext(MyContext)

    return (
        <header className='bg-white'>
            <div className='top-strip py-2! border-t border-gray-200 border-b'>
                <div className='container'>
                    <div className='flex items-center justify-between'>
                        <div className='w-[50%] col-end-1'>
                            <p className='text-[14px] font-[500px]'>Get up to 50% off new season styles, limited time only</p>
                        </div>

                        <div className="col2 flex items-center justify-end">

                            <ul className='flex items-center gap-2'>
                                {top_link.map((link, index) => (
                                    <li key={index} className='list-none'>
                                        <Link to={link.linkPath} className='text-[13px] font-[500px] link'>{link.name}</Link>
                                    </li>

                                ))}
                            </ul>


                        </div>
                    </div>
                </div>
            </div>

            <div className=' header py-4! border-b border-gray-200'>
                <div className='container flex items-center justify-between'>
                    <div className='col1 w-[30%]'>
                        <h1 className='text-black font-bold text-3xl uppercase'>Classyshop</h1>
                        <span className='text-gray-600 font-semibold uppercase'>big mega shope</span>
                    </div>
                    <div className='col2 w-[40%]'>
                        <Search />
                    </div>
                    <div className='col3 w-[35%] flex items-center pl-7!'>

                        <ul className='flex items-center justify-end gap-3'>
                            {context.isLogin === false ? (
                                <li className='list-none'>
                                    <Link to='/login' className='link transition text-[15px] font-medium'>
                                        Login</Link> | &nbsp;
                                    <Link to='/register' className='link transition text-[15px] font-medium'>
                                        Register</Link>
                                </li>
                            ) : (

                                <>
                                    <Button
                                        onClick={handleClick}
                                        className='text-black! myAccountWrap flex items-center gap-3 cursor-pointer'>
                                        <Button className="w-10! h-10! min-w-10! rounded-full! bg-[#f1f1f1]">
                                            <FaRegUser className='text-[18px] text-[rgba(0,0,0,0.7)]' />
                                        </Button>

                                        <div className='info flex flex-col '>
                                            <h4 className='text-[14px] mb-0! text-[rgba(0,0,0,0.6)] font-medium capitalize text-left justify-start'>John Smith</h4>
                                            <span className='text-[13px] font-normal text-[rgba(0,0,0,0.6)] capitalize text-left justify-start'>john.smith@gamil.com</span>
                                        </div>
                                    </Button>
                                    <Menu
                                        anchorEl={anchorEl}
                                        id="account-menu"
                                    
                                        open={open}
                                        onClose={handleClose}
                                        onClick={handleClose}
                                        slotProps={{
                                            paper: {
                                                elevation: 0,
                                                sx: {
                                                    overflow: 'visible',
                                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                                    mt: 1.5,
                                                    '& .MuiAvatar-root': {
                                                        width: 32,
                                                        height: 32,
                                                        ml: -0.5,
                                                        mr: 1,
                                                    },
                                                    '&::before': {
                                                        content: '""',
                                                        display: 'block',
                                                        position: 'absolute',
                                                        top: 0,
                                                        right: 14,
                                                        width: 10,
                                                        height: 10,
                                                        bgcolor: 'background.paper',
                                                        transform: 'translateY(-50%) rotate(45deg)',
                                                        zIndex: 0,
                                                    },
                                                },
                                            },
                                        }}
                                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                    >
                                        <Link to="/my-account" className='w-full block'>
                                        <MenuItem onClick={handleClose} className='flex gap-2 py-2!'>
                                            <FaRegUser className='text-[18px]'/> <span className='text-[14px]!'>My Account</span>
                                        </MenuItem>
                                        </Link>
                                        <Link to="/my-orders" className='w-full block'>
                                        <MenuItem onClick={handleClose} className='flex gap-2 py-2!'>
                                            <BsFillBagCheckFill className='text-[18px]'/> <span className='text-[14px]!'>Orders</span>
                                        </MenuItem>
                                        </Link>
                                        <Link to="/my-list" className='w-full block'>
                                        <MenuItem onClick={handleClose} className='flex gap-2 py-2!'>
                                            <IoMdHeartEmpty className='text-[18px]'/> <span className='text-[14px]!'>My List</span>
                                        </MenuItem>
                                        </Link>
                                        <Link to="/logout" className='w-full block'>
                                        <MenuItem onClick={handleClose} className='flex gap-2 py-2!'>
                                            <IoIosLogOut className='text-[18px]'/> <span className='text-[14px]!'>Logout</span>
                                        </MenuItem>
                                        </Link>

                                    </Menu>
                                </>

                            )}

                            <li>
                                <Tooltip title="Compare">
                                    <IconButton aria-label="cart" >
                                        <StyledBadge badgeContent={4} color="secondary">
                                            <IoGitCompareOutline />
                                        </StyledBadge>
                                    </IconButton>
                                </Tooltip>
                            </li>
                            <li>
                                <Tooltip title="Wishlist">
                                    <IconButton aria-label="wishlist">
                                        <StyledBadge badgeContent={4} color="secondary">
                                            <FaRegHeart />
                                        </StyledBadge>
                                    </IconButton>
                                </Tooltip>

                            </li>
                            <li>

                                <Tooltip title="Cart">
                                    <IconButton aria-label="cart" onClick={() => context.setOpenCartPanel(true)}>
                                        <StyledBadge badgeContent={4} color="secondary">
                                            <MdOutlineShoppingCart />
                                        </StyledBadge>
                                    </IconButton>
                                </Tooltip>

                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <Navigation />
        </header>
    )
}

export default Header