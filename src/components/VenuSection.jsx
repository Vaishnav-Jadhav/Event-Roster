import React from "react";
import { FaChevronRight } from "react-icons/fa";

export function VenuSection() 
{
  const venueItems = [
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/option_image/62/4-star-above-hotels.png",
      title: "4 Star & Above Wedding Hotels",
      cities: "Mumbai | Bangalore | Pune | More",
    },
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/option_image/63/banquet-halls.png",
      title: "Banquet Halls",
      cities: "Mumbai | Bangalore | Pune | More",
    },
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/option_image/64/lawn-farm-house.jpg",
      title: "Marriage Garden / Lawns",
      cities: "Mumbai | Bangalore | Pune | More",
    },
  ];

  const popularSearches = [
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/banner_image/1/bridal-wear.jpg",
      title: "Bridal Wear",
    },
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/banner_image/2/mua.jpg",
      title: "Bridal Makeup Artists",
    },
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/banner_image/3/photography.jpg",
      title: "Photographers",
    },
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/banner_image/4/cards.jpg",
      title: "Invitations",
    },
    {
      img: "https://image.wedmegood.com/resized/300X/uploads/banner_image/5/caterers.jpg",
      title: "Catering Services",
    },
  ];

  return (
    <div className="w-full py-10 px-4 md:px-10 lg:px-20">
      <h2 className="text-2xl font-semibold mb-6">Popular Venue Searches</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {venueItems.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="w-40 h-28 rounded-lg overflow-hidden shadow-md group cursor-pointer">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-[#571089] text-sm cursor-pointer hover:underline">
                {item.cities}
              </p>
            </div>
          </div>
        ))}
      </div>
      <h2 className="text-2xl font-semibold mt-14 mb-6">Popular Searches</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 relative">
        {popularSearches.map((item, index) => (
          <div key={index} className="flex flex-col items-start">
            <div className="w-full h-80 rounded-lg overflow-hidden shadow-md group cursor-pointer">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <p className="mt-2 font-medium text-center w-full">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}