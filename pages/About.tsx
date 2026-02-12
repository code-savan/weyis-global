
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Header */}
      <section className="bg-green-600 py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/pinstripe.png')] opacity-10"></div>
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8">Welcome to Weyis Flourish Global</h1>
          <p className="text-xl md:text-2xl text-green-50 leading-relaxed font-light max-w-3xl mx-auto">
            Your trusted source for aloe-powered wellness in Nigeria. Look better, feel better, and live lighter naturally.
          </p>
        </div>
      </section>

      {/* Intro Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase">
                Our Mission
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
                Wellness rooted in <span className="text-green-600">nature</span>, proven by <span className="text-green-600">results.</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Weyis Flourish Global is a fast-growing wellness brand in Nigeria dedicated to helping people live healthier through the power of natural aloe-based products. We provide clean, effective, and affordable solutions.
              </p>
              <div className="flex items-center space-x-6 pt-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                  <i className="fa-solid fa-users text-2xl"></i>
                </div>
                <div>
                  <p className="text-3xl font-black text-gray-900">823</p>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Clients Reviews</p>
                </div>
              </div>
            </div>

            {/* Premium Placeholder for Image */}
            <div className="relative">
              <div className="aspect-square bg-green-50 rounded-[4rem] flex items-center justify-center border-8 border-white shadow-2xl overflow-hidden group">
                <i className="fa-solid fa-leaf text-[12rem] text-green-100 transform transition-transform group-hover:scale-110"></i>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-green-900/5"></div>
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-green-50 max-w-[280px]">
                <p className="text-green-600 font-black text-xs uppercase mb-2">The Founder's Journey</p>
                <p className="text-gray-800 font-serif italic text-lg">"After struggling with hormonal imbalance and bloating, I found a better way."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="w-20 h-20 bg-green-600 rounded-3xl flex items-center justify-center mx-auto text-white text-3xl shadow-lg">
            <i className="fa-solid fa-heart-pulse"></i>
          </div>
          <h2 className="text-4xl font-serif font-bold text-gray-900">Personal Transformation</h2>
          <p className="text-xl text-gray-600 leading-relaxed font-light">
            Our story began with a real transformation. After struggling with <strong>hormonal imbalance, skin breakouts, and bloating</strong>, our founder turned to aloe and found a better way to live.
          </p>
          <p className="text-xl text-gray-600 leading-relaxed font-light">
            That journey inspired the creation of Weyis Flourish Global, now one of Nigeria’s top destinations for premium aloe drinks and supplements. Whether you’re looking to detox, lose weight, or simply nourish your body, you’re in the right place.
          </p>
        </div>
      </section>

      {/* Why Choose Us Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900">Why Choose Weyis Flourish Global?</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mt-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: '100% Original Aloe', icon: 'fa-certificate', desc: 'Premium, stabilized aloe-based products guaranteed for purity.' },
              { title: 'Nationwide Trusted Vendor', icon: 'fa-map-location-dot', desc: 'Serving Lagos, Abuja, Port Harcourt, Warri, Kano, and beyond.' },
              { title: 'Personalized Support', icon: 'fa-comments-dollar', desc: 'Exclusive access to our Glow Up community and Nigerian meal plans.' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all text-center group">
                <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <i className={`fa-solid ${item.icon} text-2xl text-green-600 group-hover:text-white`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Opportunity Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-serif font-bold leading-tight">Join Our Community & <span className="text-green-400 italic">Build a Legacy</span></h2>
              <p className="text-xl text-gray-400">Transform your life from the inside out while building a profitable business with no risk.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Earn extra income",
                  "Regain control of your time",
                  "Improve your health naturally",
                  "Build a business around your lifestyle",
                  "Help others and grow a legacy"
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center space-x-3 p-4 bg-white/5 rounded-2xl">
                    <i className="fa-solid fa-circle-check text-green-400"></i>
                    <span className="text-sm font-bold">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-8 space-y-4">
                <p className="text-green-400 font-black uppercase tracking-widest text-sm">Why Join Us?</p>
                <div className="grid grid-cols-1 gap-3">
                  <p className="flex items-center space-x-2 text-gray-300"><i className="fa-solid fa-check text-xs text-green-400"></i> <span>Real wellness products people actually need</span></p>
                  <p className="flex items-center space-x-2 text-gray-300"><i className="fa-solid fa-check text-xs text-green-400"></i> <span>Global business model with local mentorship</span></p>
                  <p className="flex items-center space-x-2 text-gray-300"><i className="fa-solid fa-check text-xs text-green-400"></i> <span>Flexible hours (part-time or full-time)</span></p>
                  <p className="flex items-center space-x-2 text-gray-300"><i className="fa-solid fa-check text-xs text-green-400"></i> <span>No prior experience needed - just passion</span></p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[4rem] p-12 text-gray-900 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <h3 className="text-3xl font-serif font-bold border-b border-gray-100 pb-6">The Opportunity</h3>
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-green-600"><i className="fa-solid fa-plane"></i></div>
                    <p className="font-medium">International travel programs and 5-star travel rewards.</p>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-green-600"><i className="fa-solid fa-car"></i></div>
                    <p className="font-medium">Car rewards and monthly bonuses.</p>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-green-600"><i className="fa-solid fa-seedling"></i></div>
                    <p className="font-medium">Profitable business with <strong>no startup capital</strong> or risk.</p>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-green-600"><i className="fa-solid fa-hand-holding-heart"></i></div>
                    <p className="font-medium">Willable, generational business model to help others succeed.</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
                <p className="text-green-700 font-bold mb-4">Weyis Flourish Global is the Opportunity You’ve Been Waiting For!</p>
                <a href={WHATSAPP_LINK} className="block w-full bg-green-600 text-white text-center py-5 rounded-2xl font-black text-lg hover:bg-green-700 transition-all shadow-lg active:scale-95">
                  Join hundreds transforming their lives today
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Nationwide CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="inline-block bg-red-100 text-red-600 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-10 animate-pulse">
            🚀 Ready to Begin? Only 9 Boxes Left This Week!
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8">Secure your product and training today.</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm font-bold text-gray-400 uppercase tracking-widest">
            <span>Lagos</span> <span className="text-green-300">|</span> 
            <span>Abuja</span> <span className="text-green-300">|</span> 
            <span>Warri</span> <span className="text-green-300">|</span> 
            <span>PH</span> <span className="text-green-300">|</span> 
            <span>Kano</span> <span className="text-green-300">|</span> 
            <span>Calabar</span> <span className="text-green-300">|</span> 
            <span>Ibadan</span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center">
             <a href={WHATSAPP_LINK} className="bg-green-600 text-white px-12 py-6 rounded-full text-xl font-black shadow-xl hover:bg-green-700 transition-all flex items-center justify-center space-x-3">
                <span>Call or WhatsApp: 08039786807</span>
             </a>
          </div>
          
          <div className="mt-16 pt-16 border-t border-gray-100">
             <p className="text-2xl font-serif italic text-gray-400">Wellness. Wealth. Health.</p>
             <p className="text-green-600 font-black uppercase tracking-[0.4em] text-xs mt-4">Weyis Flourish Global</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
