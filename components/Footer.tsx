
import React from 'react';
import { Link } from 'react-router-dom';
import { LOGO_URL, WHATSAPP_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block h-16">
              <img src={LOGO_URL} alt="Weyis Flourish Global" className="h-full w-auto object-contain" />
            </Link>
            <p className="text-gray-600 leading-relaxed font-medium">
              Look better, feel better, live lighter naturally. Your wellness partner in Nigeria.
            </p>
            <div className="flex space-x-4">
              <a href={WHATSAPP_LINK} className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-all shadow-sm"><i className="fa-brands fa-whatsapp"></i></a>
              <a href="#" className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" className="w-10 h-10 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all shadow-sm"><i className="fa-brands fa-instagram"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-gray-900 mb-6 uppercase tracking-widest text-sm">Popular Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-600 font-bold hover:text-green-600 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-600 font-bold hover:text-green-600 transition-colors">About Us</Link></li>
              <li><Link to="/shop" className="text-gray-600 font-bold hover:text-green-600 transition-colors">Shop</Link></li>
              <li><Link to="/contact" className="text-gray-600 font-bold hover:text-green-600 transition-colors">Preferred Customer</Link></li>
            </ul>
          </div>

          {/* Location Info */}
          <div>
            <h4 className="font-black text-gray-900 mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
            <ul className="space-y-4 text-gray-600 font-medium text-sm">
              <li className="flex items-start space-x-3">
                <i className="fa-solid fa-location-dot text-green-600 mt-1"></i>
                <span>Wildot Plaza, Utako Abuja</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="fa-solid fa-phone text-green-600 mt-1"></i>
                <span>08039786807</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="fa-solid fa-envelope text-green-600 mt-1"></i>
                <span>info@weyisflourishglobal.com</span>
              </li>
            </ul>
          </div>

          {/* Preferred Customer Program */}
          <div>
            <h4 className="font-black text-gray-900 mb-6 uppercase tracking-widest text-sm">Stay Updated</h4>
            <p className="text-gray-500 mb-4 text-xs font-medium">Join our mailing list for exclusive 5% discounts and wellness tips.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="bg-gray-900 text-white rounded-xl py-3 font-bold hover:bg-gray-800 transition-colors">
                Join Now
              </button>
            </form>
          </div>
        </div>

        {/* Global Disclaimers in Footer */}
        <div className="border-t border-gray-200 pt-12 mt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] text-gray-400 leading-relaxed font-medium uppercase tracking-wider">
            <div>
              <p className="text-gray-900 font-black mb-2 tracking-widest">Dietary Supplements</p>
              <p>Forever products are registered by NAFDAC as dietary supplements and are not intended to diagnose, treat, cure, or prevent any disease. Individual results vary.</p>
            </div>
            <div>
              <p className="text-gray-900 font-black mb-2 tracking-widest">Cosmetic Claims</p>
              <p>Forever makes no claim that its products cure or prevent disease or replace medical advice. Conduct a patch test for sensitivity. Consult a healthcare professional during pregnancy. Products are for external use only.</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-gray-900 font-black mb-2 tracking-widest">Income Disclaimer</p>
              <p>Individual results vary. Forever makes no guarantees on income or success. Your results depend on your effort, commitment, skill, and leadership. See Annual Income Disclosure Statement at foreverliving.com/income</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 pt-8 border-t border-gray-100">
            <p>© {new Date().getFullYear()} Weyis Flourish Global. All Rights Reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 italic">
              <span>Pure. Natural. Trusted.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
