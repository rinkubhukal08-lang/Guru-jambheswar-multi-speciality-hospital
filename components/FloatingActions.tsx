
import React from 'react';

interface FloatingActionsProps {
  onBookClick: () => void;
}

const FloatingActions: React.FC<FloatingActionsProps> = ({ onBookClick }) => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40 md:hidden">
      <a 
        href="tel:+91XXXXXXXXXX" 
        className="w-14 h-14 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl animate-bounce"
      >
        <i className="fas fa-phone-alt text-xl"></i>
      </a>
      <button 
        onClick={onBookClick}
        className="w-14 h-14 bg-blue-900 text-white rounded-full flex items-center justify-center shadow-2xl"
      >
        <i className="fas fa-calendar-alt text-xl"></i>
      </button>
    </div>
  );
};

export default FloatingActions;
