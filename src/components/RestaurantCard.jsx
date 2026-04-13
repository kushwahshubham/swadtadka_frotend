import React from "react";
import { Star } from "lucide-react";

function RestaurantCard({ data }) {
  return (
    <div className="w-[300px] rounded-xl shadow-md bg-white overflow-hidden">

      {/* Image */}
      <div className="relative">
        <img
          src={data.image}
          alt={data.name}
          className="h-[180px] w-full object-cover"
        />

        <div className="absolute bottom-2 left-2 text-white text-xl font-bold">
          {data.name}
        </div>

        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
          <Star size={14} fill="white" /> {data.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">

        <p className="text-gray-500 text-sm">{data.category}</p>

        <div className="flex justify-between text-sm">
          <span>{data.location}</span>
          <span>{data.price}</span>
        </div>

        {/* Offer */}
        <div className="bg-green-500 text-white text-sm px-3 py-2 rounded-md flex justify-between">
          <span>{data.offer}</span>
          <span>+5 more</span>
        </div>

        <div className="bg-green-100 text-green-700 text-sm px-3 py-2 rounded-md">
          {data.bankOffer}
        </div>

      </div>
    </div>
  );
}

export default RestaurantCard;
