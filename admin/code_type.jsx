import React, { useContext } from 'react';
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import { MyContext } from '../../App';

const MenuIcon = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 11H15V13H3V11ZM3 18H21V20H3V18ZM3 4H21V6H3V4Z"></path>
    </svg>
);

const BellIcon = () => (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
);

const UserIcon = () => (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

const LogoutIcon = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
        <path d="M160 240h160V128l192 128-192 128V272H160v-32zM80 64h128V32H80C35.8 32 0 67.8 0 112v288c0 44.2 35.8 80 80 80h128v-32H80c-26.5 0-48-21.5-48-48V112c0-26.5 21.5-48 48-48z"></path>
    </svg>
);

const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: '0 4px',
    },
}));

const Header = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const openMyAcc = Boolean(anchorEl);

    const handleClickMyAcc = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleCloseMyAcc = () => {
        setAnchorEl(null);
    };

    const context = useContext(MyContext);

    const profileImg = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150";

    return (
        /*
          FIX: Removed `md:pl-57! lg:pl-90!` — those were hardcoded left paddings
          added to compensate for the fixed sidebar, which is now gone.
          The header sits in a flex column and spans the full width naturally.
          `sticky top-0 z-20` keeps it pinned while content scrolls.
        */
        <header className='w-full h-auto py-2 px-6 shadow-sm bg-white flex items-center justify-between sticky top-0 z-20'>
            <div className='part1'>
                <Button
                    className='w-10! h-10! rounded-full! min-w-10! text-[rgba(0,0,0,0.8)]'
                    onClick={() => context.setIsSidebarOpen(!context.isSidebarOpen)}
                >
                    <div className='text-[18px]'>
                        <MenuIcon />
                    </div>
                </Button>
            </div>

            <div className='part2 flex items-center justify-end gap-5'>
                <IconButton aria-label="notifications">
                    <StyledBadge badgeContent={4} color="secondary">
                        <BellIcon />
                    </StyledBadge>
                </IconButton>

                <div className='relative'>
                    <div
                        className='rounded-full w-10 h-10 overflow-hidden cursor-pointer border border-gray-200'
                        onClick={handleClickMyAcc}
                    >
                        <img
                            src={profileImg}
                            className='w-full h-full object-cover'
                            alt="Profile"
                        />
                    </div>

                    <Menu
                        anchorEl={anchorEl}
                        id="account-menu"
                        open={openMyAcc}
                        onClose={handleCloseMyAcc}
                        onClick={handleCloseMyAcc}
                        slotProps={{
                            paper: {
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.12))',
                                    mt: 1.5,
                                    minWidth: '220px',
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
                        <div className='px-4 py-3 flex items-center gap-3 outline-none'>
                            <div className='rounded-full w-10 h-10 overflow-hidden shrink-0'>
                                <img src={profileImg} className='w-full h-full object-cover' alt="" />
                            </div>
                            <div className='info'>
                                <h3 className='text-[14px] font-semibold leading-tight'>Angelina Gotelli</h3>
                                <p className='text-[11px] font-normal opacity-60'>admin-01@ecme.com</p>
                            </div>
                        </div>

                        <Divider />

                        <MenuItem onClick={handleCloseMyAcc} className='flex items-center gap-3 py-2!'>
                            <UserIcon />
                            <span className='text-[14px] font-medium'>Profile</span>
                        </MenuItem>

                        <MenuItem onClick={handleCloseMyAcc} className='flex items-center gap-3 py-2!'>
                            <LogoutIcon />
                            <span className='text-[14px] font-medium'>Sign Out</span>
                        </MenuItem>
                    </Menu>
                </div>
            </div>
        </header>
    );
};

export default Header;
















