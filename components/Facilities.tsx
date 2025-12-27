
import React from 'react';

const Facilities: React.FC = () => {
  const items = [
    { title: "3D/4D Ultrasound", icon: "fa-wave-square", desc: "Advanced imaging with Color Doppler" },
    { title: "Modular OT", icon: "fa-procedures", desc: "Infection-free surgical environment" },
    { title: "ICU / HDU", icon: "fa-heartbeat", desc: "24/7 Critical care monitoring" },
    { title: "Digital X-Ray / ECG", icon: "fa-microchip", desc: "High precision digital diagnostics" },
    { title: "24/7 Pharmacy", icon: "fa-pills", desc: "Fully stocked in-house pharmacy" },
    { title: "Dr. Lal Path Lab", icon: "fa-vial", desc: "Reliable pathology collection centre" },
    { title: "Deluxe Rooms", icon: "fa-bed", desc: "Comfortable air-conditioned suites" },
    { title: "Emergency Care", icon: "fa-ambulance", desc: "24 Hours trauma & emergency unit" }
  ];

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
        <div className="text-left">
          <h2 className="text-blue-900 text-4xl font-bold mb-4">World Class Facilities</h2>
          <div className="w-24 h-1 bg-red-600 rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg">Infrastructure designed for precision and patient comfort.</p>
        </div>
        <div className="bg-red-50 p-4 rounded-2xl border border-red-100 hidden md:flex items-center gap-4">
          <div className="text-red-600 text-3xl">
            <i className="fas fa-clock"></i>
          </div>
          <div>
            <p className="text-xs uppercase font-bold text-red-600">Response Time</p>
            <p className="font-bold text-blue-900">24/7 Availability</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-red-100 transition-all flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-900 text-2xl mb-6 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
              <i className={`fas ${item.icon}`}></i>
            </div>
            <h4 className="text-lg font-bold text-blue-900 mb-2">{item.title}</h4>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Facilities;
