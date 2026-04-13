import React from "react";
import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import RestaurantsPage from "../pages/RestaurantsPage";

function CardTop({ title, subtitle, discount, image }) {
  return (
    <div className="w-[30%] bg-white rounded-4xl flex flex-col justify-between p-4 shadow-lg hover:shadow-xl transition-shadow duration-300">
      {/* Text Section */}
      <NavLink to="/restaurants">
        {" "}
        <div>
          <h1 className="text-3xl text-[#444348] font-bold">{title}</h1>
          <h2 className="font-bold text-gray-500 mt-1">{subtitle}</h2>
          <p className="text-[#FF5200] font-bold mt-3">{discount}</p>
        </div>
        {/* Image + Arrow Section */}
        <div className="flex items-end justify-between mt-4">
          <div className="w-1/6 h-12 rounded-full bg-[#FF5200] flex justify-center items-center">
            <ArrowRight className="text-white font-bold" />
          </div>

          <img
            src={image}
            alt={title}
            className="w-[55%] h-auto object-contain"
          />
        </div>
      </NavLink>
    </div>
  );
}

export default CardTop;
