import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import {
  Home,
  Search,
  Tv,
  Film,
  Dumbbell,
  Video,
  LayoutGrid,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import MovieCard from './MovieCard';

const ArrowLeft = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} z-10 left-2`}
      style={{ ...style, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onClick={onClick}
    >
      <ChevronLeft size={30} className="text-white hover:text-gray-300" />
    </div>
  );
};

const ArrowRight = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} z-10 right-2`}
      style={{ ...style, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onClick={onClick}
    >
      <ChevronRight size={30} className="text-white hover:text-gray-300" />
    </div>
  );
};

const Homepage = () => {
  const navigate = useNavigate();
  const [hideBanner, setHideBanner] = useState(false);

  const menuItems = [
    { label: 'Home', icon: <Home size={20} />, path: '/' },
    { label: 'Search', icon: <Search size={20} />, path: '/search' },
    { label: 'TV', icon: <Tv size={20} /> },
    { label: 'Movies', icon: <Film size={20} /> },
    { label: 'Sports', icon: <Dumbbell size={20} /> },
    { label: 'Sparks', icon: <Video size={20} /> },
    { label: 'Categories', icon: <LayoutGrid size={20} />, path: '/browsesection' },
    { label: 'My Space', icon: <User size={20} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setHideBanner(scrollTop > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: true,
    autoplay: false,
    swipeToSlide: true,
    slidesToShow: 6,
    slidesToScroll: 3,
    nextArrow: <ArrowRight />,
    prevArrow: <ArrowLeft />,
    responsive: [
      { breakpoint: 1536, settings: { slidesToShow: 6 } },
      { breakpoint: 1280, settings: { slidesToShow: 5 } },
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  const recommendedImages = [
    './homepageimages/moana2.jpeg',
    './homepageimages/mufasa.jpeg',
    './homepageimages/biggbosstamil.jpeg',
    './homepageimages/got.jpeg',
    './homepageimages/cofeewithkaran.jpeg',
    './homepageimages/insideout2.jpeg',
    './homepageimages/loki.jpeg',
    './homepageimages/happyface.jpeg',
    './homepageimages/prisonbreak.jpeg',
    './homepageimages/premalu.jpeg',
    './homepageimages/acrossthespiderverse.jpeg',
    './homepageimages/piratesofthecarabian.jpeg',
  ];

  const popularImages = [
    './homepageimages/deadpoolandwolverine.jpeg',
    './homepageimages/insideout2.jpeg',
    './homepageimages/mufasa.jpeg',
    './homepageimages/prisonbreak.jpeg',
    './homepageimages/coco.jpeg',
    './homepageimages/shinchan.jpeg',
    './homepageimages/acrossthespiderverse.jpeg',
    './homepageimages/vikram.jpeg',
    './homepageimages/houseofdragons.jpeg',
    './homepageimages/got.jpeg',
    './homepageimages/luca.jpeg',
    './homepageimages/biggbosstamil.jpeg',
  ];

  const newReleaseImages = [
    './homepageimages/mufasa.jpeg',
    './homepageimages/deadpoolandwolverine.jpeg',
    './homepageimages/insideout2.jpeg',
    './homepageimages/prisonbreak.jpeg',
    './homepageimages/coco.jpeg',
    './homepageimages/loki.jpeg',
    './homepageimages/happyface.jpeg',
    './homepageimages/premalu.jpeg',
    './homepageimages/piratesofthecarabian.jpeg',
  ];

  return (
    <div className="flex min-h-screen bg-white dark:bg-black">
      {/* Sidebar */}
      <div className="w-60 bg-black text-white px-4 py-6 fixed left-0 top-0 h-full shadow-lg z-10 backdrop-blur-md">
        <div className="mb-8 flex justify-center">
          <span className="text-3xl font-bold text-white">YourLogo</span>
        </div>
        <ul className="space-y-3 mt-8">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={`flex items-center px-3 py-2 rounded-lg hover:bg-white/10 transition duration-200 cursor-pointer ${
                index === 0 ? 'bg-white/10 font-semibold' : ''
              }`}
              onClick={() => {
                if (item.path) navigate(item.path);
              }}
            >
              {item.icon}
              <span className="ml-4 text-sm">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      
      <div className="ml-60 flex-1 overflow-y-auto">
        
        <div
          className={`relative w-full transition-all duration-500 ease-in-out overflow-hidden ${
            hideBanner ? 'h-0 opacity-0' : 'h-[60vh] md:h-[70vh] lg:h-[80vh] opacity-100'
          }`}
        >
          <div
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: "url('./homepageimages/banner.jpg')" }}
          >
            <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
          </div>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 lg:p-16 text-white">
            <div className="flex items-center mb-2">
              <span className="text-sm font-bold text-sky-500 mr-1">hotstar</span>
              <span className="text-xs uppercase text-white">specials</span>
            </div>
            <div className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3">CSK VS RCB</div>
            <div className="text-sm text-gray-300 mb-1">New Release</div>
            <div className="text-sm text-gray-300 mb-2">
              <span>2025</span>
              <span className="mx-2">|</span>
              <span>U/A 16+</span>
              <span className="mx-2">|</span>
              <span>1 Season</span>
              <span className="mx-2">|</span>
              <span>7 Languages</span>
            </div>
            <div className="text-base leading-relaxed mb-4 max-w-xl">
              A young man with a supernatural power of touch forms a team to crack complicated
              cases. What they do not know is that a mysterious killer is stalking them.
            </div>
            <div className="text-sm text-gray-300 mb-6">
              <span>Thriller</span>
              <span className="mx-2">|</span>
              <span>Mystery</span>
            </div>
            <div className="flex items-center">
              <button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:bg-gradient-to-l text-white font-semibold py-2 px-5 rounded-md mr-4">
                <span>Watch Now</span>
              </button>
            </div>
          </div>
        </div>

        
        <div className="space-y-12 p-4 md:p-8 transition-all duration-500 mt-0">
          
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Recommended for You
            </h2>
            <Slider {...sliderSettings}>
              {recommendedImages.map((img, i) => (
                <div key={`rec-${i}`} className="px-2">
                  {i === 0 ? (
                    <MovieCard />
                  ) : (
                    <div
                      className="h-64 bg-center bg-cover rounded-lg shadow-md"
                      style={{ backgroundImage: `url(${img})` }}
                    ></div>
                  )}
                </div>
              ))}
            </Slider>
          </div>

          
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              Popular Now
            </h2>
            <Slider {...sliderSettings}>
              {popularImages.map((img, i) => (
                <div key={`pop-${i}`} className="px-2">
                  {img.includes('deadpoolandwolverine') ? (
                    <MovieCard />
                  ) : (
                    <div
                      className="h-64 bg-center bg-cover rounded-lg shadow-md"
                      style={{ backgroundImage: `url(${img})` }}
                    ></div>
                  )}
                </div>
              ))}
            </Slider>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
              New Releases
            </h2>
            <Slider {...sliderSettings}>
              {newReleaseImages.map((img, i) => (
                <div key={`new-${i}`} className="px-2">
                  <div
                    className="h-64 bg-center bg-cover rounded-lg shadow-md"
                    style={{ backgroundImage: `url(${img})` }}
                  ></div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
