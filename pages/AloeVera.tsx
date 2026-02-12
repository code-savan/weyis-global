
import React from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

const AloeVera: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 bg-green-50 overflow-hidden border-b border-green-100">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-green-100/30 rounded-l-full -z-0"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-8">
            <span className="inline-block bg-white text-green-700 px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase shadow-sm">
              🌱 Natural Reset
            </span>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-gray-900 leading-tight">
              Detox, glow, and feel your best <span className="text-green-600 italic underline decoration-green-200">the aloe way.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-light">
              Your Wealth & Wellness Journey Starts Here. Real results, natural products, and support that doesn’t quit.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <a href={WHATSAPP_LINK} className="bg-green-600 text-white px-10 py-5 rounded-full text-lg font-black shadow-xl hover:bg-green-700 transition-all flex items-center justify-center space-x-3">
                <span>Start Your Reset</span>
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Aloe? Why Now? */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
                🌱 Why Aloe? <br />Why Now?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                With today’s stress, fast food culture, and digestive issues, your body is begging for a reset. Did you know aloe vera can help:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: 'fa-leaf', text: 'Boost digestion' },
                  { icon: 'fa-sparkles', text: 'Clear up your skin' },
                  { icon: 'fa-bolt', text: 'Increase natural energy' },
                  { icon: 'fa-fire', text: 'Burn excess fat' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 p-5 bg-green-50 rounded-2xl border border-green-100/50">
                    <i className={`fa-solid ${item.icon} text-green-600 text-xl`}></i>
                    <span className="font-bold text-gray-800">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-green-600 rounded-[4rem] flex flex-col items-center justify-center p-12 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-droplet text-9xl"></i>
                </div>
                <h3 className="text-3xl font-serif font-bold mb-6 text-center">Transform Your Body in 9 Days</h3>
                <p className="text-green-100 text-lg text-center mb-8 font-light">C9 is the clean break your body has been waiting for. Reset your metabolism and kickstart your fitness journey.</p>
                <Link to="/shop" className="bg-white text-green-700 px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm shadow-xl hover:bg-green-50 transition-all">
                  See C9 Program
                </Link>
              </div>
              {/* Urgency Badge */}
              <div className="absolute -bottom-8 -right-8 bg-red-500 text-white p-8 rounded-3xl shadow-2xl border-4 border-white animate-bounce-slow">
                <p className="font-black text-2xl">Only 9 Packs Left!</p>
                <p className="text-xs uppercase tracking-widest opacity-80 mt-1">Lagos Availability Only</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details: C9 */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[4rem] p-10 md:p-20 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-green-600 font-black text-sm uppercase tracking-widest mb-4 block">✨ Introducing Bestseller</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8">Forever Clean 9 (C9)</h2>
              <p className="text-lg text-gray-500 mb-10 leading-relaxed">
                C9 is a 9-day detox and wellness program that resets your metabolism, kickstarts fat loss, and helps you feel amazing. It includes Aloe Vera Gel, fiber, protein shakes, and natural supplements.
              </p>
              <div className="space-y-4">
                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Perfect For:</h4>
                <div className="flex flex-wrap gap-3">
                  {['Brides-to-be', 'Post-moms', 'Working women', 'Fitness restarts', 'Resetting Sluggishness'].map((tag, i) => (
                    <span key={i} className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-xs font-bold">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
                <h4 className="text-xl font-bold text-green-800 mb-4 flex items-center space-x-2">
                  <i className="fa-solid fa-gift"></i>
                  <span>Limited Offer Just for You!</span>
                </h4>
                <p className="text-green-700 mb-6 font-medium">
                  We’re offering <strong>5% off</strong> your next order if you order now and complete your 9-day journey with us.
                </p>
                <div className="flex items-center space-x-3 text-sm text-green-600 font-bold bg-white p-4 rounded-xl shadow-sm">
                  <i className="fa-solid fa-circle-check"></i>
                  <span>FREE 9-Day Nigerian Meal Plan Included!</span>
                </div>
              </div>
              <a href={WHATSAPP_LINK} className="block w-full bg-gray-900 text-white text-center py-6 rounded-2xl font-black text-xl hover:bg-green-600 transition-all shadow-xl">
                Claim Pack & Discount
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900">💚 What We Promise</h2>
            <p className="text-gray-500 font-medium mt-2">100% Nigerian-friendly. Woman-led. Results-backed.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Reset Your Body', desc: 'Detox naturally with our premium aloe-based systems that cleanse without starvation.', icon: 'fa-rotate-left' },
              { title: 'Nourish with Nature', desc: 'Our Forever products are made with organic aloe vera, harvested with care and backed by science.', icon: 'fa-leaf' },
              { title: 'Support You 100%', desc: 'Join our Glow Up Group and get daily tips, motivation, and Nigerian meal plans.', icon: 'fa-users-line' }
            ].map((promise, i) => (
              <div key={i} className="text-center space-y-6">
                <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl">
                  <i className={`fa-solid ${promise.icon}`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{promise.title}</h3>
                <p className="text-gray-600 leading-relaxed">{promise.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works & Why Join */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-serif font-bold">How It Works</h2>
                <p className="text-gray-400 text-lg">3 Easy Steps to Transformation</p>
              </div>
              <div className="space-y-10">
                {[
                  { step: '01', title: 'ORDER', desc: 'Order your Forever Aloe or C9 pack via WhatsApp or call.' },
                  { step: '02', title: 'JOIN COMMUNITY', desc: 'Get added to our support group and receive your meal plan and wellness guide.' },
                  { step: '03', title: 'TRANSFORM', desc: 'Start your 9-day journey with daily check-ins and expert support.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6">
                    <span className="text-3xl font-black text-green-400 opacity-50">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2 uppercase tracking-widest">{item.title}</h4>
                      <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-[3rem] p-12 border border-white/10 space-y-8">
              <h2 className="text-3xl font-serif font-bold">Why Join Weyis Flourish Global?</h2>
              <p className="text-gray-400 leading-relaxed">
                We're more than sellers, we're your wellness partners. We guide, support, and celebrate every step of your glow-up journey.
              </p>
              <ul className="space-y-4">
                {[
                  "Nigerian-focused wellness approach",
                  "Woman-led and empowerment driven",
                  "Real results with science-backed products",
                  "Access to exclusive Glow Up support community",
                  "Daily motivation and real-time guidance"
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <i className="fa-solid fa-check-circle text-green-400"></i>
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Critical Urgency Banner */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-8 text-white">
          <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-black uppercase tracking-widest text-sm mb-4">
            ⏰ Order Now - Time is Running Out
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold">First Come, First Glow!</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-8">
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <p className="text-lg font-bold">⚠️ Only 9 C9 packs available in Lagos.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <p className="text-lg font-bold">⚠️ WhatsApp group opens in 48 hours.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
              <p className="text-lg font-bold">⚠️ Seats saved only after payment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
            Ready to Begin? <br />Claim your starter pack now.
          </h2>
          <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
            Don’t let someone else grab the last one. This glow-up is yours. Grab it!
          </p>
          <div className="flex flex-col items-center space-y-6">
            <a href={WHATSAPP_LINK} className="bg-green-600 text-white px-12 py-6 rounded-full text-2xl font-black shadow-2xl hover:bg-green-700 transition-all active:scale-95 flex items-center space-x-4">
              <i className="fa-brands fa-whatsapp text-3xl"></i>
              <span>WhatsApp: 08039786807</span>
            </a>
            <p className="text-xs font-black uppercase tracking-[0.4em] text-gray-400">Weyis Flourish Global</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AloeVera;
