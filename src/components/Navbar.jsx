import React from "react";
import image from '../assets/collaboration1.png'
import { Search,ArrowUpRight  } from "lucide-react";
function Navbar() {
  return (
    <>
      <div className="h-18 w-full bg-white text-white ">
        <div className="h-22 py-2  px-30 bg-[#FF5200] flex items-center justify-between">
          <img src={image} alt="" className="w-34" />
          <div className="h-15 w-2/3  flex justify-evenly px-4 items-center font-bold">
            
              
              <h1>Swiggy Corporate</h1>
              <h1>Partner with us</h1>

              <button className="border border-white px-4 py-4 w-45 rounded-2xl flex justify-evenly outline-none">Get the App <ArrowUpRight /> </button>
              <button className=" bg-black border-white px-4 py-4 w-35 rounded-2xl ">Sign in</button>
           
            
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
