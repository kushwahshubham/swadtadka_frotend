import React from "react";
import { MapPin, ChevronDown, Search, User } from "lucide-react";

function Navbar() {
  return (
    <div className="w-full bg-white shadow-sm flex items-center justify-between px-6 py-3">
      
      {/* Left Section */}
      <div className="flex items-center gap-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-orange-500 text-white font-bold px-2 py-1 rounded">
            S
          </div>
          <h1 className="text-xl font-bold text-orange-500">Swiggy</h1>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 cursor-pointer">
          <MapPin className="text-orange-500" size={18} />
          <span className="text-gray-700 font-medium">
            Setup your precise location
          </span>
          <ChevronDown size={16} />
        </div>
      </div>

      {/* Search Bar */}
      <div className="w-[40%] bg-gray-100 rounded-full flex items-center px-4 py-2">
        <Search className="text-gray-500 mr-2" size={18} />
        <input
          type="text"
          placeholder="Search for restaurant and food"
          className="w-full bg-transparent outline-none text-sm"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer">
          <User size={18} />
        </div>
      </div>
    </div>
  );
}

export default Navbar;