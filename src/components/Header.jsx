import React from "react";

import { FiSearch } from "react-icons/fi";
import { BiEdit } from "react-icons/bi";
import { MdFileDownload } from "react-icons/md";

export function Header() {
  return (
    <header className="w-full bg-[#571089] text-white font-sans shadow-md">
      <div className="w-full bg-[#47126b] py-2 text-sm">
        <div className="max-w-8xl mx-auto flex items-center justify-between px-4">
          <div className="flex justify-between space-x-3 text-sm">
              <span className="hidden md:block py-2">India's Favourite Wedding Planning Platform</span>
              <select className="bg-white text-black rounded px-3 py-1 text-sm">
                <option>All Cities</option>
                <option value="">Pune</option>
                <option value="">Mumbai</option>
                <option value="">Delhi</option>
                <option value="">Nagpur</option>
              </select>
          </div>
          <div className="flex justify-between space-x-3">
             <button className="hidden md:flex items-center gap-1 hover:text-gray-200 text-lg">
              <BiEdit className="text-lg" />
              <span>Write A Review</span>
            </button>

            <button className="hidden md:flex items-center gap-1 hover:text-gray-200">
              <MdFileDownload className="text-xl" />
              <span className="text-lg">Download App</span>
            </button>
          </div>
        </div>
      </div>

      <div className="w-full py-3">
        <div className="max-w-8xl mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-2xl font-bold">
              <img src="img/BrandLogoNew.png" alt="logo" title="logo" className="w-12 h-12"/>
              <span>Event Roster</span>
            </div>

            <nav className="hidden lg:flex gap-8 font-medium text-lg">
              <a href="#" className="hover:text-gray-200">Venues</a>
              <a href="#" className="hover:text-gray-200">Vendors</a>
              <a href="#" className="hover:text-gray-200">Photos</a>
              <a href="#" className="hover:text-gray-200">Real Weddings</a>
              <a href="#" className="hover:text-gray-200">Blog</a>
              <a href="#" className="hover:text-gray-200">E-Invites</a>
              <a href="#" className="hover:text-gray-200">Genie</a>
            </nav>
          </div>

          <div className="flex items-center gap-5 text-sm font-medium">
            <button className="p-2 rounded-full bg-[#240046] hover:bg-[#3c096c] transition">
              <FiSearch className="w-5 h-5" />
            </button>
            <button className="bg-white text-[#240046] px-5 py-1 rounded-full font-semibold hover:bg-gray-100">
              Log In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
