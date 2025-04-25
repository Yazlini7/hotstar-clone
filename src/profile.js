import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate("/Homepage");
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
      
      <div className="flex justify-between items-center px-8 pt-6 pb-4 bg-gradient-to-b from-[#1b0d29] to-transparent">
        <div>
          <p className="text-lg font-semibold">Subscribe to enjoy JioHotstar</p>
          <p className="text-sm text-gray-400">+91 8*******8</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-gradient-to-r from-[#1eb0f4] to-[#e413ff] text-white font-semibold px-6 py-2 rounded-md text-sm">
            Subscribe
          </button>
          <button className="bg-[#2c2636] px-4 py-2 rounded-md text-sm font-medium">
            Help & Settings
          </button>
        </div>
      </div>

      
      <div className="px-8 text-sm text-gray-400 -mt-2 pb-4">Plans start at ₹299</div>

      
      <div className="flex flex-col items-center justify-center pt-10">
        <h2 className="text-2xl font-semibold mb-8">Profiles</h2>
        <div className="flex flex-wrap justify-center items-center gap-12">
          
          <div
            className="flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer"
            onClick={handleProfileClick}
          >
            <div className="relative w-40 h-40 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <img
                src="./homepageimages/nithya2.jpg"
                alt="Neet Nithya"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-green-500 border-2 border-black" />
            </div>
            <p className="mt-3 text-sm text-white">Neet Nithya</p>
          </div>

          
          <div
            className="flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer"
            onClick={handleProfileClick}
          >
            <div className="relative w-40 h-40 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <img
                src="./homepageimages/avilaa.jpg"
                alt="Kutti Sathan"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-green-500 border-2 border-black" />
            </div>
            <p className="mt-3 text-sm text-white">Kutti Sathan aka Avila</p>
          </div>

          
          <div
            className="flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer"
            onClick={handleProfileClick}
          >
            <div className="relative w-40 h-40 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <img
                src="./homepageimages/ajitha.jpg"
                alt="Ajitha"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-green-500 border-2 border-black" />
            </div>
            <p className="mt-3 text-sm text-white">Attractive Ajitha</p>
          </div>

          
          <div
            className="flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer"
            onClick={handleProfileClick}
          >
            <div className="w-40 h-40 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] rounded-full flex items-center justify-center">
              <span className="text-white text-4xl font-bold">KiDS</span>
            </div>
            <p className="mt-3 text-sm text-white">Kids</p>
          </div>

          
          <div className="flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer">
            <div className="w-40 h-40 bg-[#2f2f2f] rounded-full flex items-center justify-center text-6xl font-bold text-white">
              +
            </div>
            <p className="mt-3 text-sm text-white">Add</p>
          </div>
        </div>

      
       
      </div>
    </div>
  );
}
