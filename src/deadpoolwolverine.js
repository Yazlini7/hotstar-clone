import React, { useState } from 'react';

const DeadpoolWolverineBanner = () => {
  const [isTrailerOpen, setTrailerOpen] = useState(false);

  return (
    <div className="relative w-full text-white bg-black">
    
      {isTrailerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="relative w-full max-w-4xl h-[80vh]">
            <video
              controls
              autoPlay
              className="w-full h-full object-cover rounded-lg"
            >
              <source src="./deadpoolimages/nolie.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <button
              className="absolute top-2 right-2 text-white text-3xl bg-black/70 px-3 py-1 rounded-full hover:bg-black/90 transition"
              onClick={() => setTrailerOpen(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}

     
      <div className="relative w-full h-[90vh]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
        >
          <source src="./deadpoolimages/deadpoolvedio.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-white/10"></div>

        <div className="absolute bottom-0 left-0 w-full px-16 pb-10 flex items-end">
          <div className="max-w-2xl space-y-4">
            <img
              src="./deadpoolimages/deadlogo.png"
              alt="Deadpool & Wolverine Logo"
              className="w-[350px] mb-2"
            />

            <div className="flex items-center flex-wrap gap-3 text-gray-300 text-sm font-semibold pt-1">
              <span>2024</span>
              <span className="px-1.5 py-0.5 border border-gray-400 text-xs rounded">A</span>
              <span>2h 7m • 4 Languages</span>
            </div>

            <p className="text-sm text-gray-200 max-w-md pt-2">
              His days as Deadpool behind him, Wade toils away. But a sudden threat has him reluctantly suiting up as he tries to convince Wolverine… oh hell, just watch.
            </p>

            <div className="text-sm text-gray-100 font-semibold pt-1 flex gap-2 flex-wrap">
              <span>Super Heroes</span>
              <span className="text-white/40">|</span>
              <span>Action</span>
              <span className="text-white/40">|</span>
              <span>Adventure</span>
              <span className="text-white/40">|</span>
              <span>Science Fiction</span>
            </div>

            <div className="flex items-center gap-2 text-sm pt-1">
              <span className="bg-white text-black font-bold px-2 py-0.5 rounded opacity-70">Tamil</span>
              <span className="text-white/80">Telugu</span>
              <span className="text-white/80">Hindi</span>
              <span className="text-white/80">English</span>
              <span className="text-white/80">Original</span>
            </div>

            <div className="flex space-x-4 pt-4">
              <button className="bg-gradient-to-r from-blue-600 to-pink-600 px-8 py-2 w-56 rounded text-white font-bold text-md shadow-md hover:scale-105 transition">
                Subscribe to Watch
              </button>
              <button className="bg-gray-700 bg-opacity-50 w-12 h-12 flex items-center justify-center rounded text-white text-xl font-bold hover:scale-105 transition">
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-[#0f0f0f] pt-16 px-8 text-white">
        <h2 className="text-xl font-bold mb-4">More Like This</h2>
        <div className="w-full h-px bg-white/30 my-8" />

        <div className="flex gap-4 flex-wrap pb-6">
          <img src="/images/eternals.jpg" alt="Eternals" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/shang.jpg" alt="Shang-Chi" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="./deadpoolimages/euphoria.jpg" alt="Euphoria" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="./deadpoolimages/fault.jpg" alt="Fault" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="./deadpoolimages/feelings.jpg" alt="Feelings" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="./deadpoolimages/fifty.jpg" alt="Fifty" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="./deadpoolimages/sydney.jpg" alt="Sydney" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/gog.jpg" alt="Guardians of the Galaxy" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/antman2.jpg" alt="Ant-Man" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/cap2.jpg" alt="Captain America" className="w-[180px] rounded-md hover:scale-105 transition" />
        </div>

        
        <h2 className="text-xl font-bold mb-4">Trailers & More</h2>
        <div className="flex gap-6 pb-16 flex-wrap">
          
          <div
            className="group transition duration-300 hover:scale-105 cursor-pointer"
            onClick={() => setTrailerOpen(true)}
          >
            <div className="relative w-[300px] h-[170px] mb-2 overflow-hidden rounded-md">
              <img
                src="./deadpoolimages/deadtrailer.jpg"
                alt="Deadpool & Wolverine Trailer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute bottom-2 left-2 text-sm bg-black/60 px-2 py-0.5 rounded">
                58s
              </div>
            </div>
            <p className="text-sm">Deadpool & Wolverine - Trailer</p>
          </div>

  
          <div className="group transition duration-300 hover:scale-105">
            <div className="relative w-[300px] h-[170px] mb-2 overflow-hidden rounded-md">
              <img
                src="./deadpoolimages/levi.jpg"
                alt="Audio Commentary by Shawn Levy and Ryan Reynolds"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute bottom-2 left-2 text-sm bg-black/60 px-2 py-0.5 rounded">
                2h 7m
              </div>
            </div>
            <p className="text-sm">Audio Commentary By Shawn Levy and Ryan...</p>
          </div>
        </div>

        <div className="w-full h-px bg-white/30 my-8" />
      </div>
    </div>
  );
};

export default DeadpoolWolverineBanner;
