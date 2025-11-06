import React from "react";
import { FaArrowRight } from "react-icons/fa";

export function WeddingStories()
{
  const stories = [
     {
       name: "Supriya and Abhinay",
       desc: "A Hyderabad Wedding That Balanced Vintage Charm With Full-Throttle Modern Energy!",
       date: "03 November 2025",
       img: "https://image.wedmegood.com/resized/450X/uploads/images/3025712fc2f04df9a8d0e96b1512b3d2realwedding/AbhinayandSupriya-1Plus1Studio-15.jpg?crop=256,301,1626,914",
     },
     {
       name: "Reet and Prateek",
       desc: "A Heartfelt Mussoorie Wedding With An Epic Pre-Wedding Shoot In Turkey!",
       date: "19 May 2025",
       img: "https://image.wedmegood.com/resized/450X/uploads/images/24435e3a4ee347688c1ec4386655788brealwedding/0F4A7721Large.jpeg?crop=6,187,1013,569",
     },
     {
       name: "Srishti and Pranav",
       desc: "",
       date: "12 December 2024",
       img: "https://image.wedmegood.com/resized/450X/uploads/images/61ebb0951f7148f99c83aba78a8bf22brealwedding/056A1134.jpg?crop=52,36,1961,1103",
     },
];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 pb-4">
          Real Wedding Stories
        </h2>
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer" >
            <div className="overflow-hidden">
              <img src={story.img} alt={story.name} className="w-full h-60 md:h-64 object-cover transform transition-transform duration-500 hover:scale-110" />
            </div>
            <div className="p-6 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                  {story.name}
                </h3>
                {story.desc && (
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {story.desc}
                  </p>
                )}
              </div>
              <p className="text-gray-500 text-sm md:text-base">
                {story.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
