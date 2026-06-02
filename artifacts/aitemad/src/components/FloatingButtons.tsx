import React from 'react';
import { SiWhatsapp } from 'react-icons/si';

export function FloatingButtons() {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/923255822254?text=Hello%20Aitemad%20Marketing!%20I%20would%20like%20to%20know%20more%20about%20your%20real%20estate%20projects."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <SiWhatsapp size={32} />
        <span className="absolute right-full mr-4 bg-white text-gray-900 text-sm py-1 px-3 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with an Expert
        </span>
      </a>

      {/* Sticky Consultation Button (Middle Right Edge) */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 z-40 hidden md:block">
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-primary text-white py-3 px-1 rounded-l-md shadow-lg hover:bg-primary/90 transition-colors"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          <span className="font-semibold tracking-wider text-sm uppercase py-2">Book Now</span>
        </button>
      </div>
    </>
  );
}