import Button from '@mui/material/Button'
import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { RxDashboard } from "react-icons/rx"
import { FaAngleDown, FaRegImage } from "react-icons/fa"
import { FiUsers } from "react-icons/fi"
import { RiProductHuntLine } from "react-icons/ri"
import { TbCategory } from "react-icons/tb"
import { IoBagCheckOutline } from "react-icons/io5"
import { IoMdLogOut } from 'react-icons/io'
import Collapse from "react-collapse"
import { MyContext } from '../../App'

const Sidebar = () => {
  const [subMenuIndex, setSubMenuIndex] = useState(null)

  const isOpenSubMenu = (index) => {
    setSubMenuIndex(prev => prev === index ? null : index)
  }

  const context = useContext(MyContext)

  return (
    /*
      REMOVED: `sticky top-0` and `h-screen`
      The parent flex row in App.jsx is now `overflow-hidden` with a fixed height,
      so the sidebar naturally fills the full remaining height (`h-full`) and
      never scrolls with the content — the content div is the only thing that scrolls.
      
      Added `overflow-y-auto` so if the nav items are taller than the viewport,
      the sidebar itself can scroll independently.
    */
    <div
      className='sidebar bg-red-300 h-full shrink-0 border-r border-[rgba(0,0,0,0.1)] 
      py-2 px-4 overflow-y-auto overflow-x-hidden transition-all duration-300 ease-in-out'
      style={{
        width: context.isSidebarOpen ? '18%' : '0px',
        padding: context.isSidebarOpen ? undefined : '0',
      }}
    >
      <div className='py-2 w-full'>
        <Link to="/">
          <img
            src="https://ecme-react.themenate.net/img/logo/logo-light-full.png"
            className='w-37.5'
            alt="Ecme Logo"
          />
        </Link>
      </div>

      <ul className='mt-4'>

        {/* Dashboard */}
        <li>
          <Link to="/">
            <Button className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'>
              <RxDashboard className='text-[20px]' />
              <span>Dashboard</span>
            </Button>
          </Link>
        </li>

        {/* Home Sliders */}
        <li>
          <Button
            className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'
            onClick={() => isOpenSubMenu(1)}
          >
            <FaRegImage className='text-[18px]' />
            <span>Home Sliders</span>
            <span className='ml-auto w-7.5 h-7.5 flex items-center justify-center'>
              <FaAngleDown className={`transition-all ${subMenuIndex === 1 ? 'rotate-180' : ''}`} />
            </span>
          </Button>
          <Collapse isOpened={subMenuIndex === 1}>
            <ul className='w-full'>
              <li className='w-full'>
                <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                  <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                  Home Banner List
                </Button>
              </li>
              <li className='w-full'>
                <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                  <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                  Add Home Banner Slider
                </Button>
              </li>
            </ul>
          </Collapse>
        </li>

        {/* Users */}
        <li>
          <Link to="/users">
            <Button className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'>
              <FiUsers className='text-[20px]' />
              <span>User</span>
            </Button>
          </Link>
        </li>

        {/* Product */}
        <li>
          <Button
            className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'
            onClick={() => isOpenSubMenu(2)}
          >
            <RiProductHuntLine className='text-[20px]' />
            <span>Product</span>
            <span className='ml-auto w-7.5 h-7.5 flex items-center justify-center'>
              <FaAngleDown className={`transition-all ${subMenuIndex === 2 ? 'rotate-180' : ''}`} />
            </span>
          </Button>
          <Collapse isOpened={subMenuIndex === 2}>
            <ul className='w-full'>
              <li className='w-full'>
                <Link to="/products">
                  <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                    <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                    Product List
                  </Button>
                </Link>
              </li>
              <li className='w-full'>
                <Link to="/product/upload">
                  <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                    <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                    Product Upload
                  </Button>
                </Link>
              </li>
            </ul>
          </Collapse>
        </li>

        {/* Category */}
        <li>
          <Button
            className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'
            onClick={() => isOpenSubMenu(3)}
          >
            <TbCategory className='text-[20px]' />
            <span>Category</span>
            <span className='ml-auto w-7.5 h-7.5 flex items-center justify-center'>
              <FaAngleDown className={`transition-all ${subMenuIndex === 3 ? 'rotate-180' : ''}`} />
            </span>
          </Button>
          <Collapse isOpened={subMenuIndex === 3}>
            <ul className='w-full'>
              <li className='w-full'>
                <Link to="/categories">
                  <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                    <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                    Category List
                  </Button>
                </Link>
              </li>
              <li className='w-full'>
                <Link to="/category/add">
                  <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                    <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                    Add A Category
                  </Button>
                </Link>
              </li>
              <li className='w-full'>
                <Link to="/category/subCat">
                  <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                    <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                    Sub Category List
                  </Button>
                </Link>
              </li>
              <li className='w-full'>
                <Link to="/category/subCat/add">
                  <Button className='text-[rgba(0,0,0,0.8)]! capitalize! justify-start! w-full! text-[13px] font-medium pl-9! flex gap-3'>
                    <span className='block w-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.2)]'></span>
                    Add a Sub Category
                  </Button>
                </Link>
              </li>
            </ul>
          </Collapse>
        </li>

        {/* Orders */}
        <li>
          <Link to="/orders">
            <Button className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'>
              <IoBagCheckOutline className='text-[20px]' />
              <span>Orders</span>
            </Button>
          </Link>
        </li>

        {/* Logout */}
        <li>
          <Button className='w-full capitalize! justify-start! flex gap-3 text-[14px] text-[rgba(0,0,0,0.8)]! font-medium items-center py-2! hover:bg-[#f1f1f1]'>
            <IoMdLogOut className='text-[20px]' />
            Logout
          </Button>
        </li>

      </ul>
    </div>
  )
}

