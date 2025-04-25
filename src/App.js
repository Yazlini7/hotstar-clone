import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './Homepage';
import Marvel from './Marvel';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Search from './search';
import BrowseSections from './browsesection';
import DeadpoolWolverineBanner from './deadpoolwolverine';
import LoginPage from './loginpage';
import ProfilePage from './profile';
import BestOfLuckNikkiBanner from './Nikki';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/Homepage" element={<Sidebar />} />
        <Route path="/search" element={<Search />} />
        <Route path="/browsesection" element={<BrowseSections />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/Marvel" element={<Marvel />} />
        <Route path="/deadpoolwolverine" element={<DeadpoolWolverineBanner />} />
        <Route path="/Nikki" element={<BestOfLuckNikkiBanner />} />



      </Routes>
    </Router>
  );
};

export default App;
