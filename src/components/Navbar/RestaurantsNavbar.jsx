// import React from "react";
// import img12 from "../../assets/swiggy_logo.png";
// function RestaurantsNavbar() {
//   return (
//     <>
//       <div className="h-20 w-full bg-amber-300 px-10 py-1">
//         <div className="h-18 w-45 bg-lime-400 flex">
//           <img src={img12} alt="" />
//         </div>
//         <div>

//         </div>
//       </div>
//     </>
//   );
// }

// export default RestaurantsNavbar;


import React from "react";
import { Search, Tag, HelpCircle, User, ShoppingCart, ChevronDown } from "lucide-react";
import logo from "../../assets/swiggy_logo.png";

function RestaurantsNavbar() {
  return (
    <div className="w-full h-[70px] bg-white shadow-md flex items-center justify-between px-20">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-6">

        {/* Logo */}
        <img src={logo} alt="logo" className="w-12 cursor-pointer" />

        {/* Location */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="font-semibold border-b-2 border-black">
            Other
          </span>

          <ChevronDown className="text-orange-500" size={18}/>
        </div>

      </div>

      {/* RIGHT SIDE MENU */}
      <div className="flex items-center gap-10 text-gray-700 font-medium">

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <ShoppingCart size={20} />
          <span>Swiggy Corporate</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <Search size={20} />
          <span>Search</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <Tag size={20} />
          <span>Offers</span>
          <span className="text-xs text-orange-500 font-bold">NEW</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <HelpCircle size={20} />
          <span>Help</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <User size={20} />
          <span>Sign In</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500">
          <ShoppingCart size={20} />
          <span>Cart</span>
        </div>

      </div>
    </div>
  );
}

export default RestaurantsNavbar;