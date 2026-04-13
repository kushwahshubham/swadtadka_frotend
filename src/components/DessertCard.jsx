import React from "react";

function DessertCard({ item }) {
  return (
    <div className="w-[260px] cursor-pointer mt-2">
      
      {/* Image Section */}
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-[170px] object-cover rounded-xl"
        />

        {/* Offer Overlay */}
        <div className="absolute bottom-2 left-2 bg-black/60 text-white text-sm px-2 py-1 rounded-md font-semibold">
          {item.offer}
        </div>
      </div>

      {/* Info */}
      <div className="mt-2">
        <h3 className="text-lg font-semibold">{item.name}</h3>

        <div className="flex items-center gap-2 text-sm mt-1">
          <span className="text-green-600 font-semibold">
            ⭐ {item.rating}
          </span>
          <span>{item.time}</span>
        </div>

        <p className="text-gray-500 text-sm truncate">
          {item.cuisine}
        </p>

        <p className="text-gray-500 text-sm">
          {item.location}
        </p>
      </div>
    </div>
  );
}

export default DessertCard;