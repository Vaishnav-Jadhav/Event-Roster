import React from "react";
import { FaArrowRight } from "react-icons/fa";



export function InHouseServices()
{
    const services = [
  {
    title: "Wedsta",
    desc: "At Home, Family Makeup Services",
    img: "https://image.wedmegood.com/resized-nw/570X/uploads/wmg_services/wedsta_dweb.jpg",
  },
  {
    title: "Genie Services",
    desc: "Plan your dream wedding in your budget",
    img: "https://image.wedmegood.com/resized-nw/570X/uploads/wmg_services/genie_dweb.jpg",
  },
  {
    title: "Decor Services",
    desc: "Beautifully designed setups for your events",
    img: "https://image.wedmegood.com/resized-nw/570X/uploads/wmg_services/venue_dweb.jpg",
  },
];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">
        Our Inhouse Services
      </h2>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {services.slice(0, 3).map((service, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden" >
            <div className="overflow-hidden">
              <img src={service.img} alt={service.title} className="w-full h-64 md:h-72 object-cover transform transition-transform duration-500 hover:scale-110" />
            </div>
            <div className="text-center p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-5 text-sm md:text-base">
                {service.desc}
              </p>
              <button className="border border-[#3c096c] text-[#5a189a] font-medium px-5 py-3  transition-all duration-300 hover:bg-[#5a189a] hover:text-white flex items-center justify-center gap-2 mx-auto cursor-pointer">
                Know More <FaArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

