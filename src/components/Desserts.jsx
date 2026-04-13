// import React from 'react'
// import RestaurantsNavbar from "../components/Navbar/RestaurantsNavbar";
// import FilterBar from "../components/FilterBar";
// function Desserts() {
//   return (
//     <>
//       <RestaurantsNavbar />

//        <div className='px-16 py-16'>
//         <h1 className='font-bold text-4xl'>North Indian</h1>
//         <p className='text-2xl'>Indulge with the best of North Indian cuisines.</p>
//          <FilterBar />
//          <p className='mt-2 font-bold text-2xl'>353 Restaurants to explore</p>
//       </div>



//     </>
//   )
// }

// export default Desserts

import React from "react";
import RestaurantsNavbar from "../components/Navbar/RestaurantsNavbar";
import FilterBar from "../components/FilterBar";
import DessertCard from "../components/DessertCard";

function Desserts() {

  // const restaurants = [
  //   {
  //     id: 1,
  //     name: "Dum Safar Biryani",
  //     image: "https://source.unsplash.com/400x300/?biryani",
  //     rating: 4.4,
  //     time: "35-40 mins",
  //     cuisine: "Biryani, Hyderabadi, Kebabs",
  //     location: "TI Mall",
  //     offer: "60% OFF UPTO ₹120",
  //   },
  //   {
  //     id: 2,
  //     name: "Vijay Chaat House",
  //     image: "https://source.unsplash.com/400x300/?chaat",
  //     rating: 4.6,
  //     time: "20-25 mins",
  //     cuisine: "Snacks, Sweets, Street Food",
  //     location: "Rajwada",
  //     offer: "₹50 OFF ABOVE ₹199",
  //   },
  //   {
  //     id: 3,
  //     name: "Haldiram's Restaurant",
  //     image: "https://source.unsplash.com/400x300/?puri",
  //     rating: 4.4,
  //     time: "40-45 mins",
  //     cuisine: "North Indian, Chaat, Chinese",
  //     location: "Vijay Nagar",
  //     offer: "₹150 OFF ABOVE ₹399",
  //   },
  //   {
  //     id: 4,
  //     name: "Barbeque Nation",
  //     image: "https://source.unsplash.com/400x300/?barbecue",
  //     rating: 4.2,
  //     time: "40-45 mins",
  //     cuisine: "North Indian, Barbecue, Kebabs",
  //     location: "City Center",
  //     offer: "60% OFF UPTO ₹120",
  //   },
  // ];


//   const restaurants = [
//   {
//     id: 1,
//     name: "Dum Safar Biryani",
//     image: "https://source.unsplash.com/400x300/?biryani",
//     rating: 4.4,
//     time: "35-40 mins",
//     cuisine: "Biryani, Hyderabadi, Kebabs",
//     location: "TI Mall",
//     offer: "60% OFF UPTO ₹120",
//   },
//   {
//     id: 2,
//     name: "Vijay Chaat House",
//     image: "https://source.unsplash.com/400x300/?chaat",
//     rating: 4.6,
//     time: "20-25 mins",
//     cuisine: "Snacks, Sweets, Street Food",
//     location: "Rajwada",
//     offer: "₹50 OFF ABOVE ₹199",
//   },
//   {
//     id: 3,
//     name: "Haldiram's Restaurant",
//     image: "https://source.unsplash.com/400x300/?puri",
//     rating: 4.4,
//     time: "40-45 mins",
//     cuisine: "North Indian, Chaat, Chinese",
//     location: "Vijay Nagar",
//     offer: "₹150 OFF ABOVE ₹399",
//   },
//   {
//     id: 4,
//     name: "Barbeque Nation",
//     image: "https://source.unsplash.com/400x300/?barbecue",
//     rating: 4.2,
//     time: "40-45 mins",
//     cuisine: "North Indian, Barbecue, Kebabs",
//     location: "City Center",
//     offer: "60% OFF UPTO ₹120",
//   },

//   // 🔽 Added 5 more objects

//   {
//     id: 5,
//     name: "UBQ - Meals, Thalis & Bowls",
//     image: "https://source.unsplash.com/400x300/?indian-thali",
//     rating: 4.2,
//     time: "40-50 mins",
//     cuisine: "North Indian, Kebabs, Barbecue",
//     location: "Mahatma Gandhi Road",
//     offer: "60% OFF UPTO ₹120",
//   },
//   {
//     id: 6,
//     name: "Om Namkeen",
//     image: "https://source.unsplash.com/400x300/?cookies",
//     rating: 4.7,
//     time: "15-20 mins",
//     cuisine: "Snacks",
//     location: "Lodhipura",
//     offer: "₹50 OFF ABOVE ₹249",
//   },
//   {
//     id: 7,
//     name: "Street Foods By Punjab Grill",
//     image: "https://source.unsplash.com/400x300/?kebab",
//     rating: 3.8,
//     time: "45-55 mins",
//     cuisine: "Kebabs, Biryani, Mughlai, North Indian",
//     location: "South Tukoganj",
//     offer: "ITEMS AT ₹85",
//   },
//   {
//     id: 8,
//     name: "Vijayshree Sandwich",
//     image: "https://source.unsplash.com/400x300/?sandwich",
//     rating: 4.4,
//     time: "30-35 mins",
//     cuisine: "Snacks, Beverages",
//     location: "Jail Road",
//     offer: "₹50 OFF ABOVE ₹249",
//   },
//   {
//     id: 9,
//     name: "Punjab Grill Express",
//     image: "https://source.unsplash.com/400x300/?north-indian-food",
//     rating: 4.3,
//     time: "35-45 mins",
//     cuisine: "North Indian, Mughlai",
//     location: "Treasure Island Mall",
//     offer: "₹100 OFF ABOVE ₹299",
//   },
// ];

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

      {/* Header */}
      <div className="px-10 py-5">
        <h1 className="text-3xl font-bold">North Indian</h1>
        <p className="text-gray-500 mt-1">
          Indulge with the best of North Indian cuisines.
        </p>
        <FilterBar />
        <p className='mt-2 font-bold text-2xl'>353 Restaurants to explore</p>
        {/* Cards Grid */}
        <div className="flex flex-wrap gap-18  py-5">
          {restaurants.map((item) => (
            <DessertCard key={item.id} item={item} />
          ))}
        </div>
      </div>


    </>
  );
}

export default Desserts;