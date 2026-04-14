import React, { useEffect, useState } from "react"
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import { IoMdClose } from "react-icons/io"
import "../Navigation/style.css"
import CategoryCollapse from "../../CategoryCollapse";
const CategoryPanel = (props) => {

  
  const toggleDrawer = (newOpen) => () => {
    props.setIsOpenCatPanel(newOpen);
  };


 


  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" className="categoryPanel">
      <h3 className="p-3! text-[16px] font-medium flex items-center justify-between ">Shop By Categories <IoMdClose className="cursor-pointer text-[20px]" onClick={toggleDrawer(false)} /></h3>
      <Divider />

     <CategoryCollapse/>
    </Box>
  );


  return (
    <>

      <Drawer open={props.isOpenCatPanel} onClose={toggleDrawer(false)}>

        {DrawerList}
      </Drawer>
    </>
  )
}

export default CategoryPanel