import React from "react";
import RestaurantsNavbar from "../components/Navbar/RestaurantsNavbar";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BestFood from "../components/BestFood";
import DessertCard from "../components/DessertCard";


import img001 from "../assets/best_food/best_food_img01.png";
import img002 from "../assets/best_food/best_food_img02.png";
import img03 from "../assets/best_food/best_food_img03.png";
import img04 from "../assets/best_food/best_food_img04.png";
import img05 from "../assets/best_food/best_food_img05.png";
import img06 from "../assets/best_food/best_food_img06.png";
import img07 from "../assets/best_food/best_food_img07.png";
import img08 from "../assets/best_food/best_food_img08.png";
import img09 from "../assets/best_food/best_food_img09.png";
import img10 from "../assets/best_food/best_food_img10.png";
import img11 from "../assets/best_food/best_food_img11.png";
import img12 from "../assets/best_food/best_food_img12.png";
import img13 from "../assets/best_food/best_food_img13.png";
import img14 from "../assets/best_food/best_food_img14.png";
import img15 from "../assets/best_food/best_food_img15.png";
import img16 from "../assets/best_food/best_food_img16.png";

// import img1 from '../assets/RestaurantsYorMind/Your_mind_img07.png'
// import img2 from '../assets/RestaurantsYorMind/Your_mind_img04.png'



function RestaurantsPage() {
  const bestFoodItems = [
  { id: 101, name: "North Indian", image: img001 },
  { id: 102, name: "Desserts", image: img002 },
  { id: 103, name: "Pizza", image: img03 },
  { id: 104, name: "Cake", image: img04 },
  { id: 105, name: "South Indian", image: img05 },
  { id: 106, name: "Burger", image: img06 },
  { id: 107, name: "Biryani", image: img07 },
  // { id: 108, name: "Khichdi", image: img08 },
  // { id: 109, name: "Paratha", image: img09 },
  // { id: 110, name: "Shake", image: img10 },
  // { id: 111, name: "Rolls", image: img11 },
  // { id: 112, name: "Noodles", image: img12 },
  // { id: 113, name: "Chole", image: img13 },
  // { id: 114, name: "Bhature", image: img14 },
  // { id: 115, name: "Dosa", image: img15 },
  // { id: 116, name: "Coffee & Pastry", image: img16 },
];

const restaurants = [
  {
    id: 1,
    name: "Dum Safar Biryani",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    rating: 4.4,
    time: "35-40 mins",
    cuisine: "Biryani, Hyderabadi, Kebabs",
    location: "TI Mall",
    offer: "60% OFF UPTO ₹120",
  },
  {
    id: 2,
    name: "Vijay Chaat House",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    rating: 4.6,
    time: "20-25 mins",
    cuisine: "Snacks, Sweets, Street Food",
    location: "Rajwada",
    offer: "₹50 OFF ABOVE ₹199",
  },
  {
    id: 3,
    name: "Haldiram's Restaurant",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f",
    rating: 4.4,
    time: "40-45 mins",
    cuisine: "North Indian, Chaat, Chinese",
    location: "Vijay Nagar",
    offer: "₹150 OFF ABOVE ₹399",
  },
  {
    id: 4,
    name: "Barbeque Nation",
    image: "https://images.unsplash.com/photo-1558030006-450675393462",
    rating: 4.2,
    time: "40-45 mins",
    cuisine: "North Indian, Barbecue, Kebabs",
    location: "City Center",
    offer: "60% OFF UPTO ₹120",
  },
  {
    id: 5,
    name: "UBQ - Meals, Thalis & Bowls",
    image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe",
    rating: 4.2,
    time: "40-50 mins",
    cuisine: "North Indian, Kebabs, Barbecue",
    location: "Mahatma Gandhi Road",
    offer: "60% OFF UPTO ₹120",
  },
  {
    id: 6,
    name: "Om Namkeen",
    image: "https://images.unsplash.com/photo-1589308078056-f0c1d7b7c4f5",
    rating: 4.7,
    time: "15-20 mins",
    cuisine: "Snacks",
    location: "Lodhipura",
    offer: "₹50 OFF ABOVE ₹249",
  },
  {
    id: 7,
    name: "Street Foods By Punjab Grill",
    image: "https://images.unsplash.com/photo-1600628422019-6d2b1b57d0a0",
    rating: 3.8,
    time: "45-55 mins",
    cuisine: "Kebabs, Biryani, Mughlai, North Indian",
    location: "South Tukoganj",
    offer: "ITEMS AT ₹85",
  },
  {
    id: 8,
    name: "Vijayshree Sandwich",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f",
    rating: 4.4,
    time: "30-35 mins",
    cuisine: "Snacks, Beverages",
    location: "Jail Road",
    offer: "₹50 OFF ABOVE ₹249",
  },
  {
    id: 9,
    name: "Punjab Grill Express",
    image: "https://images.unsplash.com/photo-1598514982543-0c9a6c2b7b62",
    rating: 4.3,
    time: "35-45 mins",
    cuisine: "North Indian, Mughlai",
    location: "Treasure Island Mall",
    offer: "₹100 OFF ABOVE ₹299",
  },
];
 return (
    <>
      <RestaurantsNavbar />

      <div className="w-full h-10   flex justify-between px-35 mt-4">
        <h2 className="text-2xl font-bold">
          {" "}
      What's on your mind?
        </h2>

        <div className="w-30  px-4   flex justify-between">
          <button className="px-2 py-2 rounded-full bg-gray-100">
            <ArrowLeft />
          </button>

          <button className="px-2 py-2 rounded-full bg-gray-300">
            <ArrowRight />
          </button>
        </div>
        
      </div>
      <div className="px-22 ">
        <BestFood items={bestFoodItems}  />
      </div>

      <div className="w-full h-10   flex justify-between px-35 mt-4">
        <h2 className="text-2xl font-bold">
          {" "}
      Top restaurant chains in Indore
        </h2>

        <div className="w-30  px-4   flex justify-between">
          <button className="px-2 py-2 rounded-full bg-gray-100">
            <ArrowLeft />
          </button>

          <button className="px-2 py-2 rounded-full bg-gray-300">
            <ArrowRight />
          </button>
        </div>
        
      </div>

         <div className="px-20 flex flex-wrap gap-12  py-5">
          {restaurants.map((item) => (
            <DessertCard key={item.id} item={item} />
          ))}
        </div>
        
    </>
  );
}

export default RestaurantsPage;
