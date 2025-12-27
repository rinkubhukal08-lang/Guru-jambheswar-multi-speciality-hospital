
import React, { useState } from 'react';

interface FormProps {
  isModal?: boolean;
  onSuccess?: () => void;
}

const AppointmentForm: React.FC<FormProps> = ({ isModal, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: 'Urology',
    date: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (onSuccess) setTimeout(onSuccess, 2000);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="p-12 text-center space-y-4">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-4xl">
          <i className="fas fa-check"></i>
        </div>
        <h3 className="text-2xl font-bold text-blue-900">Appointment Requested!</h3>
        <p className="text-gray-600">Hamara team aapse jaldi sampark karega.<br/>(Our team will contact you shortly.)</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-5 ${isModal ? '' : 'p-8 md:p-12'}`}>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Patient Name</label>
          <input 
            required
            type="text" 
            placeholder="e.g. Rahul Kumar"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Phone Number</label>
          <input 
            required
            type="tel" 
            placeholder="10 digit mobile number"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Department</label>
          <select 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          >
            <option>Urology (मूत रोग)</option>
            <option>Gynaecology (स्त्री रोग)</option>
            <option>3D Ultrasound / Diagnostics</option>
            <option>General Surgery</option>
            <option>Emergency / Others</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">Preferred Date</label>
          <input 
            required
            type="date" 
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-gray-700">Medical History / Message (Optional)</label>
        <textarea 
          placeholder="Briefly describe your symptoms..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className={`w-full bg-blue-900 hover:bg-blue-950 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
      >
        {loading ? (
          <i className="fas fa-spinner fa-spin"></i>
        ) : (
          <i className="fas fa-calendar-check"></i>
        )}
        {loading ? 'Submitting...' : 'Confirm Appointment'}
      </button>

      <p className="text-center text-xs text-gray-400 mt-4">
        By clicking confirm, you agree to visit the hospital at your selected time. For urgent cases, call our emergency line directly.
      </p>
    </form>
  );
};

export default AppointmentForm;
