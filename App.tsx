
import React, { useState, useEffect, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Specializations from './components/Specializations';
import Doctors from './components/Doctors';
import Facilities from './components/Facilities';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HealthAssistant from './components/HealthAssistant';

// Language Context for easy toggling across the app
type Language = 'en' | 'hi';
interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    hero_title: "Agroha's Centre of Excellence",
    hero_subtitle: "Urology & Gynaecology",
    book_now: "Book Appointment",
    call_emergency: "Call Emergency",
    specializations: "Our Specializations",
    doctors: "Meet Our Experts",
    facilities: "World Class Facilities",
    distance_checking: "Checking your distance...",
    distance_near: "You are just {dist} km away from us!",
    distance_far: "Providing care for all of Haryana. We are {dist} km from you."
  },
  hi: {
    hero_title: "अग्रोहा का उत्कृष्टता केंद्र",
    hero_subtitle: "मूत्र रोग और स्त्री रोग",
    book_now: "अपॉइंटमेंट बुक करें",
    call_emergency: "आपातकालीन कॉल",
    specializations: "हमारी विशेषज्ञताएं",
    doctors: "हमारे विशेषज्ञों से मिलें",
    facilities: "विश्व स्तरीय सुविधाएं",
    distance_checking: "आपकी दूरी की जांच की जा रही है...",
    distance_near: "आप हमसे केवल {dist} किमी दूर हैं!",
    distance_far: "पूरे हरियाणा के लिए देखभाल। हम आपसे {dist} किमी दूर हैं।"
  }
};

export const LanguageContext = createContext<LanguageContextType | null>(null);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [userDistance, setUserDistance] = useState<number | null>(null);

  const t = (key: string) => translations[lang][key] || key;

  const toggleAppointmentModal = () => {
    setIsAppointmentModalOpen(!isAppointmentModalOpen);
  };

  // Hospital Coordinates (Agroha)
  const HOSPITAL_COORDS = { lat: 29.3400, lng: 75.6100 };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const R = 6371; // km
        const dLat = (position.coords.latitude - HOSPITAL_COORDS.lat) * Math.PI / 180;
        const dLon = (position.coords.longitude - HOSPITAL_COORDS.lng) * Math.PI / 180;
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(HOSPITAL_COORDS.lat * Math.PI / 180) * Math.cos(position.coords.latitude * Math.PI / 180) * 
          Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        setUserDistance(Math.round(R * c));
      }, (err) => console.log("Geolocation error", err));
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="relative min-h-screen">
        <Navbar onBookClick={toggleAppointmentModal} />
        
        {userDistance !== null && (
          <div className="bg-red-600 text-white text-center py-2 text-sm font-medium animate-in fade-in slide-in-from-top duration-500">
            <i className="fas fa-map-marker-alt mr-2"></i>
            {userDistance < 20 
              ? t('distance_near').replace('{dist}', userDistance.toString())
              : t('distance_far').replace('{dist}', userDistance.toString())
            }
          </div>
        )}

        <main>
          <Hero onBookClick={toggleAppointmentModal} />
          
          <section id="services" className="scroll-mt-20">
            <Specializations />
          </section>

          <section id="facilities" className="bg-gray-50 scroll-mt-20">
            <Facilities />
          </section>

          <section id="doctors" className="scroll-mt-20">
            <Doctors />
          </section>

          <section id="appointment-section" className="bg-blue-900 py-20 px-4 scroll-mt-20">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {lang === 'en' ? 'Book Your Consultation' : 'अपना परामर्श बुक करें'}
              </h2>
              <p className="text-blue-100 text-lg">
                {lang === 'en' 
                  ? "Agroha's most trusted healthcare experts are just a click away." 
                  : "अग्रोहा के सबसे भरोसेमंद स्वास्थ्य विशेषज्ञ अब बस एक क्लिक दूर हैं।"}
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
              <AppointmentForm isModal={false} />
            </div>
          </section>
        </main>

        <Footer />
        <HealthAssistant />
        
        {isAppointmentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in duration-300">
              <button 
                onClick={toggleAppointmentModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-red-600 transition-colors"
              >
                <i className="fas fa-times text-2xl"></i>
              </button>
              <h2 className="text-2xl font-bold text-blue-900 mb-6 pr-8">
                {lang === 'en' ? 'Book Appointment' : 'अपॉइंटमेंट बुक करें'}
              </h2>
              <AppointmentForm isModal={true} onSuccess={() => setIsAppointmentModalOpen(false)} />
            </div>
          </div>
        )}

        <FloatingActions onBookClick={toggleAppointmentModal} />
      </div>
    </LanguageContext.Provider>
  );
};

export default App;
