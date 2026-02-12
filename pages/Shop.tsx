
import React, { useState } from 'react';
import { UserLocation } from '../types';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

interface ShopProps {
  location: UserLocation | null;
}

const Shop: React.FC<ShopProps> = ({ location }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = [
    'All', 
    'Drinks', 
    'Bee Products', 
    'Supplements', 
    'Weight Management', 
    'Skincare', 
    'Personal Care'
  ];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="animate-in fade-in duration-700 py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.3em] uppercase mb-6">
            Now Available
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6">Best Selling <span className="text-green-600 italic">Products</span></h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
            Premium wellness solutions rooted in nature, stabilized with care, and delivered across Nigeria.
          </p>
          
          {/* Location Badge */}
          {location && (
            <div className="mt-10 inline-flex items-center space-x-3 bg-gray-50 border border-gray-100 px-6 py-3 rounded-full text-xs text-gray-400 font-bold uppercase tracking-widest">
              <i className="fa-solid fa-location-dot text-green-600"></i>
              <span>Shipping to: <strong className="text-gray-900">{location === UserLocation.NIGERIA ? 'Nigeria' : 'International'}</strong></span>
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <div className="sticky top-24 z-40 bg-white/80 backdrop-blur-md py-4 mb-16 -mx-4 px-4 border-y border-gray-50">
          <div className="flex overflow-x-auto no-scrollbar justify-start md:justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-gray-900 text-white shadow-xl scale-105' 
                    : 'bg-white text-gray-400 hover:text-green-600 border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid - High Density */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} location={location} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-32">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-box-open text-gray-200 text-4xl"></i>
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-300">No products found in this category yet.</h3>
          </div>
        )}

        {/* Disclaimer Footer */}
        <div className="mt-32 p-12 bg-gray-50 rounded-[3rem] text-center max-w-4xl mx-auto">
           <h4 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400 mb-6">Product Disclaimer</h4>
           <p className="text-gray-500 text-sm italic leading-relaxed">
             Weyis Flourish products are registered dietary supplements and are not intended to diagnose, treat, cure, or prevent any disease. Individual results vary. Always consult your health care professional before starting any new dietary supplement program.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Shop;
