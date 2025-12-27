
import React from 'react';

const Specializations: React.FC = () => {
  const specs = [
    {
      title: "Urology Care",
      subtitle: "मूत रोग विशेषज्ञ",
      icon: "fa-disease",
      color: "blue",
      items: ["Kidney Stone (PCNL/URS/RIRS)", "Prostate Surgery (TURP)", "Urological Cancers", "Male Infertility & Sexual Health", "Bladder Problems"],
      image: "https://picsum.photos/seed/urology/600/400"
    },
    {
      title: "Gynaecology & Obst.",
      subtitle: "स्त्री एवं प्रसूति रोग",
      icon: "fa-female",
      color: "red",
      items: ["Normal & Caesarean Delivery", "High-Risk Pregnancy Care", "Menopause Clinic", "Infertility (IVF Guidance)", "Family Planning Services"],
      image: "https://picsum.photos/seed/gynae/600/400"
    }
  ];

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-blue-900 text-4xl font-bold mb-4">Our Specializations</h2>
        <div className="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          Dedicated departments providing comprehensive diagnostic and therapeutic care with a patient-first approach.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {specs.map((spec, idx) => (
          <div key={idx} className="group bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 transition-all hover:shadow-2xl hover:-translate-y-2">
            <div className="relative h-64 overflow-hidden">
              <img src={spec.image} alt={spec.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className={`absolute inset-0 bg-gradient-to-t ${spec.color === 'blue' ? 'from-blue-900/80' : 'from-red-900/80'} to-transparent`}></div>
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-sm font-semibold opacity-90 block mb-1">{spec.subtitle}</span>
                <h3 className="text-3xl font-bold">{spec.title}</h3>
              </div>
            </div>
            
            <div className="p-8">
              <ul className="space-y-4">
                {spec.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <i className={`fas fa-check-circle ${spec.color === 'blue' ? 'text-blue-600' : 'text-red-600'}`}></i>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`mt-8 w-full py-4 rounded-xl font-bold transition-all border-2 ${
                spec.color === 'blue' 
                  ? 'border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white' 
                  : 'border-red-600 text-red-600 hover:bg-red-600 hover:text-white'
              }`}>
                Explore Department
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Specializations;
