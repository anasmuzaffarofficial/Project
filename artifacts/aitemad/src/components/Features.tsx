import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users2, Scale, LineChart, Briefcase, HeadphonesIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function Features() {
  const features = [
    {
      title: "Verified Opportunities",
      description: "We only market projects that pass our rigorous due diligence and legal checks.",
      icon: Shield
    },
    {
      title: "Property Experts",
      description: "Seasoned consultants with deep knowledge of Karachi's real estate dynamics.",
      icon: Users2
    },
    {
      title: "Legal Guidance",
      description: "Complete transparency and support for documentation, transfers, and compliance.",
      icon: Scale
    },
    {
      title: "Market Analysis",
      description: "Data-driven insights to help you buy at the right time and right price.",
      icon: LineChart
    },
    {
      title: "Investment Planning",
      description: "Custom portfolios tailored for maximum rental yield and capital appreciation.",
      icon: Briefcase
    },
    {
      title: "Dedicated Support",
      description: "From property hunting to final handover, we're with you every step of the way.",
      icon: HeadphonesIcon
    }
  ];

  return (
    <section className="py-24 bg-primary relative overflow-hidden text-white">
      {/* Decorative background element */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Aitemad</h2>
          <p className="text-blue-100 text-lg">We don't just sell properties; we build relationships based on trust, transparency, and results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm">
                <CardHeader>
                  <feature.icon className="w-10 h-10 text-blue-300 mb-4" />
                  <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-blue-100 text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}