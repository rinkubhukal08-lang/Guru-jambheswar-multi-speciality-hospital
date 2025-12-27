
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Hospital Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <i className="fas fa-hospital-symbol text-red-500"></i>
              Guru Jambheshwar
            </h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              A center of excellence in Agroha, providing specialized Urology and Gynaecology care with cutting-edge technology and human compassion.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-red-500">Quick Links</h4>
            <ul className="space-y-4 text-blue-100">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Medical Services</a></li>
              <li><a href="#doctors" className="hover:text-white transition-colors">Our Doctors</a></li>
              <li><a href="#facilities" className="hover:text-white transition-colors">Facilities</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Patient Portal</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-red-500">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-blue-100">
                <i className="fas fa-map-marker-alt text-red-500 mt-1"></i>
                <span>Agroha Dham Road, Opp. Medical College, Agroha (Haryana)</span>
              </li>
              <li className="flex gap-3 text-blue-100">
                <i className="fas fa-phone-alt text-red-500 mt-1"></i>
                <div>
                  <p>+91 99999 88888</p>
                  <p>+91 77777 66666</p>
                </div>
              </li>
              <li className="flex gap-3 text-blue-100">
                <i className="fas fa-envelope text-red-500 mt-1"></i>
                <span>contact@gjhospitalagroha.com</span>
              </li>
            </ul>
          </div>

          {/* Map / Emergency Tag */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-red-500">Our Location</h4>
            <div className="rounded-xl overflow-hidden h-40 bg-blue-900 flex items-center justify-center">
              {/* Simulated Map */}
              <div className="text-center p-4">
                <i className="fas fa-map-marked-alt text-4xl mb-2 opacity-50"></i>
                <p className="text-xs">Find us near Medical College, Agroha</p>
                <button className="mt-2 text-xs font-bold underline">Get Directions</button>
              </div>
            </div>
            <div className="mt-4 bg-red-600/20 border border-red-600 p-3 rounded-lg flex items-center gap-3">
              <i className="fas fa-ambulance text-red-500 animate-bounce"></i>
              <span className="text-xs font-bold">24/7 EMERGENCY READY</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-300">
          <p>© {new Date().getFullYear()} Guru Jambheshwar Multispeciality Hospital. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
