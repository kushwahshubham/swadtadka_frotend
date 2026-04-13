import React from "react";

function Sidebar({ data }) {
  return (
    <div className="w-50 h-screen bg-white overflow-y-auto p-4">
      
      {data.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center justify-center mb-6 cursor-pointer hover:scale-105 transition"
        >
          <div className="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center shadow-sm">
            <img
              src={item.image}
              alt={item.title}
              className="w-8 h-8 object-contain"
            />
          </div>

          <p className="text-sm text-center mt-2 font-medium text-gray-700">
            {item.title}
          </p>
        </div>
      ))}

    </div>
  );
}

export default Sidebar;