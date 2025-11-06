import React from "react";
import { FaArrowRight } from "react-icons/fa";



export function GallarySection()
{
    const galleryItems = [
      {
        title: "Bridal Lehenga",
        img: "https://image.wedmegood.com/resized/300X/uploads/im_cat_image/36/bridal-lehenga.jpg", 
      },
      {
        title: "Outfits",
        img: "https://image.wedmegood.com/resized/300X/uploads/im_cat_image/4/outfits.jpg",
      },
      {
        title: "Blouse Designs",
        img: "https://image.wedmegood.com/resized/300X/uploads/im_cat_image/37/blouse-designs.jpg",
      },
      {
        title: "Wedding Sarees",
        img: "https://image.wedmegood.com/resized/300X/uploads/im_cat_image/38/sarees.jpg",
      },
      {
        title: "Mehndi Designs",
        img: "https://image.wedmegood.com/resized/300X/uploads/im_cat_image/33/mehndi.jpg",
      },
    ];
    
  return (
    <section className="py-12 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          Gallery to Look for
        </h2>

        <div className="flex flex-wrap justify-center gap-2">
          {galleryItems.map((item, index) => (
            <div  key={index} className="bg-white rounded-lg shadow-md overflow-hidden w-64 sm:w-60 md:w-60">
              <div className="overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110 cursor-pointer" />
              </div>
              <div className="text-center py-3">
                <h3 className="text-gray-800 font-medium text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
