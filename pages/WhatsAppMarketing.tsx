
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const WhatsAppMarketing: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-green-800 to-green-950 py-32 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.3em] mb-10 animate-pulse">
            Enterprise Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight italic">Campaign <span className="text-green-400">Automation</span></h1>
          <p className="text-xl md:text-2xl text-green-50/80 font-light leading-relaxed mb-16 max-w-2xl mx-auto">
            Scale your wellness business with automated WhatsApp workflows. Engage leads and close sales while you focus on your vision.
          </p>
          <a href={WHATSAPP_LINK} className="bg-white text-green-900 px-14 py-6 rounded-full text-xl font-black hover:bg-green-50 transition-all shadow-2xl hover:scale-105 active:scale-95">
            Configure Your Campaign
          </a>
        </div>
      </section>

      {/* Modern Feature Grid (No Images) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
            {/* Strategy Column */}
            <div className="space-y-12">
              <div className="inline-block bg-green-50 text-green-700 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                Our Workflow
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">Precision <span className="text-green-600">Marketing</span></h2>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: "Platform Architecture", desc: "Professional Interakt account setup and configuration." },
                  { title: "Meta Verification", desc: "Expert assistance with Meta business verification." },
                  { title: "API Integration", desc: "Secure connection of Nigerian numbers to the WhatsApp API." },
                  { title: "Smart Templates", desc: "Conversion-optimized message templates and submissions." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6 p-6 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all group">
                    <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 text-white font-black group-hover:rotate-12 transition-transform">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stylized Visual Placeholder (Glassmorphism) */}
            <div className="relative h-[600px] flex items-center justify-center">
               <div className="absolute inset-0 bg-green-50 rounded-[4rem] -rotate-3"></div>
               <div className="relative w-full max-w-md bg-white/40 backdrop-blur-xl border border-white/60 p-12 rounded-[3rem] shadow-2xl space-y-8">
                  <div className="flex items-center space-x-4">
                     <div className="w-4 h-4 rounded-full bg-red-400"></div>
                     <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
                     <div className="w-4 h-4 rounded-full bg-green-400"></div>
                  </div>
                  <div className="space-y-4">
                     <div className="h-6 bg-gray-100 rounded-full w-3/4 animate-pulse"></div>
                     <div className="h-6 bg-gray-100 rounded-full w-full animate-pulse delay-75"></div>
                     <div className="h-40 bg-green-100/50 rounded-3xl flex items-center justify-center">
                        <i className="fa-solid fa-chart-line text-6xl text-green-200"></i>
                     </div>
                  </div>
                  <div className="pt-8 border-t border-gray-100 flex justify-between items-center">
                     <div className="text-2xl font-black text-gray-900">84% <span className="text-xs text-green-600 font-bold block uppercase tracking-widest">Open Rate</span></div>
                     <i className="fa-brands fa-whatsapp text-4xl text-green-500"></i>
                  </div>
               </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gray-900 rounded-[5rem] p-12 md:p-24 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5">
               <i className="fa-solid fa-rocket text-[20rem]"></i>
            </div>
            
            <div className="text-center mb-20 relative z-10">
              <h2 className="text-5xl font-serif font-bold mb-6 italic">Investment & Plans</h2>
              <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
              {/* Setup Card */}
              <div className="bg-white/5 backdrop-blur-md p-12 rounded-[3rem] border border-white/10 text-center hover:bg-white/10 transition-all">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-green-400 mb-8 block">Implementation</span>
                <h3 className="text-xl font-bold mb-4">Setup & Launch</h3>
                <div className="text-5xl font-black mb-8">₦300k</div>
                <ul className="text-sm text-gray-400 space-y-4 mb-10 text-left">
                  <li className="flex items-center space-x-3"><i className="fa-solid fa-check text-green-500"></i> <span>First campaign launch</span></li>
                  <li className="flex items-center space-x-3"><i className="fa-solid fa-check text-green-500"></i> <span>Dashboard training</span></li>
                  <li className="flex items-center space-x-3"><i className="fa-solid fa-check text-green-500"></i> <span>Workflow design</span></li>
                </ul>
                <a href={WHATSAPP_LINK} className="block w-full bg-green-600 py-5 rounded-2xl font-black hover:bg-green-500 transition-all">Request Setup</a>
              </div>

              {/* Recurring Card */}
              <div className="bg-green-600 p-12 rounded-[3rem] text-center shadow-2xl scale-105 relative z-20">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-white/60 mb-8 block">Platform Subscription</span>
                <h3 className="text-xl font-bold mb-4 text-white">Cloud Hosting</h3>
                <div className="text-5xl font-black mb-8">$58<span className="text-sm font-light">/mo</span></div>
                <p className="text-white/80 text-sm mb-12">Official Interakt Starter Plan for automated business workflows.</p>
                <div className="bg-white/10 p-5 rounded-2xl text-[10px] uppercase font-bold tracking-widest text-white/60">Paid directly to Interakt</div>
              </div>

              {/* Usage Card */}
              <div className="bg-white/5 backdrop-blur-md p-12 rounded-[3rem] border border-white/10 text-center hover:bg-white/10 transition-all">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-green-400 mb-8 block">Network Usage</span>
                <h3 className="text-xl font-bold mb-8">Message Rates</h3>
                <div className="space-y-4 w-full text-sm font-medium">
                   <div className="flex justify-between pb-3 border-b border-white/10"><span>Marketing</span><span className="text-green-400">$0.058</span></div>
                   <div className="flex justify-between pb-3 border-b border-white/10"><span>Utility</span><span className="text-green-400">$0.009</span></div>
                   <div className="flex justify-between pb-3 border-b border-white/10"><span>Auth</span><span className="text-green-400">$0.032</span></div>
                </div>
                <p className="mt-8 text-[10px] text-white/40 italic uppercase tracking-widest">Pricing per 24-hour window</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatsAppMarketing;
