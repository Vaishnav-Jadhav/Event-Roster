import React from "react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-10 px-4 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm text-gray-600">
        
        {/* Start Planning */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Start Planning</h3>
          <ul className="space-y-2">
            <li className="hover:text-[#7b2cbf] cursor-pointer">Search By Vendor</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Search By City</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Download Our App</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Top Rated Vendors</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Destination Wedding</li>
          </ul>
        </div>

        {/* Wedding Ideas */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Wedding Ideas</h3>
          <ul className="space-y-2">
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Blog</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Inspiration Gallery</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Real Wedding</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Submit Wedding</li>
          </ul>
        </div>

        {/* Photo Gallery */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Photo Gallery</h3>
          <ul className="space-y-2">
            <li className="hover:text-[#7b2cbf] cursor-pointer">Bridal Wear</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Jewellery</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Bridal Makeup & Hair</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Décor</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Photography</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Groom Wear</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Invitations & Favors</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Accessories</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Mehendi Designs</li>
          </ul>
        </div>

        {/* Home */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Home</h3>
          <ul className="space-y-2">
            <li className="hover:text-[#7b2cbf] cursor-pointer">About WedMeGood</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Careers</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Contact Us</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Site Map</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Privacy Policy</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Cancellation Policy</li>
          </ul>
        </div>

        {/* Wedding Invitation Maker */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Wedding Invitation Maker</h3>
          <ul className="space-y-2">
            <li className="hover:text-[#7b2cbf] cursor-pointer">Wedding Card Designs</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Save the Date Templates</li>
            <li className="hover:text-[#7b2cbf] cursor-pointer">Invitation Video Templates</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

