import { SlidersHorizontal, ChevronDown } from "lucide-react";

function FilterBar() {
  return (
    <div className="w-[25%] mx-auto py-3">
      <div className="flex gap-3 overflow-x-auto no-scrollbar">
        
        {/* Filters button */}
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-full whitespace-nowrap hover:bg-gray-200">
          <span className="text-sm font-medium text-gray-700">Filters</span>
          <SlidersHorizontal className="w-4 h-4 text-gray-600" />
        </button>

        {/* Static chips */}
        <div className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-full text-sm font-medium text-gray-700 whitespace-nowrap">
          Vegetables
        </div>

        <div className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-full text-sm font-medium text-gray-700 whitespace-nowrap">
          Exotic Vegetables
        </div>

        <div className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-full text-sm font-medium text-gray-700 whitespace-nowrap">
          Leafy and Seasonings
        </div>

        {/* Dropdown chips */}
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-full whitespace-nowrap hover:bg-gray-200">
          <span className="text-sm font-medium text-gray-700">Type</span>
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </button>

        <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded-full whitespace-nowrap hover:bg-gray-200">
          <span className="text-sm font-medium text-gray-700">Sort By</span>
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </button>

      </div>
    </div>
  );
}

export default FilterBar;