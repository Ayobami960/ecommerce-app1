import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/header/Header";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import ProductListing from "./Pages/ProductListing";
import ProductDetails from "./Pages/ProductDetails";
import { createContext, useState } from "react";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";

import DialogContent from "@mui/material/DialogContent";
import { IoCloseSharp } from "react-icons/io5";

import ProductZoom from "./components/ProductZoom";
import IconButton from "@mui/material/IconButton";
import ProductDetailsComponent from "./components/ProductDetails";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Drawer from "@mui/material/Drawer";
import CartPanel from "./components/CartPanel";
import CartPage from "./Pages/Cart";
import Verify from "./Pages/Verify";

import toast, {Toaster} from "react-hot-toast"
import ForgotPassword from "./Pages/ForgotPassword";
import Checkout from "./Pages/Checkout";
import MyAccount from "./Pages/MyAccount";
import MyList from "./Pages/MyList";
import Orders from "./Pages/Orders";


const MyContext = createContext();

function App() {
  const [openProductDetailsModal, setOpenProductDetailsModal] = useState(false);
  const [maxWidth, setMaxWidth] = useState("lg");
  const [fullWidth, setFullWidth] = useState(true);


  const [isLogin, setIsLogin] = useState(true);

  const [openCartPanel, setOpenCartPanel] = useState(false);

  const handleClickCloseProductDetailsModal = () => {
    setOpenProductDetailsModal(false);
  };

  const toggleCartPanel = (newOpen) => () => {
    setOpenCartPanel(newOpen);
  };

  const openAlertBox = (status, msg) => {
    if(status==="success"){
      toast.success(msg)
    }
     if(status==="error"){
      toast.error(msg)
    }
  }

  const values = {
    setOpenProductDetailsModal,
    setOpenCartPanel,
    toggleCartPanel,
    openCartPanel,
    openAlertBox,
    isLogin,
    setIsLogin
  };
  return (
    <>
      <MyContext.Provider value={values}>
        <Header />
        <Routes>
          <Route path={"/"} exact={true} element={<Home />} />
          <Route
            path={"/productListing"}
            exact={true}
            element={<ProductListing />}
          />
          <Route
            path={"/product/:id"}
            exact={true}
            element={<ProductDetails />}
          />
         
          <Route path={"/cart"} exact={true} element={<CartPage />} />
          <Route path={"/login"} exact={true} element={<Login />} />
          <Route path={"/register"} exact={true} element={<Register />} />
          <Route path={"/verify"} exact={true} element={<Verify />} />
          <Route path={"/forgot-password"} exact={true} element={<ForgotPassword />} />
          <Route path={"/checkout"} exact={true} element={<Checkout />} />
          <Route path={"/my-account"} exact={true} element={<MyAccount />} />
          <Route path={"/my-list"} exact={true} element={<MyList />} />
          <Route path={"my-orders"} exact={true} element={<Orders />} />



          
        </Routes>
        <Footer />
      </MyContext.Provider>

      <Toaster/>

      <Dialog
        open={openProductDetailsModal}
        fullWidth={fullWidth}
        maxWidth={maxWidth}
        onClose={handleClickCloseProductDetailsModal}
        className="productDetailsModal"
        // Make the modal box the positioning parent
        PaperProps={{
          sx: { position: "relative" },
        }}
      >
        {/* Close icon — real top right of modal */}
        <IconButton
          onClick={handleClickCloseProductDetailsModal}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 10,
          }}
          className="bg-[#f1f1f1]!"
        >
          <IoCloseSharp className="text-[20px]" />
        </IconButton>

        <DialogContent sx={{ p: 0 }}>
          <div className="flex items-center w-full p-5! productDetailsModalContainer">
            <div className="col1 w-[40%] px-3">
              <ProductZoom />
            </div>

            <div className="col2 w-[60%] py-8! px-8! pr-15 productContent">
              <ProductDetailsComponent />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* cart panel */}
      <Drawer
        open={openCartPanel}
        onClose={toggleCartPanel(false)}
        anchor={"right"}
        className=" cartPanel"
      >
        <div className="flex items-center justify-between py-3! px-4! gap-3 border-b border-[rgba(0,0,0,0.1)] overflow-hidden">
          <h4>Shopping Cart (1)</h4>
          <IoCloseSharp
            className="text-[20px] cursor-pointer"
            onClick={toggleCartPanel(false)}
          />
        </div>
        <CartPanel />
      </Drawer>
    </>
  );
}

export default App;

export { MyContext };
