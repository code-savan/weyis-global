
import React from 'react';
import { Product, UserLocation } from '../types';
import { WHATSAPP_LINK } from '../constants';

interface ProductCardProps {
  product: Product;
  location: UserLocation | null;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, location }) => {
  const getPurchaseLink = () => {
    if (location === UserLocation.NIGERIA) {
      const message = encodeURIComponent(`Hello, I want to order ${product.name} from Weyis Flourish.`);
      return `${WHATSAPP_LINK}?text=${message}`;
    }
    return product.foreverUrl;
  };

  const formattedPrice = location === UserLocation.INTERNATIONAL 
    ? "Contact for Quote" 
    : `₦${product.price.toLocaleString()}`;

  const formattedOldPrice = product.oldPrice && location !== UserLocation.INTERNATIONAL
    ? `(${product.oldPrice.toLocaleString()})`
    : null;

  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full group">
      {/* Premium Blank State for Image */}
      <div className="relative overflow-hidden aspect-square bg-green-50 flex items-center justify-center p-12">
        <div className="text-green-100 transform transition-transform duration-700 group-hover:scale-125 group-hover:rotate-12">
            <i className="fa-solid fa-leaf text-8xl"></i>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
        <div className="absolute top-6 left-6">
          <span className="bg-white/80 backdrop-blur-md text-green-700 text-[10px] font-black px-4 py-2 rounded-full shadow-sm uppercase tracking-[0.2em]">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <div className="mb-6">
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">{product.name}</h3>
          <p className="text-sm text-gray-500 font-medium italic">{product.description}</p>
        </div>

        <div className="flex items-baseline space-x-3 mb-8">
          <span className="text-3xl font-black text-green-700 tracking-tighter">{formattedPrice}</span>
          {formattedOldPrice && (
            <span className="text-lg text-gray-300 line-through font-medium">{formattedOldPrice}</span>
          )}
        </div>

        <div className="space-y-4 mb-10 flex-grow">
          {product.benefits.map((benefit, i) => (
            <div key={i} className="flex items-start space-x-3 text-sm text-gray-600">
              <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="fa-solid fa-check text-[10px] text-green-600"></i>
              </div>
              <span className="leading-tight">{benefit}</span>
            </div>
          ))}
        </div>

        <a
          href={getPurchaseLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-gray-900 text-white py-5 rounded-2xl text-center font-bold hover:bg-green-600 transition-all shadow-lg active:scale-95 flex items-center justify-center space-x-3 group/btn"
        >
          <span>{location === UserLocation.NIGERIA ? 'Order on WhatsApp' : 'Buy Now'}</span>
          <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover/btn:translate-x-1"></i>
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
