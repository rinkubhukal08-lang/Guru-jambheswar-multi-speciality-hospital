
import React, { useState, useContext } from 'react';
import { LanguageContext } from '../App';

interface NavbarProps {
  onBookClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const context = useContext(LanguageContext);

  if (!context) return null;
  const { lang, setLang, t } = context;

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Section */}
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-bold text-blue-900 tracking-tight flex items-center gap-2">
              <i className="fas fa-hospital-symbol text-red-600"></i>
              Guru Jambheshwar
            </span>
            <span className="text-[10px] md:text-xs font-semibold text-red-600 tracking-wider uppercase pl-8 -mt-1">
              Multispeciality Hospital, Agroha
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#services" className="text-gray-700 hover:text-blue-900 font-medium transition-colors text-sm lg:text-base">
              {lang === 'hi' ? 'सेवाएं' : 'Services'}
            </a>
            <a href="#facilities" className="text-gray-700 hover:text-blue-900 font-medium transition-colors text-sm lg:text-base">
              {lang === 'hi' ? 'सुविधाएं' : 'Facilities'}
            </a>
            <a href="#doctors" className="text-gray-700 hover:text-blue-900 font-medium transition-colors text-sm lg:text-base">
              {lang === 'hi' ? 'डॉक्टर' : 'Our Doctors'}
            </a>
            
            <div className="flex items-center gap-4 bg-gray-50 p-1 rounded-full border">
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'en' ? 'bg-blue-900 text-white shadow-sm' : 'text-gray-500'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('hi')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${lang === 'hi' ? 'bg-red-600 text-white shadow-sm' : 'text-gray-500'}`}
              >
                हिंदी
              </button>
            </div>

            <div className="flex items-center gap-4">
              <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-2 text-blue-900 font-bold border-r pr-4 border-gray-200">
                <i className="fas fa-phone-alt text-red-600"></i>
                <span className="hidden lg:inline">Emergency: 24/7</span>
              </a>
              <button 
                onClick={onBookClick}
                className="bg-red-600 hover:bg-red-700 text-white px-5 lg:px-6 py-2.5 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-md text-sm lg:text-base"
              >
                {t('book_now')}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="bg-gray-100 px-3 py-1 rounded-lg text-xs font-bold text-blue-900 border border-blue-200"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-900 p-2"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">
              {lang === 'hi' ? 'सेवाएं' : 'Services'}
            </a>
            <a href="#facilities" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">
              {lang === 'hi' ? 'सुविधाएं' : 'Facilities'}
            </a>
            <a href="#doctors" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md">
              {lang === 'hi' ? 'हमारे डॉक्टर' : 'Our Doctors'}
            </a>
            <div className="pt-4 space-y-3">
              <button 
                onClick={() => { onBookClick(); setIsOpen(false); }}
                className="w-full bg-blue-900 text-white px-6 py-3 rounded-xl font-bold shadow-lg"
              >
                {t('book_now')}
              </button>
              <a 
                href="tel:+91XXXXXXXXXX" 
                className="w-full flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg"
              >
                <i className="fas fa-phone-alt"></i> {t('call_emergency')}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
