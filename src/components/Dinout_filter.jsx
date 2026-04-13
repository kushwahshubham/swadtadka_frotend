import React from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";

function DineoutFilter() {
  return (
    <div className="w-full flex justify-center mt-6">
      
      <div className="w-[90%] flex gap-3 flex-wrap">
        
        {/* Filter Button */}
        <button className="flex items-center gap-2 px-4 py-2 border rounded-full bg-white shadow-sm hover:bg-gray-100">
          <span>Filter</span>
          <SlidersHorizontal size={16} />
        </button>

        {/* Sort By */}
        <button className="flex items-center gap-2 px-4 py-2 border rounded-full bg-white shadow-sm hover:bg-gray-100">
          <span>Sort By</span>
          <ChevronDown size={16} />
        </button>

        {/* Static Filters */}
        {[
          "Book a table",
          "Within 5km",
          "Rating 4+",
          "Pure Veg",
          "Serves Alcohol",
        ].map((item, index) => (
          <button
            key={index}
            className="px-4 py-2 border rounded-full bg-white shadow-sm hover:bg-gray-100"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DineoutFilter;