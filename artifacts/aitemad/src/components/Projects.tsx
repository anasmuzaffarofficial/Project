import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const projectsData = [
  {
    id: 1,
    name: "Marina Bay Residences",
    location: "DHA Phase 8, Karachi",
    category: "Residential",
    image: "/project-1.png",
    roi: "High ROI",
    status: "Under Construction",
    paymentPlan: "4 Years Plan"
  },
  {
    id: 2,
    name: "Business Hub Tower",
    location: "Shahrah-e-Faisal, Karachi",
    category: "Commercial",
    image: "/project-2.png",
    roi: "10% Annual Yield",
    status: "Ready Possession",
    paymentPlan: "Lump Sum"
  },
  {
    id: 3,
    name: "Green Valley Villas",
    location: "Bahria Town, Karachi",
    category: "Residential",
    image: "/project-3.png",
    roi: "Premium Living",
    status: "Ready to Move",
    paymentPlan: "Easy Installments"
  },
  {
    id: 4,
    name: "Pearl Heights",
    location: "Clifton, Karachi",
    category: "Investment",
    image: "/project-4.png",
    roi: "Fast Appreciation",
    status: "Pre-Launch",
    paymentPlan: "3 Years Plan"
  },
  {
    id: 5,
    name: "Emaar Coral Villas",
    location: "DHA Phase 8 Ext, Karachi",
    category: "Residential",
    image: "/project-5.png",
    roi: "Luxury Segment",
    status: "Completed",
    paymentPlan: "Cash/Bank Finance"
  },
  {
    id: 6,
    name: "Clifton Commercial Plaza",
    location: "Clifton Block 4, Karachi",
    category: "Commercial",
    image: "/project-6.png",
    roi: "Guaranteed Rent",
    status: "Nearing Completion",
    paymentPlan: "2 Years Plan"
  }
];

export function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter || (filter === 'Ready Possession' && p.status.includes('Ready')));

  const tabs = ['All', 'Residential', 'Commercial', 'Investment', 'Ready Possession'];

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-gray-600 text-lg">Explore our handpicked selection of premium real estate opportunities in Karachi.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === tab 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 group h-full flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <Badge variant="secondary" className="bg-white/90 text-primary hover:bg-white">{project.status}</Badge>
                      <Badge className="bg-primary/90 hover:bg-primary">{project.roi}</Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl text-gray-900 group-hover:text-primary transition-colors">{project.name}</CardTitle>
                    <div className="flex items-center text-gray-500 text-sm mt-2">
                      <MapPin size={16} className="mr-1" /> {project.location}
                    </div>
                  </CardHeader>
                  <CardContent className="pb-4 flex-grow">
                    <div className="flex justify-between items-center py-3 border-y border-gray-100 mt-2">
                      <span className="text-sm text-gray-600">Payment Plan</span>
                      <span className="text-sm font-medium text-gray-900">{project.paymentPlan}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors" asChild>
                      <a href="#contact">View Details <ArrowRight size={16} className="ml-2" /></a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects found for this category at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}