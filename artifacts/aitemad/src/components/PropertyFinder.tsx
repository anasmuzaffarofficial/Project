import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

export function PropertyFinder() {
  const [budget, setBudget] = useState([5000000, 50000000]);

  const formatCurrency = (val: number) => {
    if (val >= 10000000) return `${val / 10000000} Crore`;
    if (val >= 100000) return `${val / 100000} Lac`;
    return val.toString();
  };

  return (
    <section id="finder" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Find Your Dream Property</h2>
            <p className="text-gray-600 text-lg">Use our advanced search to locate the perfect match for your requirements.</p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              
              <div className="space-y-3">
                <Label>Location</Label>
                <Select defaultValue="dha">
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dha">DHA Karachi</SelectItem>
                    <SelectItem value="bahria">Bahria Town</SelectItem>
                    <SelectItem value="clifton">Clifton</SelectItem>
                    <SelectItem value="pechs">PECHS</SelectItem>
                    <SelectItem value="scheme33">Scheme 33</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Property Type</Label>
                <Select defaultValue="residential">
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="investment">Investment Projects</SelectItem>
                    <SelectItem value="plot">Plots/Land</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 md:col-span-3 lg:col-span-1">
                <div className="flex justify-between">
                  <Label>Budget Range</Label>
                  <span className="text-sm font-medium text-primary">
                    {formatCurrency(budget[0])} - {formatCurrency(budget[1])}
                  </span>
                </div>
                <div className="pt-4 pb-2 px-2">
                  <Slider 
                    value={budget} 
                    min={1000000} 
                    max={100000000} 
                    step={1000000}
                    onValueChange={setBudget}
                  />
                </div>
              </div>

              <div className="md:col-span-3 flex justify-center mt-4">
                <Button size="lg" className="w-full md:w-auto px-12 h-14 text-lg">
                  <Search className="mr-2" size={20} />
                  Search Properties
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-6">Popular Searches</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Apartments in DHA', 'Commercial Shops Clifton', 'Bahria Town Villas', 'Ready to Move', 'Installment Plots'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-600 cursor-pointer hover:border-primary hover:text-primary transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}