
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { UserLocation } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LocationModal from './components/LocationModal';
import Home from './pages/Home';
import About from './pages/About';
import AloeVera from './pages/AloeVera';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import WhatsAppMarketing from './pages/WhatsAppMarketing';

// Component to handle scroll to top and metadata updates
const AppBehavior = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const titles: Record<string, string> = {
      '/': "Weyis Flourish Global | Premium Aloe Wellness Nigeria",
      '/about': "About Our Brand | Weyis Flourish Global",
      '/aloe-vera': "The Power of Aloe & C9 Reset | Weyis Flourish",
      '/shop': "Shop Premium Products | Weyis Flourish Global",
      '/contact': "Contact Us & Discounts | Weyis Flourish",
      '/whatsapp-automation': "Campaign Automation | Weyis Flourish"
    };

    document.title = titles[pathname] || "Weyis Flourish Global";
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('user_location');
    if (saved) {
      setUserLocation(saved as UserLocation);
    }
  }, []);

  const handleSetLocation = (location: UserLocation) => {
    setUserLocation(location);
    localStorage.setItem('user_location', location);
  };

  return (
    <Router>
      <AppBehavior />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route index element={<Home location={userLocation} />} />
            <Route path="about" element={<About />} />
            <Route path="aloe-vera" element={<AloeVera />} />
            <Route path="shop" element={<Shop location={userLocation} />} />
            <Route path="contact" element={<Contact />} />
            <Route path="whatsapp-automation" element={<WhatsAppMarketing />} />
            {/* Fallback for any unknown paths */}
            <Route path="*" element={<Home location={userLocation} />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        
        {userLocation === null && (
          <LocationModal onSelect={handleSetLocation} />
        )}
      </div>
    </Router>
  );
};

export default App;
