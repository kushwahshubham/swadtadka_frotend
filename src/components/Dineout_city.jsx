import React from "react";
import dineoutImg from "../assets/../assetscity_image6012.png"; // 👈 use your image path

function DineoutBanner() {
  return (
    <div className="w-full flex justify-center mt-6">
      
      {/* Container */}
      <div className="w-[90%] h-[300px] rounded-3xl overflow-hidden relative">
        
        {/* Background Image */}
        <img
          src={dineoutImg}
          alt="dineout"
          className="w-full h-full object-cover"
        />

        {/* Overlay (optional dark effect) */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
          
          {/* Top Left Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border border-white rounded-lg flex items-center justify-center">
              <span className="font-bold">S</span>
            </div>
            <span className="font-semibold text-lg">Dineout</span>
          </div>

          {/* Bottom Text */}
          <h1 className="text-3xl md:text-4xl font-bold w-[40%] leading-snug">
            Dining out restaurants in Bangalore
          </h1>
        </div>
      </div>
    </div>
  );
}

export default DineoutBanner;