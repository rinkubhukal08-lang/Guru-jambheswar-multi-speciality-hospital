
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const context = useContext(LanguageContext);
  if (!context) return null;
  const { lang, t } = context;

  return (
    <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 py-16 md:py-24 overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-700/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8 animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-600/30 px-4 py-1.5 rounded-full text-red-200 font-semibold text-sm uppercase tracking-wider">
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              {lang === 'hi' ? 'अग्रोहा में आधुनिक स्वास्थ्य सेवा' : 'Modern Healthcare in Agroha'}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              {t('hero_title')} <span className="text-red-500">{t('hero_subtitle')}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 max-w-xl leading-relaxed">
              {lang === 'hi' 
                ? "AIIMS और PGIMER के विशेषज्ञों के साथ 3D अल्ट्रासाउंड जैसी आधुनिक तकनीक का संगम। यहाँ स्वास्थ्य आपकी प्राथमिकता है।"
                : "Combining world-class expertise from AIIMS & PGIMER with advanced technology like 3D Ultrasound for precise diagnosis and compassionate care."}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={onBookClick}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-red-900/20 transition-all hover:translate-y-[-2px] active:translate-y-0"
              >
                {t('book_now')}
              </button>
              <a 
                href="#services" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all"
              >
                {lang === 'hi' ? 'सेवाएं देखें' : 'View Services'}
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-red-500 tracking-tight">3D/4D</span>
                <span className="text-sm text-blue-200">{lang === 'hi' ? 'आधुनिक अल्ट्रासाउंड' : 'Advanced Ultrasound'}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-red-500 tracking-tight">AIIMS</span>
                <span className="text-sm text-blue-200">{lang === 'hi' ? 'अनुभवी विशेषज्ञ' : 'Trained Specialists'}</span>
              </div>
              <div className="flex flex-col col-span-2 md:col-span-1">
                <span className="text-2xl font-bold text-red-500 tracking-tight">24/7</span>
                <span className="text-sm text-blue-200">{lang === 'hi' ? 'आपातकालीन सेवा' : 'Emergency & Pharmacy'}</span>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block animate-in fade-in zoom-in duration-1000">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border-8 border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Hospital Equipment" 
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
              
              {/* Feature Tags Overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
                <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg flex items-center gap-4">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                    <i className="fas fa-stethoscope"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">Advanced Urology</h4>
                    <p className="text-xs text-gray-600">{lang === 'hi' ? 'किडनी स्टोन और कैंसर का इलाज' : 'Kidney Stones & Cancer Care'}</p>
                  </div>
                </div>
                <div className="bg-red-600/95 backdrop-blur-sm p-4 rounded-xl shadow-lg flex items-center gap-4 text-white">
                  <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl">
                    <i className="fas fa-baby"></i>
                  </div>
                  <div>
                    <h4 className="font-bold">Maternity Care</h4>
                    <p className="text-xs text-red-100">{lang === 'hi' ? 'उच्च जोखिम गर्भावस्था इकाई' : 'High-Risk Pregnancy Unit'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
