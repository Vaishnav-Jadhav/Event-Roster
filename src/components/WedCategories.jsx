import React from "react";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";


export function WedCategories()
{

    const categories = [
  {
    title: "Venues",
    subtitle: "Banquet Halls, Marriage Garden / Lawn...",
    img: "https://image.wedmegood.com/resized/250X/uploads/m_v_cat_image/1/venues.jpg",
    color: "bg-indigo-100",
  },
  {
    title: "Photographers",
    subtitle: "Photographers",
    img: "https://image.wedmegood.com/resized/250X/uploads/m_v_cat_image/2/photographers.jpg",
    color: "bg-orange-100",
  },
  {
    title: "Makeup",
    subtitle: "Bridal Makeup Artists, Family Makeup",
    img: "https://image.wedmegood.com/resized/250X/uploads/m_v_cat_image/3/makeup.jpg",
    color: "bg-rose-200",
  },
  {
    title: "Planning & Decor",
    subtitle: "Wedding Planners, Decorators",
    img: "https://image.wedmegood.com/resized/250X/uploads/m_v_cat_image/7/planning-decor.jpg",
    color: "bg-orange-200",
  },
  {
    title: "Virtual Planning",
    subtitle: "Virtual planning",
    img: "https://image.wedmegood.com/resized/250X/uploads/m_v_cat_image/15/VirtualPlanningService.jpg",
    color: "bg-orange-100",
  },
  {
    title: "Mehndi",
    subtitle: "Mehendi Artists",
    img: "https://image.wedmegood.com/resized/250X/uploads/m_v_cat_image/6/mehendi-artists.jpg",
    color: "bg-yellow-100",
  },
];


  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
          Wedding Categories
        </h2>
       
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((cat, index) => (
          <div  key={index}  className={`${cat.color} rounded-lg flex justify-between items-center overflow-hidden shadow hover:shadow-lg transition-shadow duration-300`}>
            <div className="p-6 flex flex-col justify-center w-1/2">
              <h3 className="text-lg md:text-xl font-semibold text-gray-800 flex items-center gap-2">
                {cat.title}
                <FaChevronDown className="text-gray-500 text-sm" />
              </h3>
              <p className="text-gray-600 mt-1 text-sm md:text-base">
                {cat.subtitle}
              </p>
            </div>
            <div className="w-1/2">
              <img src={cat.img} alt={cat.title} className="w-full h-full object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

