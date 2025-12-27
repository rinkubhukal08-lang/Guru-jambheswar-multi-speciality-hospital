
import React from 'react';

const Doctors: React.FC = () => {
  const doctors = [
    {
      name: "Dr. Kshitij Bishnoi",
      degree: "MBBS, M.S. (Gen. Surgery AIIMS), M.Ch. (Urology PGIMER)",
      specialty: "Consultant Urologist & Transplant Surgeon",
      desc: "Ex-Resident AIIMS Delhi & PGIMER Chandigarh. Expert in laser surgery for kidney stones and prostate.",
      img: "https://picsum.photos/seed/doctor1/400/500"
    },
    {
      name: "Dr. Sarita Bishnoi",
      degree: "MBBS, DGO (LHMC Delhi), DNB",
      specialty: "Obstetrics & Gynaecologist",
      desc: "Specialist in high-risk pregnancy, infertility, and laparoscopic gynaecological procedures.",
      img: "https://picsum.photos/seed/doctor2/400/500"
    },
    {
      name: "Dr. Suman Bishnoi",
      degree: "Director",
      specialty: "Administration & Patient Welfare",
      desc: "Leading the vision to provide affordable yet premium multispeciality care to the people of Haryana.",
      img: "https://picsum.photos/seed/doctor3/400/500"
    }
  ];

  return (
    <div className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 text-4xl font-bold mb-4">Meet Our Experts</h2>
          <div className="w-24 h-1 bg-red-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 text-lg">Highly qualified specialists from India's premier institutes (AIIMS, PGIMER, LHMC).</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <div key={idx} className="bg-gray-50 rounded-3xl p-6 shadow-sm border border-gray-100 hover:border-blue-200 transition-all text-center">
              <div className="relative mb-6 inline-block">
                <div className="w-48 h-48 mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-md">
                  <img src={doc.img} alt={doc.name} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
                  <i className="fas fa-user-md"></i>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-blue-900 mb-1">{doc.name}</h3>
              <p className="text-red-600 font-bold text-sm mb-4 uppercase tracking-wider">{doc.degree}</p>
              <p className="text-gray-800 font-semibold mb-3">{doc.specialty}</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">{doc.desc}</p>
              
              <div className="flex justify-center gap-4">
                <button className="text-blue-900 hover:text-red-600 transition-colors"><i className="fab fa-linkedin text-xl"></i></button>
                <button className="text-blue-900 hover:text-red-600 transition-colors"><i className="fas fa-envelope text-xl"></i></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
