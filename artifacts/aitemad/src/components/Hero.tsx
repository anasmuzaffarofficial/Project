import React from 'react';
import { motion } from 'framer-motion';
import { SiWhatsapp } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { CheckCircle, ShieldCheck, Users, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-bg.png)',
          backgroundAttachment: 'fixed', // Parallax effect
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-primary/90 to-primary-dark/80 mix-blend-multiply" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight font-heading">
            Invest Smart. Buy Better. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">Build Wealth With Confidence.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-light leading-relaxed">
            Helping investors, buyers, and sellers make profitable real estate decisions through expert advisory and premium opportunities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-gray-100 text-base h-14 px-8" asChild>
              <a href="#contact">Book Free Consultation</a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10 text-base h-14 px-8" asChild>
              <a href="https://wa.me/923255822254" target="_blank" rel="noopener noreferrer">
                <SiWhatsapp className="mr-2 text-[#25D366]" size={20} />
                WhatsApp Expert
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="absolute bottom-10 left-0 w-full"
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4 md:gap-12 opacity-80">
              {[
                { icon: Users, text: "1000+ Happy Clients" },
                { icon: ShieldCheck, text: "Verified Projects" },
                { icon: CheckCircle, text: "Professional Advisors" },
                { icon: MapPin, text: "Karachi-Based Team" }
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center text-white space-x-2 bg-black/20 rounded-full px-4 py-2 backdrop-blur-sm border border-white/10">
                  <badge.icon size={16} className="text-blue-300" />
                  <span className="text-sm font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}