import React from "react";
import { NavLink } from "react-router-dom";

function BestFood({ items }) {
  return (
    <div className="w-full py-10">
      <div className="w-full mt-5 grid grid-cols-8 gap-6">
        {items.map((item) => (
          <NavLink key={item.id} to={`/collection/${item.id}`}>
            <div className="h-50 w-35 flex flex-col items-center">
              <img src={item.image} alt={item.name} />
              <h2 className="font-semibold text-gray-800">
                {item.name}
              </h2>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default BestFood;