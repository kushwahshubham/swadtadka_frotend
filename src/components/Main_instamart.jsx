import React from "react";
import Sidebar from "./Sidebar";   // ✅ correct import
import { ArrowLeft, Search } from "lucide-react";

// import images
import img401 from "../assets/insta_mart/instamart_image_101.png";
import img402 from "../assets/insta_mart/instamart_image_102.png";
import img403 from "../assets/insta_mart/instamart_image_103.png";
import img404 from "../assets/insta_mart/instamart_image_104.png";
import img405 from "../assets/insta_mart/instamart_image_105.png";
import img406 from "../assets/insta_mart/instamart_image_106.png";
import img407 from "../assets/insta_mart/instamart_image_107.png";
import img408 from "../assets/insta_mart/instamart_image_108.png";
import img409 from "../assets/insta_mart/instamart_image_109.png";
import img410 from "../assets/insta_mart/instamart_image_110.png";
import img411 from "../assets/insta_mart/instamart_image_111.png";
import img412 from "../assets/insta_mart/instamart_image_112.png";
import FilterBar from "./FilterBar";

function Main_instamart() {

    const insta_sidebar = [
        { id: 1, image: img401, title: "Fresh Vegetables" },
        { id: 2, image: img402, title: "Leafy and Seasonings" },
        { id: 3, image: img403, title: "Exotic Vegetables" },
        { id: 4, image: img404, title: "Festive Essentials" },
        { id: 5, image: img405, title: "Flowers & Plants" },
        { id: 6, image: img406, title: "New Arrivals" },
        { id: 7, image: img407, title: "Mangoes & Melons" },
        { id: 8, image: img408, title: "Fresh Cuts and Salads" },
        { id: 9, image: img409, title: "Certified Organics" },
        { id: 10, image: img410, title: "Fresh Fruits" },
        { id: 11, image: img411, title: "Exotic Fruits" },
        { id: 12, image: img412, title: "More Items" },
    ];

    return (


        <div className=" w-screen bg-amber-200 flex items-center justify-center">

            <div className=" bg-sky-600  w-280 ">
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
                <div className="w-full bg-red-500 ">
                    <Sidebar className="w-80" data={insta_sidebar} />
                    <div>
                         <FilterBar/>            

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Main_instamart;