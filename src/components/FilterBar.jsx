import React from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";

function FilterBar() {
  const filters = [
    { label: "Sort By" },
    { label: "10 Mins Delivery", badge: "NEW" },
    { label: "Veg/Non-Veg" },
    { label: "Ratings" },
    { label: "Delivery Time" },
    { label: "Cost For Two" },
  ];

  return (
    <div className="w-full flex items-center gap-4 overflow-x-auto py-4 ">
      
      {/* Filter Button */}
      <button className="flex items-center gap-2 px-4 py-2 border rounded-full shadow-sm bg-white hover:bg-gray-50">
        <SlidersHorizontal size={16} />
        <span>Filter</span>
      </button>

      {/* Dynamic Filters */}
      {filters.map((item, index) => (
        <button
          key={index}
          className="flex items-center gap-2 px-4 py-2 border rounded-full shadow-sm bg-white hover:bg-gray-50 whitespace-nowrap"
        >
          {item.badge && (
            <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full">
              {item.badge}
            </span>
          )}

          <span>{item.label}</span>

          {/* dropdown icon except for NEW one */}
          {!item.badge && <ChevronDown size={16} />}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;