import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

export function Calculator() {
  const [amount, setAmount] = useState(5000000); // 50 Lacs
  const [duration, setDuration] = useState(3);
  const [roi, setRoi] = useState(15);
  
  const [showResults, setShowResults] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);

  const calculateReturn = () => {
    // Simple compound interest for projection
    const futureValue = amount * Math.pow((1 + roi / 100), duration);
    const profit = futureValue - amount;
    return { futureValue, profit };
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadCaptured(true);
    setShowResults(true);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const results = calculateReturn();

  return (
    <section id="calculator" className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
              <CalcIcon size={32} className="text-blue-300" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Calculate Your Returns</h2>
            <p className="text-blue-100 text-lg">See how your money grows with strategic real estate investments in Pakistan.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row text-gray-900">
            {/* Calculator Controls */}
            <div className="w-full lg:w-1/2 p-8 lg:p-10 bg-gray-50 border-r border-gray-100">
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-3">
                    <Label className="text-base font-semibold">Investment Amount (PKR)</Label>
                    <span className="font-bold text-primary">{formatCurrency(amount)}</span>
                  </div>
                  <Slider 
                    value={[amount]} 
                    min={1000000} 
                    max={100000000} 
                    step={1000000}
                    onValueChange={(val) => setAmount(val[0])}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>10 Lac</span>
                    <span>10 Crore</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-3">
                    <Label className="text-base font-semibold">Duration (Years)</Label>
                    <span className="font-bold text-primary">{duration} Years</span>
                  </div>
                  <Slider 
                    value={[duration]} 
                    min={1} 
                    max={10} 
                    step={1}
                    onValueChange={(val) => setDuration(val[0])}
                    className="py-4"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-3">
                    <Label className="text-base font-semibold">Expected Annual ROI</Label>
                    <span className="font-bold text-primary">{roi}%</span>
                  </div>
                  <Slider 
                    value={[roi]} 
                    min={5} 
                    max={30} 
                    step={1}
                    onValueChange={(val) => setRoi(val[0])}
                    className="py-4"
                  />
                  <p className="text-xs text-gray-500 mt-2">Historical averages in Karachi premium locations range from 12-18% annually.</p>
                </div>
              </div>
            </div>

            {/* Results or Lead Form */}
            <div className="w-full lg:w-1/2 p-8 lg:p-10 flex items-center bg-white">
              {!leadCaptured ? (
                <div className="w-full">
                  <h3 className="text-2xl font-bold mb-2">View Your Projection</h3>
                  <p className="text-gray-500 mb-6">Enter your details to see a comprehensive breakdown of your potential returns.</p>
                  
                  <form onSubmit={handleCalculate} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="calc-name">Full Name</Label>
                      <Input id="calc-name" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="calc-phone">Phone Number</Label>
                      <Input id="calc-phone" type="tel" placeholder="03xx xxxxxxx" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="calc-email">Email Address</Label>
                      <Input id="calc-email" type="email" placeholder="john@example.com" required />
                    </div>
                    <Button type="submit" className="w-full h-12 text-lg mt-2">Calculate My Returns</Button>
                  </form>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full"
                >
                  <h3 className="text-2xl font-bold mb-6 text-center">Investment Projection</h3>
                  
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-2xl text-center border border-blue-100">
                      <p className="text-sm text-gray-600 font-medium mb-1">Total Future Value</p>
                      <p className="text-4xl font-bold text-primary">{formatCurrency(results.futureValue)}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-100">
                        <p className="text-xs text-gray-500 font-medium mb-1">Total Investment</p>
                        <p className="text-lg font-bold text-gray-900">{formatCurrency(amount)}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-xl text-center border border-green-100">
                        <p className="text-xs text-green-700 font-medium mb-1">Projected Profit</p>
                        <p className="text-lg font-bold text-green-700">+{formatCurrency(results.profit)}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-500 text-center mb-4">
                        *This is a projection based on the provided inputs. Real estate investments are subject to market risks.
                      </p>
                      <Button className="w-full" asChild>
                        <a href="#contact">Discuss This Plan With An Expert</a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}