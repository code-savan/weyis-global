
import React from 'react';
import { Link } from 'react-router-dom';
import { UserLocation } from '../types';
import { PRODUCTS, WHATSAPP_LINK, TESTIMONIALS } from '../constants';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  location: UserLocation | null;
}

const Home: React.FC<HomeProps> = ({ location }) => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-white pt-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-50 rounded-l-[10rem] -z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 text-center lg:text-left">
            <div>
              <span className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-5 py-2.5 rounded-full text-xs font-black tracking-widest uppercase mb-8 shadow-sm">
                <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                <span>#1 Wellness Brand</span>
              </span>
              <h1 className="text-5xl md:text-8xl font-serif font-bold text-gray-900 leading-[1.1] mb-8">
                Look better, <br />
                feel better, <br />
                live <span className="text-green-600 italic">lighter.</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                At Weyis Flourish Global, we believe true wellness begins from within. Naturally.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
              <Link
                to="/shop"
                className="bg-green-600 text-white px-12 py-6 rounded-full text-lg font-bold hover:bg-green-700 transition-all shadow-2xl hover:shadow-green-100 active:scale-95 flex items-center justify-center space-x-3"
              >
                <span>Shop Products</span>
                <i className="fa-solid fa-cart-shopping"></i>
              </Link>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                className="bg-gray-900 text-white px-12 py-6 rounded-full text-lg font-bold hover:bg-gray-800 transition-all flex items-center justify-center space-x-3"
              >
                <span>Chat on WhatsApp</span>
                <i className="fa-brands fa-whatsapp text-2xl"></i>
              </a>
            </div>

            <div className="flex items-center space-x-6 justify-center lg:justify-start pt-4">
              <div className="flex -space-x-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200"></div>
                ))}
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">823+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Client Reviews</p>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000">
             {/* Product Hero Badge */}
             <div className="absolute -top-10 -left-10 z-20 bg-white p-8 rounded-[2rem] shadow-2xl border border-green-100 max-w-[240px] animate-bounce-slow">
                <p className="text-green-600 font-black text-sm uppercase tracking-tighter mb-2">Limited Stock</p>
                <h4 className="text-2xl font-serif font-bold text-gray-900">Only 9 C9 Packs left in Lagos</h4>
                <div className="w-full bg-gray-100 h-2 mt-4 rounded-full overflow-hidden">
                   <div className="bg-red-500 w-[90%] h-full"></div>
                </div>
             </div>

            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border-8 border-green-50">
               <div className="aspect-[4/5] bg-green-100 flex items-center justify-center">
                  <i className="fa-solid fa-leaf text-9xl text-green-200"></i>
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 to-transparent"></div>
               <div className="absolute bottom-16 left-12 right-12 text-white">
                  <p className="text-4xl font-serif italic mb-4">"Your health is your greatest wealth."</p>
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80">Weyis Flourish Global Founder</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
           <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8 leading-tight">
              Founded by a professional career woman passionate about her wellness while pursuing her purpose and vision.
           </h2>
           <p className="text-xl text-gray-600 font-light leading-relaxed mb-12">
              Daily working in helping people believe they can have it all through their healthy habits, intentional lifestyle and wellness.
           </p>
           <div className="w-24 h-1 bg-green-600 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Why Aloe Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                 <span className="text-green-600 font-black text-sm uppercase tracking-[0.3em] mb-4 block">🌱 Why Aloe? Why Now?</span>
                 <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-8">Your body is <br /> begging for a <span className="text-green-600">reset.</span></h2>
                 <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                    With today’s stress, fast food culture, and digestive issues, your natural systems are overwhelmed.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                       { icon: 'fa-bolt', text: 'Increase natural energy' },
                       { icon: 'fa-sparkles', text: 'Clear up your skin' },
                       { icon: 'fa-fire', text: 'Burn excess fat' },
                       { icon: 'fa-gut', text: 'Boost digestion' }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center space-x-4 p-5 bg-green-50 rounded-2xl">
                          <i className={`fa-solid ${item.icon} text-green-600 text-xl`}></i>
                          <span className="font-bold text-gray-800">{item.text}</span>
                       </div>
                    ))}
                 </div>
              </div>
              <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-white relative">
                 <div className="absolute top-0 right-0 p-8">
                    <span className="text-6xl text-white/10 font-black italic">NEW</span>
                 </div>
                 <h3 className="text-3xl font-serif font-bold mb-6">Introducing Bestseller: Forever Clean 9 (C9)</h3>
                 <p className="text-green-100/80 mb-8 text-lg">
                    C9 is a 9-day detox and wellness program that resets your metabolism, kickstarts fat loss, and helps you feel amazing.
                 </p>
                 <ul className="space-y-4 mb-12">
                    <li className="flex items-center space-x-3">
                       <i className="fa-solid fa-check-circle text-green-400"></i>
                       <span>Includes Aloe Vera Gel & Protein Shakes</span>
                    </li>
                    <li className="flex items-center space-x-3">
                       <i className="fa-solid fa-check-circle text-green-400"></i>
                       <span>Resets metabolism in 9 days</span>
                    </li>
                    <li className="flex items-center space-x-3">
                       <i className="fa-solid fa-check-circle text-green-400"></i>
                       <span>Ideal for brides & fitness enthusiasts</span>
                    </li>
                 </ul>
                 <a href={WHATSAPP_LINK} className="inline-block bg-white text-gray-900 px-10 py-5 rounded-full font-black hover:bg-green-50 transition-all shadow-xl">Claim Your C9 Pack</a>
              </div>
           </div>
        </div>
      </section>

      {/* Promises */}
      <section className="py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-gray-900">Our Promise to You</h2>
              <p className="text-gray-500 mt-4">100% Nigerian-friendly, results-backed support.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                 { title: 'Reset Your Body', desc: 'Detox naturally with our premium systems that cleanse without starvation.', icon: 'fa-rotate' },
                 { title: 'Nourish with Nature', desc: 'Products made with organic aloe vera, harvested with care and backed by science.', icon: 'fa-leaf' },
                 { title: 'Support You 100%', desc: 'Join our Glow Up Group for daily tips, motivation, and Nigerian meal plans.', icon: 'fa-users' }
              ].map((promise, i) => (
                 <div key={i} className="bg-white p-10 rounded-[3rem] text-center border border-green-100 hover:shadow-2xl transition-all">
                    <div className="w-20 h-20 bg-green-600 rounded-3xl flex items-center justify-center mx-auto mb-8 text-white text-3xl shadow-lg shadow-green-200">
                       <i className={`fa-solid ${promise.icon}`}></i>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{promise.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{promise.desc}</p>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* Urgency CTA Section */}
      <section className="bg-red-500 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-white space-y-6 md:space-y-0">
           <div className="flex items-center space-x-4">
              <i className="fa-solid fa-clock text-4xl animate-pulse"></i>
              <div>
                 <p className="text-xl font-black uppercase tracking-widest">Limited Offer!</p>
                 <p className="font-bold opacity-90">Get 5% off + FREE Nigerian Meal Plan if you order now.</p>
              </div>
           </div>
           <a href={WHATSAPP_LINK} className="bg-white text-red-600 px-10 py-4 rounded-full font-black text-lg hover:bg-gray-100 transition-all shadow-xl">Claim Now (08039786807)</a>
        </div>
      </section>

      {/* Product List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">Best Selling Products</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} location={location} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-900 text-white rounded-t-[5rem]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
               <h2 className="text-5xl font-serif font-bold mb-4">How It Works</h2>
               <p className="text-gray-400 text-xl">3 Easy Steps to Your New Glow</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
               <div className="text-center space-y-6">
                  <div className="text-8xl font-black text-white/5 absolute -top-10 left-1/2 -translate-x-1/2">01</div>
                  <h3 className="text-2xl font-bold relative z-10">ORDER</h3>
                  <p className="text-gray-400 relative z-10">Select your Forever Aloe or C9 pack via WhatsApp or the shop.</p>
               </div>
               <div className="text-center space-y-6">
                  <div className="text-8xl font-black text-white/5 absolute -top-10 left-1/2 -translate-x-1/2">02</div>
                  <h3 className="text-2xl font-bold relative z-10">JOIN COMMUNITY</h3>
                  <p className="text-gray-400 relative z-10">Get added to our support group and receive your exclusive Nigerian meal plan.</p>
               </div>
               <div className="text-center space-y-6">
                  <div className="text-8xl font-black text-white/5 absolute -top-10 left-1/2 -translate-x-1/2">03</div>
                  <h3 className="text-2xl font-bold relative z-10">TRANSFORM</h3>
                  <p className="text-gray-400 relative z-10">Start your 9-day journey with daily check-ins, guides, and motivation.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
               <h2 className="text-5xl font-serif font-bold text-gray-900">What Our Clients Say!</h2>
               <div className="w-24 h-1 bg-green-600 mx-auto rounded-full mt-4"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {TESTIMONIALS.map((t, i) => (
                  <div key={i} className="bg-gray-50 p-10 rounded-[3rem] relative">
                     <i className="fa-solid fa-quote-left text-green-100 text-6xl absolute top-8 left-8 -z-0"></i>
                     <p className="text-xl text-gray-700 italic relative z-10 mb-8 leading-relaxed">"{t.text}"</p>
                     <div className="relative z-10">
                        <p className="font-bold text-gray-900">{t.name}</p>
                        <p className="text-sm text-green-600 font-bold uppercase tracking-widest">{t.role}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Final Urgency Header */}
      <section className="py-24 bg-green-600 text-white text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-500/50 to-transparent"></div>
         <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-5xl font-serif font-bold mb-10">Ready to Begin Your Glow-Up?</h2>
            <p className="text-xl text-green-50 mb-12">Only a few C9 boxes left in Lagos. Don’t let someone else grab the last one. This glow-up is yours. Grab it!</p>
            <a href={WHATSAPP_LINK} className="bg-white text-green-700 px-12 py-6 rounded-full text-2xl font-black shadow-2xl hover:bg-gray-100 transition-all active:scale-95">First Come, First Glow!</a>
         </div>
      </section>
    </div>
  );
};

export default Home;
