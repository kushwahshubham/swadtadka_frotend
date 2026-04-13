import React from "react";
import Navbar from "../components/Navbar";
import { Search, MapPin, ChevronDown } from "lucide-react";
import img01 from "../assets/img-01.png";
import img02 from "../assets/img-02.png";
import CardTop from "../components/CardTop";
import RestaurantCard from "../components/RestaurantCard";

import img1 from "../assets/card_top/noodels3.png";
import img2 from "../assets/card_top/instamart.png";
import img3 from "../assets/card_top/dinout.png";
import BestFood from "../components/BestFood";
import { ArrowLeft, ArrowRight } from "lucide-react";

/// best food images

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






// insta mart image

import img101 from "../assets/Shop_insta/img1.png";
import img102 from "../assets/Shop_insta/img2.png";
import img103 from "../assets/Shop_insta/img3.png";
import img4 from "../assets/Shop_insta/img4.png";
import img5 from "../assets/Shop_insta/img5.png";
import img6 from "../assets/Shop_insta/img6.png";
import img7 from "../assets/Shop_insta/img7.png";
import img8 from "../assets/Shop_insta/img8.png";

import InstCard from "../components/InstCard";
import CityCard from "../components/CityCard";

//restro images

import img21 from "../assets/rest_dineout/img11.jpg";
import img22 from "../assets/rest_dineout/img12.jpg";
import img23 from "../assets/rest_dineout/img13.jpg";

import img31 from "../assets/img31.png";
import imgf from "../assets/footer/img11.svg";

//footer image

import imgf1 from "../assets/footer/img412.svg";
import imgf2 from "../assets/footer/img413.svg";
import imgf3 from "../assets/footer/img414.svg";
import imgf4 from "../assets/footer/img415.svg";
import imgf5 from "../assets/footer/img416.svg";
import imgplay from "../assets/footer/img417.png";
import imgapp from "../assets/footer/img418.png";

