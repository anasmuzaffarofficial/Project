import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Building2, Home, TrendingUp, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function Services() {
  const services = [
    {
      title: "Buy Property",
      description: "Find your dream home or commercial space from our curated portfolio of verified properties.",
      icon: Home,
      cta: "Find Properties",
      href: "/properties?purpose=Sale"
    },
    {
      title: "Sell Property",
      description: "List your property with us for maximum visibility and get the best market value securely.",
      icon: Building2,
      cta: "List Your Property",
      href: "/add-property"
    },
    {
      title: "Invest Property",
      description: "Strategic investment planning with high ROI potential for long-term wealth generation.",
      icon: TrendingUp,
      cta: "Explore Opportunities",
      href: "/properties?type=Investment"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Can We Help You?</h2>
          <p className="text-gray-600 text-lg">Comprehensive real estate solutions tailored to your specific goals and financial aspirations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
                <CardContent className="p-8 text-center sm:text-left flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 text-primary flex items-center justify-center mb-6 mx-auto sm:mx-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-8 flex-grow">{service.description}</p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-primary font-semibold group-hover:text-blue-700 transition-colors"
                  >
                    {service.cta} <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}