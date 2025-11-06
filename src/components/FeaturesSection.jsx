import React from "react";
import { FaArrowRight, FaStar } from "react-icons/fa";


export function FeaturesSection() 
{
    
const vendors = [
  {
    img: "https://image.wedmegood.com/resized/450X/uploads/member/1830218/1647855197_DSC_9576.jpg?crop=12,94,2024,1139",
    name: "Weddings N Beyond",
    category: "Wedding Planners, Chandigarh Industrial Area",
    price: "₹ 2,50,000 onwards",
    rating: 5.0,
  },
  {
    img: "https://image.wedmegood.com/resized/450X/uploads/member/3821754/1736674398_image2933.jpg?crop=4,569,1991,1120",
    name: "NADAR CREATIONS",
    category: "Wedding Photographers, Panchkula",
    price: "₹ 60,000 per day",
    rating: 5.0,
  },
  {
    img: "https://image.wedmegood.com/resized/450X/uploads/member/2161923/1761655485_image5300.jpg?crop=0,229,913,513",
    name: "Makeup by Magicbrush",
    category: "Bridal Makeup Artists, South Bangalore",
    price: "₹ 14,000",
    rating: 4.9,
  },
  {
    img: "https://image.wedmegood.com/resized/450X/uploads/project/216072/1663840855_IMG_20201129_WA0059.jpg?crop=14,4,1096,617",
    name: "Jainco Caterers",
    category: "Wedding Catering, Chandigarh",
    price: "₹ 1,000 onwards",
    rating: 5.0,
  },
];

const blogs = [
  {
    img: "https://image.wedmegood.com/resized-nw/500X300/wp-content/uploads/2025/11/california_almonds.jpg",
    title: "Glow from Within: Why California Almonds Are a Must for Brides",
    desc: "Wedding celebrations are filled with joy, laughter, and nostalgia. With dazzling outfits, hyper-planned décor...",
    date: "04 Nov, 2025",
  },
  {
    img: "https://image.wedmegood.com/resized-nw/500X300/wp-content/uploads/2025/11/Collage.jpg",
    title: "A Beachside Wedding With Music, Pets & A Little Magic",
    desc: "This three-day celebration was pure love, laughter, and unforgettable vibes! From colorful mehendi festivities to ...",
    date: "03 Nov, 2025",
  },
  {
    img: "https://image.wedmegood.com/resized-nw/500X300/wp-content/uploads/2025/10/lacee-diamonds.jpg",
    title: "This Bride's Crystal-Encrusted Look With Lace & Pearls",
    desc: "Seriously, stop what you're doing. We just HAVE to talk about this Tarun Tahiliani bride who just redefined bridal ...",
    date: "31 Oct, 2025",
  },
];
  return (
    <section className="py-12 px-4 md:px-10 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-10">

        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
            Featured Vendors
          </h2>
          <div className="flex flex-wrap gap-6 justify-center md:justify-start">
            {vendors.map((vendor, index) => (
              <div  key={index}  className="bg-white rounded-lg shadow-sm hover:shadow-lg overflow-hidden w-72 transition-transform transform hover:scale-105">
                <div className="relative overflow-hidden">
                  <img  src={vendor.img}  alt={vendor.name}  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"/>
                  <span className="absolute top-2 right-2 bg-green-500 text-white text-sm font-semibold px-2 py-1 rounded flex items-center gap-1">
                    <FaStar /> {vendor.rating}
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="text-gray-900 font-medium">{vendor.name}</h3>
                  <p className="text-sm text-gray-500">{vendor.category}</p>
                  <p className="text-[#3c096c] font-semibold mt-1">
                    {vendor.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
            Latest Blogs
          </h2>
          <div className="flex flex-wrap gap-6 justify-center md:justify-center">
            {blogs.map((blog, index) => (
              <div  key={index}  className="bg-white rounded-lg shadow-sm hover:shadow-lg overflow-hidden w-80 transition-transform transform hover:scale-105">
                <div className="overflow-hidden">
                  <img  src={blog.img}  alt={blog.title}  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"/>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 text-base mb-1">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    {blog.desc.slice(0, 100)}...
                  </p>
                  <p className="text-gray-400 text-xs">{blog.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

