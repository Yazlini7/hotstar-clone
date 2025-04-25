import React from "react";

const DeadpoolPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#1a1a1a] via-[#2b2b2b] to-white text-white flex items-center justify-center p-8">
      <div className="flex flex-col md:flex-row bg-black bg-opacity-70 rounded-lg overflow-hidden max-w-6xl shadow-lg">
        <div className="md:w-1/2 p-6">
          <img src="/images/deadpool3.jpg" alt="Deadpool & Wolverine" className="h-12 mb-4" />
          <h1 className="text-3xl font-bold mb-4 text-white">Deadpool & Wolverine</h1>
          <div className="text-gray-300 text-sm mb-4 space-x-2">
            <span>2024</span>
            <span>•</span>
            <span className="bg-gray-700 px-2 py-0.5 rounded text-xs">A</span>
            <span>•</span>
            <span>2h 7m</span>
            <span>•</span>
            <span>4 Languages</span>
          </div>
          <p className="text-gray-300 mb-4">
            His days as Deadpool behind him, Wade toils away. But a sudden threat has him reluctantly suiting up as he tries to convince Wolverine… oh hell, just watch.
          </p>
          <div className="text-sm text-white font-semibold space-x-2 mb-4">
            <span>Super Heroes</span>
            <span>|</span>
            <span>Action</span>
            <span>|</span>
            <span>Adventure</span>
            <span>|</span>
            <span>Science Fiction</span>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-all">
            Subscribe to Watch
          </button>
        </div>
        <div className="md:w-1/2 flex items-center justify-center bg-white">
          <img
            src="/images/deadpool_side.png"
            alt="Deadpool & Wolverine"
            className="object-cover max-h-[600px]"
          />
        </div>
      </div>
    </div>
  );
};

export default DeadpoolPage;
