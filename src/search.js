import React from "react";
import {
  Home,
  Search,
  MonitorPlay,
  Trash,
  Users,
  Clapperboard,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const icons = [
  { icon: Home, path: "/Homepage" },
  { icon: Search },
  { icon: MonitorPlay },
  { icon: Trash },
  { icon: Users },
  { icon: Clapperboard },
];

const movies = [
  { title: "Only Murders", src: "./photos/image.png", path: "/Nikki" }, 
  { title: "Grey's Anatomy", src: "./homepageimages/happyface.jpeg" },
  { title: "How I Met", src: "./homepageimages/insideout2.jpeg" },
  { title: "Boba Fett", src: "./homepageimages/prisonbreak.jpeg" },
  { title: "Falcon", src: "/images/falcon.jpg" },
  { title: "Loki", src: "/images/loki.jpg" },
  { title: "911", src: "./homepageimages/walle.png" },
  { title: "Hawkeye", src: "/images/hawkeye.jpg" },
  { title: "Modern Family", src: "./homepageimages/coco.jpeg" },
  { title: "Encanto", src: "./homepageimages/deadpoolandwolverine.jpeg" },
  { title: "Free Guy", src: "./homepageimages/elemental.png" },
  { title: "Avengers", src: "./images/endgame.jpg" },
  { title: "Star Wars", src: "./images/msmarvel.jpg" },
  { title: "Shang-Chi", src: "./homepageimages/mufasa.jpeg" },
];

const SearchPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white font-sans">
     
      <div className="h-screen w-14 bg-zinc-900 flex flex-col items-center gap-6 pt-6">
        {icons.map(({ icon: Icon, path }, i) => (
          <Icon
            key={i}
            onClick={() => path && navigate(path)}
            className="text-gray-400 hover:text-white cursor-pointer"
          />
        ))}
        <div className="mt-auto mb-6 w-3 h-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full" />
      </div>

      
      <div className="flex-1">
      
        <div className="w-full px-6 pt-6">
          <input
            type="text"
            placeholder="Movies, shows and more"
            className="w-full bg-zinc-800 text-white placeholder-gray-400 px-4 py-3 rounded-md focus:outline-none"
          />
        </div>

        
        <div className="px-6 py-4">
          <h2 className="text-xl font-semibold text-white mb-4">Trending in India</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
            {movies.map((movie, index) => (
              <div
                key={index}
                onClick={() => movie.path && navigate(movie.path)}
                className="w-full h-[260px] rounded-md overflow-hidden shadow-md hover:scale-105 transition duration-300 cursor-pointer"
              >
                <img
                  src={movie.src}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
