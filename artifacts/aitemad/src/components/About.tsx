import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const Counter = ({ end, suffix = "", duration = 2 }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span className="font-bold text-4xl text-primary">{count}{suffix}</span>;
};

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-2">
              About Aitemad Marketing
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              A Legacy of Trust in Pakistan's Real Estate.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We are a premier Karachi-based real estate advisory firm dedicated to guiding investors and home-buyers through the complex property market. 
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to build long-term wealth for our clients by identifying high-yield opportunities, providing transparent legal guidance, and ensuring seamless transactions from discovery to possession.
            </p>
            
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              <div className="text-center sm:text-left">
                <Counter end={1000} suffix="+" />
                <p className="text-sm text-gray-500 font-medium mt-1">Happy Clients</p>
              </div>
              <div className="text-center sm:text-left">
                <Counter end={50} suffix="+" />
                <p className="text-sm text-gray-500 font-medium mt-1">Projects</p>
              </div>
              <div className="text-center sm:text-left">
                <Counter end={10} suffix="+" />
                <p className="text-sm text-gray-500 font-medium mt-1">Years Experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] max-w-lg mx-auto">
              <img 
                src="/about-office.png" 
                alt="Aitemad Marketing Office" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 rounded-xl shadow-xl max-w-xs border border-gray-100 hidden sm:block">
              <p className="font-heading font-semibold text-xl text-gray-900 leading-tight">
                "Our commitment is your peace of mind."
              </p>
              <div className="mt-4 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">A</div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Aitemad Leadership</p>
                  <p className="text-xs text-gray-500">Board of Directors</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}