import React from 'react'

export const Marvel = () => {
  return (
    <div>
        <div className="bg-black min-h-screen text-white">
      
      <div
        className="fixed top-0 left-0 w-full h-[60vh] bg-cover bg-center z-0"
        style={{
          backgroundImage: `url('/images/banner.jpg')`,
        }}
      >
        <div className="bg-black bg-opacity-40 w-full h-full absolute top-0 left-0" />
        <div className="flex justify-center items-center h-full relative z-10">
          <img
            src="/images/marvel.png"
            alt="Marvel Logo"
            className="h-24 object-contain"
          />
        </div>
      </div>

      
      <div className="relative z-20 pt-[60vh]">
       
        <div className="text-center text-lg font-semibold mt-4 mb-2">
          MCU Complete Timeline
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-6 hide-scrollbar">
          {[
            { title: "Captain America", img: "/images/captain_america.jpg" },
            { title: "Captain Marvel", img: "/images/captain_marvel.jpg" },
            { title: "Iron Man", img: "/images/iron_man.jpg" },
            { title: "Iron Man 2", img: "/images/iron_man2.jpg" },
            { title: "Iron Man 3", img: "/images/ironman3.jpg" },
            { title: "Thor", img: "/images/thor.jpg" },
            { title: "Thor: Dark World", img: "/images/thor_dark_world.jpg" },
            { title: "Thor: Ragnarok", img: "/images/thor3.jpg" },
            { title: "Avengers", img: "/images/avengers.jpg" },
            { title: "Avengers: Age of Ultron", img: "/images/ultron.jpg" },
            { title: "Captain America: The Winter Soldier", img: "/images/cap2.jpg" },
            { title: "Captain America: Civil War", img: "/images/civil.jpg" },
            { title: "Guardians of the Galaxy", img: "/images/gog.jpg" },
            { title: "Guardians of the Galaxy Vol. 2", img: "/images/gog2.jpg" },
            { title: "Ant-Man", img: "/images/antman.jpg" },
            { title: "Ant-Man and the Wasp", img: "/images/antman2.jpg" },
            { title: "Doctor Strange", img: "/images/doctor.jpg" },
            { title: "Doctor Strange in the Multiverse of Madness", img: "/images/doctor2.jpeg" },
            { title: "Spider-Man: Homecoming", img: "/images/spider.jpg" },
            { title: "Spider-Man: Far From Home", img: "/images/spider2.jpg" },
            { title: "Spider-Man: No Way Home", img: "/images/spider3.jpg" },
            { title: "Black Panther", img: "/images/black.jpg" },
            { title: "Avengers: Infinity War", img: "/images/avengers3.jpg" },
            { title: "Avengers: Endgame", img: "/images/endgame.jpg" },
            { title: "Black Widow", img: "/images/widow.jpg" },
            { title: "Shang-Chi", img: "/images/shang.jpg" },
            { title: "Eternals", img: "/images/eternals.jpg" }
          ].map((movie, idx) => (
            <div
              key={idx}
              className="flex-none w-40 transform hover:scale-105 transition duration-200"
            >
              <img
                src={movie.img}
                alt={movie.title}
                className="rounded-lg shadow-lg"
              />
              <div className="text-center mt-2 text-sm font-medium">
                {movie.title}
              </div>
            </div>
          ))}
        </div>

       
        <div className="text-center text-lg font-semibold mt-4 mb-2">
          MCU Infinity Saga
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-6 hide-scrollbar">
          {[
            { title: "Iron Man", img: "/images/iron_man.jpg" },
            { title: "Iron Man 2", img: "/images/iron_man2.jpg" },
            { title: "Thor", img: "/images/thor.jpg" },
            { title: "Captain America: The First Avenger", img: "/images/captain_america.jpg" },
            { title: "The Avengers", img: "/images/avengers.jpg" },
            { title: "Iron Man 3", img: "/images/ironman3.jpg" },
            { title: "Thor: The Dark World", img: "/images/thor_dark_world.jpg" },
            { title: "Captain America: The Winter Soldier", img: "/images/cap2.jpg" },
            { title: "Guardians of the Galaxy", img: "/images/gog.jpg" },
            { title: "Guardians of the Galaxy Vol. 2", img: "/images/gog2.jpg" },
            { title: "Avengers: Age of Ultron", img: "/images/ultron.jpg" },
            { title: "Ant-Man", img: "/images/antman.jpg" },
            { title: "Captain America: Civil War", img: "/images/civil.jpg" },
            { title: "Black Widow", img: "/images/widow.jpg" },
            { title: "Black Panther", img: "/images/black.jpg" },
            { title: "Spider-Man: Homecoming", img: "/images/spider.jpg" },
            { title: "Doctor Strange", img: "/images/doctor.jpg" },
            { title: "Thor: Ragnarok", img: "/images/thor3.jpg" },
            { title: "Ant-Man and the Wasp", img: "/images/antman2.jpg" },
            { title: "Avengers: Infinity War", img: "/images/avengers3.jpg" },
            { title: "Avengers: Endgame", img: "/images/endgame.jpg" }
          ].map((movie, idx) => (
            <div
              key={`infinity-saga-${idx}`}
              className="flex-none w-40 transform hover:scale-105 transition duration-200"
            >
              <img
                src={movie.img}
                alt={movie.title}
                className="rounded-lg shadow-lg"
              />
              <div className="text-center mt-2 text-sm font-medium">
                {movie.title}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-lg font-semibold mt-4 mb-2">
          Marvel Disney+ Series
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-6 hide-scrollbar">
          {[
            { title: "WandaVision", img: "/images/wandavision.jpg" },
            { title: "The Falcon and the Winter Soldier", img: "/images/falcon.jpg" },
            { title: "Loki", img: "/images/loki.jpg" },
            { title: "What If...?", img: "/images/whatif.jpg" },
            { title: "Hawkeye", img: "/images/hawkeye.jpg" },
            { title: "Moon Knight", img: "/images/moonknight.jpg" },
            { title: "Ms. Marvel", img: "/images/msmarvel.jpg" },
            { title: "She-Hulk", img: "/images/shehulk.jpg" },
            { title: "Secret Invasion", img: "/images/secretinvasion.jpg" },
            { title: "Echo", img: "/images/echo.jpg" },
            { title: "Agatha: House of Harkness", img: "/images/agatha.jpg" }
          ].map((series, idx) => (
            <div
              key={`disney-series-${idx}`}
              className="flex-none w-40 transform hover:scale-105 transition duration-200"
            >
              <img
                src={series.img}
                alt={series.title}
                className="rounded-lg shadow-lg"
              />
              <div className="text-center mt-2 text-sm font-medium">
                {series.title}
              </div>
            </div>
          ))}
        </div>

        
        <div className="text-center text-lg font-semibold mt-4 mb-2">
          Marvel Legacy (X-Men Universe)
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-10 hide-scrollbar">
          {[
            { title: "X-Men", img: "/images/xmen1.jpg" },
            { title: "X2: X-Men United", img: "/images/xmen2.jpg" },
            { title: "X-Men: The Last Stand", img: "/images/xmen3.jpg" },
            { title: "X-Men Origins: Wolverine", img: "/images/origins.jpg" },
            { title: "X-Men: First Class", img: "/images/firstclass.jpg" },
            { title: "The Wolverine", img: "/images/thewolverine.jpg" },
            { title: "X-Men: Days of Future Past", img: "/images/dofp.jpg" },
            { title: "X-Men: Apocalypse", img: "/images/apocalypse.jpg" },
            { title: "Logan", img: "/images/logan.jpg" },
            { title: "Deadpool", img: "/images/deadpool.jpg" },
            { title: "Deadpool 2", img: "/images/deadpool2.jpg" },
            { title: "x-men dark phoenix", img: "/images/darkphoenix.jpg" },
            { title: "Deadpool and Wolverine", img: "/images/deadpool3.jpg" }
          ].map((movie, idx) => (
            <div
              key={`legacy-${idx}`}
              className="flex-none w-40 transform hover:scale-105 transition duration-200"
            >
              <img
                src={movie.img}
                alt={movie.title}
                className="rounded-lg shadow-lg"
              />
              <div className="text-center mt-2 text-sm font-medium">
                {movie.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  
    </div>
  )
}
export default Marvel;
