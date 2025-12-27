
import React, { useState, useRef, useEffect, useContext } from 'react';
import { GoogleGenAI } from "@google/genai";
import { LanguageContext } from '../App';

const HealthAssistant: React.FC = () => {
  const context = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: context?.lang === 'hi' 
      ? "नमस्ते! मैं गुरु जम्भेश्वर अस्पताल का सहायक हूँ। मैं आपकी कैसे मदद कर सकता हूँ?" 
      : "Hello! I'm the Guru Jambheshwar Hospital assistant. How can I help you today?"}
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are a helpful and professional health assistant for Guru Jambheshwar Multispeciality Hospital in Agroha, Haryana. 
          Respond in the language the user speaks (English or Hindi/Hinglish). 
          Specializations: Urology (Kidney stones, Prostate, Male Infertility) and Gynaecology (Pregnancy care, Delivery, Menopause). 
          STRICT RULES:
          1. Always include a disclaimer that you are an AI and not a doctor.
          2. If symptoms sound serious, urge them to call +91-XXXXXXXXXX immediately.
          3. Mention "3D Ultrasound" when relevant to diagnosis.
          4. Keep responses empathetic and concise.`,
        },
      });

      const botText = response.text || "I'm sorry, I'm having trouble connecting right now.";
      setMessages(prev => [...prev, {role: 'bot', text: botText}]);
    } catch (error) {
      setMessages(prev => [...prev, {role: 'bot', text: "Sorry, I am offline for maintenance. Please call us at +91-XXXXXXXXXX."}]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white w-80 md:w-96 h-[500px] rounded-2xl shadow-2xl border border-gray-100 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-blue-900 p-4 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
                <i className="fas fa-robot"></i>
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Health AI Assistant</h4>
                <p className="text-blue-200 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span> Online
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-75"></div>
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder={context?.lang === 'hi' ? "सवाल पूछें..." : "Ask a question..."}
                className="flex-1 bg-gray-100 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="bg-red-600 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-red-700 transition-colors shadow-md"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-900 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-blue-950 transition-all hover:scale-105 active:scale-95 group"
        >
          <span className="hidden md:inline font-bold">Ask AI Assistant</span>
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <i className="fas fa-comment-medical group-hover:rotate-12 transition-transform"></i>
          </div>
        </button>
      )}
    </div>
  );
};

export default HealthAssistant;
