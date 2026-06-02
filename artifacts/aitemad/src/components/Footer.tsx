import React from 'react';
import { SiWhatsapp, SiFacebook } from 'react-icons/si';
import { Linkedin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-blue-100 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <img src="/logo-dark.jpeg" alt="Aitemad Marketing" className="h-14 w-auto bg-white rounded p-1 object-contain" />
            <p className="text-sm leading-relaxed">
              Invest Smart. Buy Better. Build Wealth With Confidence. We are your trusted partners in Pakistan's premium real estate market.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=100091963865645" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <SiFacebook size={20} />
              </a>
              <a href="https://www.linkedin.com/company/aitemad-marketing" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://wa.me/923255822254" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors">
                <SiWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Featured Projects', 'Buy Property', 'Sell Property', 'Investment Calculator', 'Blog'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().split(' ')[0]}`} className="hover:text-white transition-colors flex items-center">
                    <span className="mr-2 text-primary-dark">›</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-400 mr-3 mt-1">📍</span>
                <span>1/3C, 6 Block, PECHS Extension Block 6, Karachi 75400</span>
              </li>
              <li className="flex items-center">
                <span className="text-blue-400 mr-3">📞</span>
                <a href="tel:+923255822254" className="hover:text-white">0325 5822254</a>
              </li>
              <li className="flex items-center">
                <span className="text-blue-400 mr-3">✉️</span>
                <a href="mailto:info@aitemadmarketing.com" className="hover:text-white">info@aitemadmarketing.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe to receive latest property updates and market insights.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-blue-200/50 focus:outline-none focus:border-blue-400"
                required
              />
              <button type="submit" className="bg-white text-primary font-semibold rounded-lg px-4 py-3 hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {currentYear} Aitemad Marketing. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}