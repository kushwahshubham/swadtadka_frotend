import { ArrowLeft, Search } from "lucide-react";

export default function FreshVegetablesHeader() {
  return (
    <div className="w-full bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <button className="p-1 rounded hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-base font-medium text-gray-800">
          Fresh Vegetables
        </h1>
      </div>

      {/* Right section */}
      <button className="p-1 rounded hover:bg-gray-100">
        <Search className="w-5 h-5 text-gray-600" />
      </button>
    </div>
  );
}