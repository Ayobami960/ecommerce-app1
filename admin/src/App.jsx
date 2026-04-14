import React, { createContext, useState } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import Header from './Components/Header'
import Sidebar from './Components/Sidebar'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Products from './pages/Products'
import AddProduct from './pages/Products/addProduct'


import Dialog from '@mui/material/Dialog';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { IoMdClose } from "react-icons/io"
import Slide from '@mui/material/Slide';

import HomeSliderBanner from './pages/HomeSliderBanner'
import AddHomeSlide from './pages/HomeSliderBanner/addHomeSlide'
import AddCategory from './pages/Categegory/addCategory'


import CategoryList from './pages/Categegory'
import SubCategoryList from './pages/Categegory/subCatList'
import AddSubCategory from './pages/Categegory/addSubCategory'
import Users from './pages/Users'
import Orders from './pages/Orders'
import ForgotPassword from './pages/ForgotPassword'
import VerifyAccount from './pages/VerifyAccount'
import ChangePassword from './pages/ChangePassword'


const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


const MyContext = createContext();

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLogin, setIsLogin] = useState(false);

  const [isOpenFullScreenPanel, setIsOpenFullScreenPanel] = useState({
    open: false,
    model: ''
  })




  const router = createBrowserRouter([
    {
      path: "/",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <Dashboard />
              </div>
            </div>
          </section>
        </>
      ],
    },
    {
      path: "/login",
      exact: true,
      element: [
        <>
          <Login />
        </>
      ],
    },
    {
      path: "/forgot-password",
      exact: true,
      element: [
        <>
          <ForgotPassword />
        </>
      ],
    },
     {
      path: "/verify-account",
      exact: true,
      element: [
        <>
          <VerifyAccount />
        </>
      ],
    },
     {
      path: "/change-passsword",
      exact: true,
      element: [
        <>
          <ChangePassword />
        </>
      ],
    },
    
    {
      path: "/sign-up",
      exact: true,
      element: [
        <>
          <SignUp />
        </>
      ],
    },
    {
      path: "/products",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <Products />
              </div>
            </div>
          </section>
        </>
      ],
    },
    {
      path: "/product/upload",
      exact: true,
      element: [
        <>
          <AddProduct />
        </>
      ],
    },
    {
      path: "/homeSlider/list",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <HomeSliderBanner />
              </div>
            </div>
          </section>
        </>
      ],
    },
    {
      path: "/category/list",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <CategoryList />
              </div>
            </div>
          </section>
        </>
      ],
    },
    {
      path: "/subcategory/list",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <SubCategoryList />
              </div>
            </div>
          </section>
        </>
      ],
    },
    {
      path: "/users",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <Users />
              </div>
            </div>
          </section>
        </>
      ],
    },

     {
      path: "/orders",
      exact: true,
      element: [
        <>
          <section className='main'>
            <Header />
            <div className='contentMain flex'>
              <div className={`overflow-hidden sidebarWrapper ${isSidebarOpen === true ? 'w-[18%]' : 'w-0 opacity-0'} transition-all`}>
                <Sidebar />
              </div>
              <div className={`contentRight py-4 px-5 ${isSidebarOpen === false ? 'w-full' : 'w-[82%]'} transition-all`}>

                <Orders />
              </div>
            </div>
          </section>
        </>
      ],
    },
  
  ])



  const values = {
    isSidebarOpen,
    setIsSidebarOpen,
    isLogin,
    setIsLogin,
    isOpenFullScreenPanel,
    setIsOpenFullScreenPanel
  }
  return (
    <>
      <MyContext.Provider value={values}>
        <RouterProvider router={router} />
        <Dialog
          fullScreen
          open={isOpenFullScreenPanel.open}
          onClose={() => setIsOpenFullScreenPanel({
            open: false
          })}
          slots={{
            transition: Transition,
          }}
        >
          <AppBar sx={{ position: 'relative' }}>
            <Toolbar>
              <IconButton
                edge="start"
                color="inherit"
                onClick={() => setIsOpenFullScreenPanel({
                  open: false
                })}
                aria-label="close"
              >
                <IoMdClose className="text-gray-800" />
              </IconButton>
              <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                <span className='text-gray-800'>{isOpenFullScreenPanel?.model}</span>
              </Typography>

            </Toolbar>
          </AppBar>

          {
            isOpenFullScreenPanel?.model === "Add Product" && <AddProduct />
          }


          {
            isOpenFullScreenPanel?.model === "Add Home Slide" && <AddHomeSlide />
          }

          {
            isOpenFullScreenPanel?.model === "Add new category" && <AddCategory />
          }

          {
            isOpenFullScreenPanel?.model === "Add New Sub category" && <AddSubCategory />
          }

        </Dialog>

      </MyContext.Provider>
    </>
  )
}

export default App
export { MyContext }