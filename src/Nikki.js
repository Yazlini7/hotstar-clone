import React, { useRef, useState } from 'react';

const BestOfLuckNikkiBanner = () => {
  const videoRef = useRef(null);
  const [isAudioOn, setIsAudioOn] = useState(false);

  const toggleAudio = () => {
    setIsAudioOn((prev) => !prev);
    if (videoRef.current) {
      videoRef.current.muted = isAudioOn;
    }
  };

  return (
    <div className="relative w-full text-white bg-black">
     
      <div className="relative w-full h-[90vh]">
       
        <video
          src="./deadpoolimages/song.mp4"
          className="w-full h-full object-cover object-center"
          autoPlay
          loop
          muted={!isAudioOn}
          playsInline
          ref={videoRef}
        />

        
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-white/10"></div>

        <button
          onClick={toggleAudio}
          className="absolute bottom-5 left-5 bg-black/50 hover:bg-black/70 text-white px-4 py-1 rounded text-sm z-10"
        >
          {isAudioOn ? 'Mute' : 'Unmute'}
        </button>

       
        <div className="absolute bottom-0 left-0 w-full px-16 pb-10 flex items-end">
          <div className="max-w-2xl space-y-4">
            
            <img
              src="./deadpoolimages/nikki.jpg"
              alt="Best of Luck Nikki Logo"
              className="w-[350px] mb-2"
            />

          
            <div className="flex items-center flex-wrap gap-3 text-gray-300 text-sm font-semibold pt-1">
              <span>2011</span>
              <span className="px-1.5 py-0.5 border border-gray-400 text-xs rounded">U</span>
              <span>5 Seasons • Hindi</span>
            </div>

            <p className="text-sm text-gray-200 max-w-md pt-2">
              Follow the Singh family's hilarious everyday adventures as teenage Dolly creates video diaries for her baby sister Nikki, sharing life lessons and sibling shenanigans.
            </p>

            <div className="text-sm text-gray-100 font-semibold pt-1 flex gap-2 flex-wrap">
              <span>Family</span>
              <span className="text-white/40">|</span>
              <span>Comedy</span>
              <span className="text-white/40">|</span>
              <span>Teen</span>
              <span className="text-white/40">|</span>
              <span>Drama</span>
            </div>

          
            <div className="flex items-center gap-2 text-sm pt-1">
              <span className="bg-white text-black font-bold px-2 py-0.5 rounded opacity-70">Hindi</span>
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

        <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide">
          <img src="/images/whatif.jpg" alt="The Suite Life of Karan & Kabir" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/shehulk.jpg" alt="Shake It Up" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/thor_dark_world.jpg" alt="Hannah Montana" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/origins.jpg" alt="Wizards of Waverly Place" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/spider.jpg" alt="Phil of the Future" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/wandavision.jpg" alt="Kim Possible" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/deadpool.jpg" alt="Zenon" className="w-[180px] rounded-md hover:scale-105 transition" />
          <img src="/images/termi.jpg" alt="Liv and Maddie" className="w-[180px] rounded-md hover:scale-105 transition" />
        </div>

      
        <h2 className="text-xl font-bold mb-4">Trailers & More</h2>
        <div className="flex gap-6 pb-16">
         
          <div className="group transition duration-300 hover:scale-105">
            <div className="relative w-[300px] h-[170px] mb-2 overflow-hidden rounded-md">
              <img
                src="./deadpoolimages/ntrailor.jpg"
                alt="Best of Luck Nikki Trailer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute bottom-2 left-2 text-sm bg-black/60 px-2 py-0.5 rounded">
                1m 10s
              </div>
            </div>
            <p className="text-sm">Best of Luck Nikki - Official Trailer</p>
          </div>

         
          <div className="group transition duration-300 hover:scale-105">
            <div className="relative w-[300px] h-[170px] mb-2 overflow-hidden rounded-md">
              <img
                src=".\deadpoolimages\be.jpg"
                alt="Behind the Scenes"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute bottom-2 left-2 text-sm bg-black/60 px-2 py-0.5 rounded">
                4m 32s
              </div>
            </div>
            <p className="text-sm">Behind The Scenes - Cast Memories</p>
          </div>
        </div>

        
        <div className="w-full h-px bg-white/30 my-8" />
      </div>
    </div>
  );
};

export default BestOfLuckNikkiBanner;