function Home() {
  const offers = [
    {
      title: "FOOD DELIVERY",
      subtitle: "FROM RESTAURANTS",
      discount: "UPTO 60% OFF",
      image: img1,
    },
    {
      title: "INSTAMART",
      subtitle: "INSTANT GROCERY",
      discount: "UPTO 60% OFF",
      image: img2,
    },
    {
      title: "DINEOUT",
      subtitle: "EAT OUT & SAVE MORE",
      discount: "UPTO 50% OFF",
      image: img3,
    },
  ];


  const bestFoodItems = [
    { id: 101, name: "North Indian", image: img001 },
    { id: 102, name: "Desserts", image: img002 },
    { id: 103, name: "Pizza", image: img03 },
    { id: 104, name: "Cake", image: img04 },
    { id: 105, name: "South Indian", image: img05 },
    { id: 106, name: "Burger", image: img06 },
    { id: 107, name: "Biryani", image: img07 },
    { id: 108, name: "Khichdi", image: img08 },
    { id: 109, name: "Paratha", image: img09 },
    { id: 110, name: "Shake", image: img10 },
    { id: 111, name: "Rolls", image: img11 },
    { id: 112, name: "Noodles", image: img12 },
    { id: 113, name: "Chole", image: img13 },
    { id: 114, name: "Bhature", image: img14 },
    { id: 115, name: "Dosa", image: img15 },
    { id: 116, name: "Coffee & Pastry", image: img16 },
  ];


  const restaurants = [
    {
      id: 1,
      name: "House of Candy",
      image: img21,
      rating: "3.8",
      category: "Desserts",
      location: "Chhoti Gwaltoli, Indore",
      price: "₹500 for two",
      offer: "Flat 35% off on pre-booking",
      bankOffer: "Up to 10% off with bank offers",
    },
    {
      id: 2,
      name: "DEUCE",
      image: img22,
      rating: "4.8",
      category: "Multi Cuisine • World Cuisine",
      location: "Nipania, Indore",
      price: "₹1200 for two",
      offer: "Flat 10% off on pre-booking",
      bankOffer: "Up to 10% off with bank offers",
    },
    {
      id: 3,
      name: "Haldiram's",
      image: img23,
      rating: "4.9",
      category: "North Indian • Mithai",
      location: "Bypass South, Indore",
      price: "₹800 for two",
      offer: "Special Offer",
      bankOffer: "Up to 10% off with bank offers",
    },
  ];

  const instamartItems = [
  { id: 1, name: "Vegetables", image: img101 },
  { id: 2, name: "Fruits", image: img102 },
  { id: 3, name: "Dairy", image: img103 },
  { id: 4, name: "Snacks", image: img4 },
  { id: 5, name: "Beverages", image: img5 },
  { id: 6, name: "Bakery", image: img6 },
  { id: 7, name: "Frozen Food", image: img7 },
  { id: 8, name: "Household", image: img8 },
];

  // // swiggy instamart data.........................
  // const insta_sidebar = [
  //   { id: 1, image: img401, title: "Fresh Vegetables" },
  //   { id: 2, image: img402, title: "Leafy and Seasonings" },
  //   { id: 3, image: img403, title: "Exotic Vegetables" },
  //   { id: 4, image: img404, title: "Festive Essentials" },
  //   { id: 5, image: img405, title: "Flowers & Plants" },
  //   { id: 6, image: img406, title: "New Arrivals" },
  //   { id: 7, image: img407, title: "Mangoes & Melons" },
  //   { id: 8, image: img408, title: "Fresh Cuts and Salads" },
  //   { id: 9, image: img409, title: "Certified Organics" },
  //   { id: 10, image: img410, title: "Fresh Fruits" },
  //   { id: 11, image: img411, title: "Exotic Fruits" },
  //   { id: 12, image: img412, title: "More Items" },
  // ];





  //city object

  const cities = [
    { name: "Bangalore" },
    { name: "Gurgaon" },
    { name: "Hyderabad" },
    { name: "Delhi" },
    { name: "Mumbai" },
    { name: "Pune" },
    { name: "Kolkata" },
    { name: "Chennai" },
    { name: "Ahmedabad" },
    { name: "Chandigarh" },
    { name: "Jaipur" },
  ];

  return (
    <>
      <div className="w-full bg-[#FF5200]">
        <Navbar />

        {/* Hero Section */}
        <div className="w-full flex flex-col items-center justify-center gap-5 py-20 relative">
          {/* Decorative Images */}
          <img src={img01} alt="" className=" w-[18%] absolute left-1 top-15" />
          <img
            src={img02}
            alt=""
            className=" w-[18%] absolute right-1 top-15"
          />

          {/* Hero Text */}
          <div className="w-[58%] text-center">
            <p className="text-5xl text-white font-bold">
              Order food & groceries. Discover best restaurants. Swiggy it!
            </p>
          </div>

          {/* Inputs */}
          <div className="w-[65%] flex items-center justify-center gap-8">
            {/* Enter location input */}
            <div className="w-[35%] bg-white rounded-xl flex items-center gap-0 px-3 py-4">
              <MapPin className="w-6 h-6 stroke-none fill-[#FF5200]" />
              <input
                type="text"
                placeholder="Enter Your delivery location"
                className="flex-1 border-none bg-transparent text-sm md:text-base"
              />
              <ChevronDown />
            </div>

            {/* Search input */}
            <div className="w-[48%] bg-white rounded-xl flex items-center gap-0 px-3 py-4">
              <input
                type="text"
                placeholder="Search for restaurant,item or more"
                className="flex-1 border-none bg-transparent text-sm md:text-base"
              />
              <Search className="text-gray-500" />
            </div>
          </div>
        </div>

        {/* Cards Section */}
        <div className="w-full bg-[#FF5200] flex items-center justify-center py-10">
          <div className="w-[75%] flex justify-evenly gap-6 flex-wrap">
            {offers.map((item, index) => (
              <CardTop
                key={index}
                title={item.title}
                subtitle={item.subtitle}
                discount={item.discount}
                image={item.image}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Best Food Section */}

      <div className="w-full h-10 mt-30  flex justify-between ">
        <h2 className="text-2xl font-bold"> Order our best food options</h2>

        <div className="w-30  px-4 flex justify-between">
          <button className="px-2 py-2 rounded-full bg-gray-400">
            <ArrowLeft />
          </button>

          <button className="px-2 py-2 rounded-full bg-gray-400">
            <ArrowRight />
          </button>
        </div>
      </div>
      <BestFood items={bestFoodItems} />

      <div className="w-full h-10   flex justify-between ">
        <h2 className="text-2xl font-bold"> Shop groceries on Instamart</h2>

        <div className="w-30  px-4 flex justify-between">
          <button className="px-2 py-2 rounded-full bg-gray-400">
            <ArrowLeft />
          </button>

          <button className="px-2 py-2 rounded-full bg-gray-400">
            <ArrowRight />
          </button>
        </div>
      </div>

      <InstCard items={instamartItems} />

      <div className="w-full h-10   flex justify-between px-35">
        <h2 className="text-2xl font-bold">
          {" "}
          Discover best restaurants on Dineout
        </h2>

        <div className="w-30  px-4 flex justify-between">
          <button className="px-2 py-2 rounded-full bg-gray-400">
            <ArrowLeft />
          </button>

          <button className="px-2 py-2 rounded-full bg-gray-400">
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="w-full h-92  px-35">
        <div className="flex gap-6 flex-wrap p-6">
          {restaurants.map((item) => (
            <RestaurantCard key={item.id} data={item} />
          ))}
        </div>
      </div>

      <div className="w-full h-72 ">
        <img src={img31} alt="" className="w-full" />
      </div>

      <div className="w-full h-10   flex justify-between px-35">
        <h2 className="text-2xl font-bold"> Cities with food delivery</h2>
      </div>

      <div className="grid grid-cols-4 gap-4 px-35">
        {cities.map((city, index) => (
          <CityCard key={index} text={`Order food online in ${city.name}`} />
        ))}
        <div className="border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-orange-500 flex items-center justify-center gap-1 cursor-pointer">
          Show More
          <ChevronDown size={16} />
        </div>
      </div>

      <h2 className="text-2xl font-bold px-32 mt-16 mb-6">
        Cities with grocery delivery
      </h2>

      <div className="grid grid-cols-4 gap-4 px-32">
        {cities.map((city, index) => (
          <CityCard key={index} text={`Order grocery online in ${city.name}`} />
        ))}
        <div className="border border-gray-200 rounded-xl px-2 py-5 text-sm font-medium text-orange-500 flex items-center justify-center gap-1 cursor-pointer">
          Show More
          <ChevronDown size={16} />
        </div>
      </div>

      <div className="w-full h-140 bg-gray-100 mt-15 flex flex-col justify-center items-center px-40">
        <div className="w-250 h-105   flex gap-2">
          <div className="h-90 w-45 ">
            <img src={imgf} />
            <h1>© 2025 Swiggy Limited</h1>
          </div>

          <div className="h-90 w-45  ml-30">
            <ul className="flex flex-col justify-between h-full">
              <li className="font-bold">Company</li>
              <li>About Us</li>
              <li>Swiggy Corporate</li>
              <li>Careers</li>
              <li>Team</li>
              <li>Swiggy One</li>
              <li>Swiggy Instamart</li>
              <li>Swiggy Dineout Minis Pyng</li>
              <li> Minis </li>
              <li> Pyng</li>
            </ul>
          </div>

          <div className="h-90 flex flex-col">
            <ul className="flex flex-col  h-50">
              <li className="font-bold">Contact us</li>
              <li>Help & Support</li>
              <li>Partner with us</li>
              <li>Ride with us</li>
            </ul>

            <ul className="flex flex-col  h-50">
              <li className="font-bold">Legal</li>
              <li>Terms & Conditions</li>
              <li>Cookie Policy</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div className="h-90 flex flex-col">
            <ul className="flex flex-col justify-between h-full">
              <li className="font-bold">Available in:</li>
              <li>Bangalore </li>
              <li>Gurgaon</li>
              <li>Hyderabad</li>
              <li>Delhi</li>
              <li>Mumbai</li>
              <li>Pune </li>
            </ul>

            <div className="h-5 flex justify-evenly items-center px-4 py-4 w-30 mt-8 rounded-2xl bg-amber-100">
              <h1>685 cites</h1>
              <ChevronDown />
            </div>
          </div>
          <div className="h-90 flex flex-col">
            <ul className="flex flex-col  h-50">
              <li className="font-bold">Life at Swiggy </li>
              <li>Explore with Swiggy</li>
              <li>Swiggy News</li>
              <li>Snackables </li>
            </ul>
            <ul className="flex flex-col  h-50">
              <li className="font-bold">Social Links</li>
              <li>
                <div className="flex justify-between">
                  <img src={imgf1} />
                  <img src={imgf2} />
                  <img src={imgf3} />
                  <img src={imgf4} />
                  <img src={imgf5} />
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-300 h-25 border-t-1 flex justify-evenly px-8 py-4 items-center">
          <h1>For better experience, download the Swiggy app now</h1>
          <img src={imgplay} />
          <img src={imgapp} />
        </div>
      </div>
    </>
  );
}

export default Home;
