
import React from 'react';
import { UserLocation } from '../types';

interface LocationModalProps {
  onSelect: (location: UserLocation) => void;
}

const LocationModal: React.FC<LocationModalProps> = ({ onSelect }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center animate-in zoom-in-95 duration-300">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-location-dot text-green-600 text-3xl"></i>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Weyis Flourish</h2>
        <p className="text-gray-600 mb-8">Please select your location to help us provide you with the best shopping experience and accurate pricing.</p>
        
        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={() => onSelect(UserLocation.NIGERIA)}
            className="flex items-center justify-between p-4 rounded-2xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition-all group"
          >
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🇳🇬</span>
              <span className="font-semibold text-gray-800 group-hover:text-green-700">Nigeria</span>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-400 group-hover:text-green-600"></i>
          </button>
          
          <button
            onClick={() => onSelect(UserLocation.INTERNATIONAL)}
            className="flex items-center justify-between p-4 rounded-2xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition-all group"
          >
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🌍</span>
              <span className="font-semibold text-gray-800 group-hover:text-green-700">Outside Nigeria</span>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-400 group-hover:text-green-600"></i>
          </button>
        </div>
        
        <p className="mt-8 text-xs text-gray-400 italic">
          You can always change your location settings later.
        </p>
      </div>
    </div>
  );
};

export default LocationModal;
