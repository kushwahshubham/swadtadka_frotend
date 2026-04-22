import React from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  MessageSquare,
  BarChart2,
  User,
  Settings,
  HelpCircle,
  Moon,
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-100 flex flex-col justify-between p-4">
      
      {/* TOP SECTION */}
      <div>
        {/* Logo */}
        <h1 className="text-green-600 font-bold text-xl mb-6">
          SMILE FOOD
        </h1>

        {/* MAIN */}
        <p className="text-gray-400 text-xs mb-2">MAIN</p>

        <ul className="space-y-2">
          <li className="flex items-center gap-3 p-2 bg-green-100 text-green-600 rounded-lg border-r-4 border-green-600">
            <LayoutDashboard size={18} />
            Overview
          </li>

          <li className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <ShoppingCart size={18} />
            Orders
          </li>

          <li className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <MessageSquare size={18} />
            Messages
          </li>

          <li className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <BarChart2 size={18} />
            Statistics
          </li>

          <li className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <User size={18} />
            Profile
          </li>
        </ul>

        {/* SUPPORT */}
        <p className="text-gray-400 text-xs mt-6 mb-2">SUPPORT</p>

        <ul className="space-y-2">
          <li className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <Settings size={18} />
            Settings
          </li>

          <li className="flex items-center gap-3 p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <HelpCircle size={18} />
            Help
          </li>

          <li className="flex items-center justify-between p-2 text-gray-600 hover:bg-gray-200 rounded-lg cursor-pointer">
            <div className="flex items-center gap-3">
              <Moon size={18} />
              Dark mode
            </div>
            <input type="checkbox" className="toggle" />
          </li>
        </ul>
      </div>

      {/* BOTTOM CARD */}
      <div className="bg-green-500 text-white p-4 rounded-xl">
        <p className="text-sm font-semibold">
          Earn $50 when you refer!
        </p>
        <p className="text-xs mt-1">
          Refer a friend and get a bonus now
        </p>

        <button className="mt-3 bg-white text-green-600 text-xs px-3 py-1 rounded-lg">
          Show more
        </button>
      </div>
    </div>
  );
};

export default Sidebar;