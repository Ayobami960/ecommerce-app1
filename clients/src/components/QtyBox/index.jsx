import Button from "@mui/material/Button";
import React, { useState } from "react";
import { FaAngleUp, FaAngleDown } from "react-icons/fa6";
const QtyBox = () => {
  const [qtyVal, setQtyVal] = useState(1);

  const plusQty = () => {
    setQtyVal(qtyVal + 1);
  };
  const minusQty = () => {
   if(qtyVal===1){
    setQtyVal(1)
   }else{
     setQtyVal(qtyVal - 1);
   }
  };
  return (
    <div className="qtyBox flex items-center relative">
      <input
        type="number"
        className="w-full h-11.25! p-2! pl-5 text-[15px] focus:outline-none
         focus-none border border-[rgba(0,0,0,0.2)]"
        value={qtyVal}
      />

      <div
        className="flex items-center flex-col justify-between h-10 
      absolute top-0 right-0 z-50 "
      >
        <Button
          className="min-w-7.5! w-7.5! h-6.25! text-black! rounded-none! hover:bg-[#f1f1f1]!"
          onClick={plusQty}
        >
          <FaAngleUp className="text-[12px] opacity-55" />
        </Button>
        <Button
          className="min-w-7.5! w-7.5! h-6.25! text-black! rounded-none! hover:bg-[#f1f1f1]!"
          onClick={minusQty}
        >
          <FaAngleDown  className="text-[12px] opacity-55" />
        </Button>
      </div>

    </div>
  );
};

export default QtyBox;
