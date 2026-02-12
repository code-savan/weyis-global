
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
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

const AppBehavior = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const metaDescriptions: Record<string, string> = {
      '/': "Weyis Flourish Global - Look better, feel better, live lighter. Premium Forever Living Aloe Vera wellness in Nigeria.",
      '/about': "About Weyis Flourish Global - Our journey from hormonal struggle to wellness excellence. Join our community.",
      '/aloe-vera': "Why Aloe? Discover the science-backed benefits of Aloe Vera and our signature C9 9-Day Detox program.",
      '/shop': "Shop Premium Wellness - Aloe Vera Gels, Bee Products, and Targeted Skincare delivered nationwide in Nigeria.",
      '/contact': "Contact Weyis Flourish - Become a preferred customer for 5% discounts or reach us at Utako Abuja.",
      '/whatsapp-automation': "WhatsApp Automation Setup - Specialized automation for your Aloe Vera campaigns and business growth."
    };

    const titles: Record<string, string> = {
      '/': "Weyis Flourish Global | Premium Aloe Wellness Nigeria",
      '/about': "About Our Brand | Weyis Flourish Global",
      '/aloe-vera': "The Power of Aloe & C9 Reset | Weyis Flourish",
      '/shop': "Shop Premium Products | Weyis Flourish Global",
      '/contact': "Contact Us & Discounts | Weyis Flourish",
      '/whatsapp-automation': "Campaign Automation | Weyis Flourish"
    };

    document.title = titles[pathname] || "Weyis Flourish Global";
    
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
      metaDescriptionTag.setAttribute('content', metaDescriptions[pathname] || metaDescriptions['/']);
    }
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
    <BrowserRouter>
      <AppBehavior />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home location={userLocation} />} />
            <Route path="/about" element={<About />} />
            <Route path="/aloe-vera" element={<AloeVera />} />
            <Route path="/shop" element={<Shop location={userLocation} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/whatsapp-automation" element={<WhatsAppMarketing />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        
        {userLocation === null && (
          <LocationModal onSelect={handleSetLocation} />
        )}
      </div>
    </BrowserRouter>
  );
};

export default App;
