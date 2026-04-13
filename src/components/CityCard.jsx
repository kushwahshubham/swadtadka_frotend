import React from "react";

function CityCard({ text }) {
  return (
    <div className="border  border-gray-300 rounded-xl font-medium + hover:border-gray-400
     text-sm outline-none px-2 py-2 text-center hover:shadow-md cursor-pointer">
      {text}
    </div>
  );
}

export default CityCard;