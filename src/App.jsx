import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Positioning from './pages/Positioning.jsx';
import Vision from './pages/Vision.jsx';
import Mission from './pages/Mission.jsx';
import Value from './pages/Value.jsx';
import Services from './pages/Services.jsx';
import Methodology from './pages/Methodology.jsx';
import Team from './pages/Team.jsx';
import Board from './pages/Board.jsx';
import Careers from './pages/Careers.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <Header />
      <main key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/our-positioning" element={<Positioning />} />
          <Route path="/our-vision" element={<Vision />} />
          <Route path="/our-mission" element={<Mission />} />
          <Route path="/our-value" element={<Value />} />
          <Route path="/our-premium-services" element={<Services />} />
          <Route path="/our-methodology" element={<Methodology />} />
          <Route path="/our-team-management" element={<Team />} />
          <Route path="/executive-advisory-board" element={<Board />} />
          <Route path="/karriere-bei-haes" element={<Careers />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
