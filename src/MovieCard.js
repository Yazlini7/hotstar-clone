import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MovieCard() {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleWatchNow = () => {
    navigate("/deadpoolwolverine"); 
  };

  return (
    <div
      className="relative w-[190px] h-[250px] transition-all duration-300 ease-in-out hover:z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
    
      {!isHovered && (
        <img
          src="./homepageimages/deadpoolandwolverine.jpeg"
          alt="Deadpool and Wolverine"
          className="w-full h-full object-cover rounded-xl shadow-lg"
        />
      )}

      
      {isHovered && (
        <div className=" top-0 -ml-[110px] w-[350px] h-[350px] bg-zinc-900 text-white rounded-xl overflow-hidden shadow-2xl p-4">
          <img
            src="./homepageimages/deadpool.jpeg"
            alt="Preview"
            className="w-full h-[170px] object-cover rounded-md"
          />
          <button
            onClick={handleWatchNow}
            className="bg-white text-black px-4 py-2 rounded mt-[20px] font-semibold hover:bg-gray-200"
          >
            ▶ Watch Now
          </button>
          <p className="text-sm mt-3 text-gray-300">
            <strong>2023 • UA 13+ • 2h 20m • 5 Languages</strong>
          </p>
          <p className="text-sm mt-[10px] text-gray-300 overflow-y-auto max-h-[250px] pr-1">
            Miles Morales and his internal struggle of balancing his relationship
            with his family and his dreams and aspirations as Spider-Man.
          </p>
        </div>
      )}
    </div>
  );
}
