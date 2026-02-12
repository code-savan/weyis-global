
import React, { useState } from 'react';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');
    setTimeout(() => {
      setStatus('Success! We will get back to you shortly.');
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block bg-green-50 text-green-700 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              Connect With Us
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6">Get In Touch</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
              You don't have to wait for a promo to get a discount. Become a preferred customer today.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            {/* Info Column */}
            <div className="space-y-12">
              <div className="bg-green-50 p-12 rounded-[3rem] border border-green-100 shadow-sm">
                <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6 italic">5% Discount Program</h3>
                <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                  Get an initial <strong>5% discount</strong> to experience the best Forever products every time you buy! Join our community of wellness enthusiasts.
                </p>
                <div className="space-y-8">
                   <div className="flex items-start space-x-6 group">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-green-600 shadow-sm group-hover:bg-green-600 group-hover:text-white transition-all"><i className="fa-solid fa-location-dot text-xl"></i></div>
                      <div>
                         <p className="font-black text-gray-900 uppercase tracking-widest text-xs mb-1">Our Location</p>
                         <p className="text-gray-500 font-medium">Wildot Plaza, Utako Abuja, Nigeria</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-6 group">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-green-600 shadow-sm group-hover:bg-green-600 group-hover:text-white transition-all"><i className="fa-solid fa-phone text-xl"></i></div>
                      <div>
                         <p className="font-black text-gray-900 uppercase tracking-widest text-xs mb-1">Call/WhatsApp</p>
                         <p className="text-gray-500 font-medium">{WHATSAPP_NUMBER}</p>
                      </div>
                   </div>
                   <div className="flex items-start space-x-6 group">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-green-600 shadow-sm group-hover:bg-green-600 group-hover:text-white transition-all"><i className="fa-solid fa-envelope text-xl"></i></div>
                      <div>
                         <p className="font-black text-gray-900 uppercase tracking-widest text-xs mb-1">Email Support</p>
                         <p className="text-gray-500 font-medium">info@weyisflourishglobal.com</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Disclaimer Box */}
              <div className="bg-gray-900 p-10 rounded-[3rem] text-white space-y-6">
                 <h4 className="text-xs font-black uppercase tracking-[0.4em] text-green-400">NAFDAC Compliance</h4>
                 <p className="text-gray-400 text-sm leading-relaxed italic">
                    Forever products are registered by NAFDAC as dietary supplements and are not intended to diagnose, treat, cure, or prevent any disease. Individual results vary. Conduct a patch test for cosmetic sensitivity.
                 </p>
              </div>
            </div>

            {/* Form Column */}
            <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-2xl border border-gray-50">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Phone</label>
                    <input required type="tel" placeholder="0803..." className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</label>
                  <input required type="email" placeholder="hello@example.com" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Interest</label>
                  <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium">
                     <option>Forever Clean 9 (C9)</option>
                     <option>Aloe Vera Gel Routine</option>
                     <option>Business Opportunity</option>
                     <option>WhatsApp Automation</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Message</label>
                  <textarea required rows={4} placeholder="How can we help you flourish?" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium resize-none"></textarea>
                </div>
                
                <div className="flex items-center space-x-4 p-5 bg-green-50 rounded-2xl border border-green-100">
                   <input type="checkbox" id="preferred" className="w-6 h-6 rounded-lg accent-green-600 border-green-200" />
                   <label htmlFor="preferred" className="text-sm font-bold text-green-800 cursor-pointer select-none leading-snug">
                      I want to become a Preferred Customer for 5% off my orders.
                   </label>
                </div>

                <button type="submit" className="w-full bg-green-600 text-white py-6 rounded-2xl font-black text-lg hover:bg-green-700 transition-all shadow-xl shadow-green-100 active:scale-[0.98] flex items-center justify-center space-x-3 group">
                  <span>{status ? status : 'Send Message'}</span>
                  {!status && <i className="fa-solid fa-paper-plane text-sm transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"></i>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
