import React from "react";
import { Link } from "react-router-dom";


const BrowseSections = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#120025] to-black text-white px-4 py-6">
      
      <h2 className="text-lg font-semibold mb-3">Browse</h2>
<div className="grid grid-cols-5 gap-3 mb-8">
  {[
    { title: "Sparks" },
    { title: "News" },
    { title: "TV" },
    { title: "Movies" },
    { title: "Sports" },
  ].map((item, idx) => (
    <div
      key={idx}
      className="h-28 rounded-md bg-gradient-to-tr from-[#0f222a] to-[#1d1c2d] overflow-hidden flex items-center justify-center hover:scale-105 transition"
    >
      <span className="text-white font-semibold text-lg">{item.title}</span>
    </div>
  ))}
</div>


      
      <h2 className="text-lg font-semibold mb-3">Studios</h2>
      <div className="grid grid-cols-6 gap-3 mb-8">
        {[
          { logo: "Marvel", img: "./photos/marvel.jpg", link: "/Marvel" },
          { logo: "pixar", img: "./photos/pixar.jpg" },
          { logo: "Disney", img: "./photos/disney.jpg" },
          { logo: "HBO", img: "./photos/hbo.jpg" },
          { logo: "peacock", img: "./photos/peacock.png" },
          { logo: "Paramount+", img: "./photos/para.jpg" },
        ].map((studio, idx) => {
          const card = (
            <div className="h-28 bg-[#1c1c1e] rounded-md overflow-hidden hover:scale-105 transition">
              <img src={studio.img} alt={studio.logo} className="w-full h-full object-cover" />
            </div>
          );

          return (
            <div key={idx}>
              {studio.link ? <Link to={studio.link}>{card}</Link> : card}
            </div>
          );
        })}
      </div>

    
      <h2 className="text-lg font-semibold mb-3">Popular Languages</h2>
      <div className="grid grid-cols-6 gap-3 mb-8">
        {[
          { title: "हिंदी", subtitle: "Hindi", img: "./photos/hindi.png" },
          { title: "English", subtitle: "English", img: "./photos/english.jpg" },
          { title: "தமிழ்", subtitle: "Tamil", img: "./photos/tamil.jpg" },
          { title: "తెలుగు", subtitle: "Telugu", img: "./photos/telugu.png" },
          { title: "മലയാളം", subtitle: "Malayalam", img: "./photos/malayalam.jpg" },
          {
            title: "বাংলা",
            subtitle: "Bengali",
            img: "https://img.hotstar.com/image/upload/f_auto,t_vl/sources/r1/cms/prod/6574/1306574-v-1e6e4579f3ad",
          },
        ].map((lang, idx) => (
          <div
            key={idx}
            className="h-28 rounded-md bg-cover bg-center relative overflow-hidden hover:scale-105 transition"
            style={{ backgroundImage: `url(${lang.img})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-end px-2 py-2">
              <span className="text-white font-semibold text-base leading-tight">
                {lang.title}
              </span>
              <span className="text-white/80 text-sm">{lang.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-3">Popular Sports</h2>
      <div className="grid grid-cols-6 gap-3 mb-12">
        {[
          { sport: "Cricket", img: "./photos/cricket.jpg" },
          { sport: "Football", img: "./photos/football.jpg" },
          { sport: "Kabaddi", img: "./photos/kabadi.png" },
          { sport: "Tennis", img: "./photos/tennis.png" },
          { sport: "Formula 1", img: "./photos/for.png" },
          { sport: "Hockey", img: "./photos/hockey.jpeg" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="h-28 bg-[#1c1c1e] rounded-md relative overflow-hidden hover:scale-105 transition"
          >
            <img src={item.img} alt={item.sport} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <span className="text-white text-base font-semibold">{item.sport}</span>
            </div>
          </div>
        ))}
      </div>

      
      <h2 className="text-lg font-semibold mb-3">Popular Genres</h2>
      <div className="grid grid-cols-6 gap-3 mb-8">
        {[
          { genre: "Drama", img: "./photos/drama.jpg" },
          { genre: "Comedy", img: "./photos/comdey.jpg" },
          { genre: "Horror", img: "./photos/horror.jpg" },
          { genre: "Romance", img: "./photos/romnace.jpg" },
          { genre: "Thriller", img: "./photos/drama.jpg" },
          { genre: "Reality", img: "./photos/reality.jpg" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="h-28 bg-[#1c1c1e] rounded-md relative overflow-hidden hover:scale-105 transition"
          >
            <img src={item.img} alt={item.genre} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <span className="text-white text-base font-semibold">{item.genre}</span>
            </div>
          </div>
        ))}
      </div>

     
      

     
      <footer className="bg-[#0f0f0f] text-white/80 text-sm px-4 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-2">Company</h3>
            <ul className="space-y-1">
              <li>About Us</li>
              <li>Careers</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">View Website in</h3>
            <div className="flex items-center space-x-2">
              <span className="text-blue-400">✓</span>
              <span>English</span>
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Need Help?</h3>
            <ul className="space-y-1">
              <li>Visit Help Center</li>
              <li>Share Feedback</li>
            </ul>
          </div>
          <div className="text-right">
            <h3 className="text-white font-semibold mb-2">Connect with Us</h3>
            <div className="flex justify-end space-x-4 mb-4">
              <span className="text-2xl">📘</span>
              <span className="text-2xl">❌</span>
            </div>
            <div className="flex justify-end space-x-2">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/512px-Google_Play_Store_badge_EN.svg.png"
                alt="Google Play"
                className="h-10"
              />
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="h-10"
              />
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-4 text-center">
          <p>© 2025 STAR. All Rights Reserved.</p>
          <div className="space-x-4 mt-2">
            <span>Terms Of Use</span>
            <span>Privacy Policy</span>
            <span>FAQ</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BrowseSections;