export default 

























import React, { createContext, useState, useMemo } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Header from './Components/Header'
import Sidebar from './Components/Sidebar'
import Dashboard from './pages/Dashboard'

const MyContext = createContext()

const AppLayout = ({ children }) => {
  return (
    /*
      KEY FIX: The outer section is `h-screen overflow-hidden` — the viewport
      is locked, nothing on the body/root scrolls.

      Inside, we have:
        - Header: fixed height, never scrolls
        - A flex row below the header that fills remaining height (`flex-1 overflow-hidden`)
            - Sidebar: `h-full overflow-y-auto` — scrolls independently if nav is tall
            - Content: `flex-1 overflow-y-auto` — ONLY this div scrolls
      
      Because the sidebar is a sibling of the scrolling content div (not inside it),
      it never moves when content scrolls.
    */
    <section className='flex flex-col h-screen overflow-hidden bg-[#f4f5f7]'>
      <Header />
      <div className='flex flex-1 overflow-hidden'>
        <Sidebar />
        <div className='flex-1 overflow-y-auto py-6 px-6 min-w-0'>
          {children}
        </div>
      </div>
    </section>
  )
}

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const values = useMemo(() => ({
    isSidebarOpen,
    setIsSidebarOpen,
  }), [isSidebarOpen])

  const router = useMemo(() => createBrowserRouter([
    {
      path: '/',
      element: (
        <AppLayout>
          <Dashboard />
        </AppLayout>
      ),
    },
    {
      path: '/users',
      element: (
        <AppLayout>
          <h1 className='text-xl font-semibold text-gray-800'>Users</h1>
        </AppLayout>
      ),
    },
    {
      path: '/products',
      element: (
        <AppLayout>
          <h1 className='text-xl font-semibold text-gray-800'>Products</h1>
        </AppLayout>
      ),
    },
    {
      path: '/orders',
      element: (
        <AppLayout>
          <h1 className='text-xl font-semibold text-gray-800'>Orders</h1>
        </AppLayout>
      ),
    },
  ]), [isSidebarOpen])

  return (
    <MyContext.Provider value={values}>
      <RouterProvider router={router} />
    </MyContext.Provider>
  )
}

export default App
export { MyContext }