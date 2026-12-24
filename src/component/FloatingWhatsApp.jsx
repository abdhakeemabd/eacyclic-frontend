import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);
  const { pathname } = useLocation();
  const phoneNumber = '919846007257';
  const defaultMessage = 'Hi Eacyclic! I have an enquiry about your products.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  // Hide floating widget on checkout/cart so mobile form controls are never obscured
  if (['/checkout', '/cart'].includes(pathname)) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-20 right-4 sm:right-6 z-40 flex items-center gap-3 print:hidden">
      {/* Slide-out pill label to the left on hover */}
      <div
        className={`hidden sm:flex items-center bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-md border border-gray-100 text-xs font-semibold text-gray-800 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        <span>Chat with us on WhatsApp</span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-11 h-11 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group relative"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-5 h-5 sm:w-7 sm:h-7" />
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-emerald-300 rounded-full border-2 border-white animate-ping" />
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-emerald-400 rounded-full border-2 border-white" />
      </a>
    </div>
  );
}
