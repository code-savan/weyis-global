
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const WhatsAppMarketing: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-green-700 to-green-900 py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-sm font-bold mb-8 animate-pulse">
            Specialized Campaign Setup
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">WhatsApp Marketing Setup for <span className="text-green-300">Aloe Vera Gel Campaign</span></h1>
          <p className="text-xl text-green-50 font-light leading-relaxed mb-12">
            Automate your sales, engage your leads, and grow your wellness business using the power of WhatsApp Business API.
          </p>
          <a href={WHATSAPP_LINK} className="bg-white text-green-800 px-12 py-5 rounded-full text-xl font-bold hover:bg-green-50 transition-all shadow-2xl">Get Started Now</a>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8 border-l-8 border-green-600 pl-6">What We Do</h2>
              <div className="grid grid-cols-1 gap-6">
                {[
                  "Set up Interakt account",
                  "Assist with Meta business verification",
                  "Connect Nigerian phone number to WhatsApp Business API",
                  "Create and submit message templates",
                  "Import and segment contact list",
                  "Configure automated FAQ replies",
                  "Launch first WhatsApp broadcast",
                  "Provide dashboard walkthrough"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl hover:bg-green-50 transition-colors">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">{i+1}</div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img src="https://picsum.photos/seed/wa_setup/800/800" alt="Service" className="rounded-[3rem] shadow-2xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 items-center">
             <div>
              <img src="https://picsum.photos/seed/wa_get/800/800" alt="What You Get" className="rounded-[3rem] shadow-2xl" />
            </div>
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8 border-l-8 border-green-600 pl-6">What You Get</h2>
              <div className="grid grid-cols-1 gap-4">
                {[
                  "Fully configured WhatsApp Business account",
                  "Approved marketing templates",
                  "Segmented contact database",
                  "Automated support replies",
                  "Real-time analytics",
                  "First campaign launched",
                  "Optional monthly support"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-2xl">
                    <i className="fa-solid fa-circle-check text-green-600 text-xl"></i>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-gray-50 rounded-[4rem] p-12 md:p-24 shadow-sm border border-gray-100">
            <h2 className="text-5xl font-serif font-bold text-gray-900 text-center mb-16">Pricing & Plans</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Setup Fee */}
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-t-8 border-green-600 flex flex-col items-center text-center scale-105 relative z-10">
                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold uppercase mb-6 tracking-widest">Initial Cost</span>
                <h3 className="text-2xl font-bold mb-4">One-Time Setup Fee</h3>
                <div className="text-5xl font-black text-green-700 mb-6">₦300,000</div>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">Full configuration and first campaign launch included.</p>
                <a href={WHATSAPP_LINK} className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg">Start Setup</a>
              </div>

              {/* Monthly Cost */}
              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 flex flex-col items-center text-center">
                <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase mb-6 tracking-widest">Platform Fee</span>
                <h3 className="text-2xl font-bold mb-4">Monthly Platform Cost</h3>
                <div className="text-5xl font-black text-gray-900 mb-6">$58 <span className="text-lg font-normal text-gray-400">/mo</span></div>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">Interakt Starter Plan subscription fee.</p>
                <div className="w-full p-4 bg-gray-50 rounded-2xl text-xs text-gray-400 italic">Paid directly to the platform provider.</div>
              </div>

              {/* Usage Charges */}
              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 flex flex-col items-center text-center">
                <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-xs font-bold uppercase mb-6 tracking-widest">Usage Fee</span>
                <h3 className="text-2xl font-bold mb-8">Per Message Charges</h3>
                <div className="space-y-4 w-full">
                  <div className="flex justify-between items-center p-3 border-b border-gray-100">
                    <span className="font-bold text-gray-700">Marketing</span>
                    <span className="text-green-600 font-bold">$0.058</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border-b border-gray-100">
                    <span className="font-bold text-gray-700">Utility</span>
                    <span className="text-green-600 font-bold">$0.0093</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border-b border-gray-100">
                    <span className="font-bold text-gray-700">Authentication</span>
                    <span className="text-green-600 font-bold">$0.0322</span>
                  </div>
                </div>
                <p className="mt-8 text-xs text-gray-400">* First 1,000 messages free if eligible.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatsAppMarketing;
