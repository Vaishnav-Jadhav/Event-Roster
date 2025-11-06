import React, { useState } from "react";
import { IoMdArrowDropdown } from "react-icons/io";

export function Main() {
  const [vendorOpen, setVendorOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const vendors = ["Photographer", "Makeup Artist", "Wedding Planner", "Caterer"];
  const cities = ["Mumbai", "Pune", "Delhi", "Bangalore", "Hyderabad"];

  return (
    <section className="w-full h-[85vh] bg-cover bg-center relative flex items-center justify-center" style={{ backgroundImage:"url('https://image.wedmegood.com/resized/1900X/uploads/city_bg_image/1/north.jpg')",}}>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-center text-white px-4 w-full max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Wedding, Your Way</h1>
        <p className="text-lg md:text-xl mb-6">
          Find the best wedding vendors with thousands of trusted reviews
        </p>

        <div className="bg-white w-full rounded-md shadow-md flex flex-col md:flex-row overflow-hidden text-black relative">
          
          <div className="flex-1 p-3 border-b md:border-b-0 md:border-r relative cursor-pointer" onClick={() => {
              setVendorOpen(!vendorOpen);
              setCityOpen(false);
            }}
          >
            <div className="flex items-center justify-between">
              <span>Select vendor type</span>
              <IoMdArrowDropdown className={`text-xl transition-transform ${vendorOpen ? "rotate-180" : ""}`} />
            </div>

            {vendorOpen && (
              <ul className="absolute left-0 top-full bg-white shadow-md w-full text-left z-20">
                {vendors.map((v, i) => (
                  <li key={i} className="p-2 hover:bg-gray-200 cursor-pointer">
                    {v}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex-1 p-3 border-b md:border-b-0 md:border-r relative cursor-pointer"
            onClick={() => {
              setCityOpen(!cityOpen);
              setVendorOpen(false);
            }}
          >
            <div className="flex items-center justify-between">
              <span>Select city</span>
              <IoMdArrowDropdown className={`text-xl transition-transform ${cityOpen ? "rotate-180" : ""}`} />
            </div>

            {cityOpen && (
              <ul className="absolute left-0 top-full bg-white shadow-md w-full text-left z-20">
                {cities.map((c, i) => (
                  <li key={i} className="p-2 hover:bg-gray-200 cursor-pointer">
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button className="bg-[#240046] text-white px-8 py-3 font-semibold w-full cursor-pointer md:w-auto hover:bg-[#571089] transition">
            Get Started
          </button>
        </div>
        <div className="text-sm mt-4">
          <span className="font-semibold">Popular Searches:</span> Wedding Photographers in
          India | Bridal Makeup Artists in India | Wedding Cards in India |
          Wedding Venues in India
        </div>
      </div>
    </section>
  );
}
