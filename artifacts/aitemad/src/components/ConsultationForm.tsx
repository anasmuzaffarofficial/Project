import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export function ConsultationForm() {
  return (
    <section id="contact" className="bg-primary text-white py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="w-full lg:w-5/12 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Ready to Invest? <br className="hidden md:block" />Let's Talk.</h2>
              <p className="text-blue-100 text-lg leading-relaxed max-w-md">
                Schedule a free, no-obligation consultation with our senior property advisors. We'll discuss your goals and present tailored opportunities.
              </p>
            </div>
            
            <div className="space-y-6 pt-8 border-t border-white/10">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4 shrink-0">
                  <MapPin className="text-blue-300" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Our Office</h4>
                  <p className="text-blue-200 mt-1">1/3C, 6 Block,<br />PECHS Extension Block 6,<br />Karachi 75400, Pakistan</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4 shrink-0">
                  <Phone className="text-blue-300" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Call Us</h4>
                  <p className="text-blue-200 mt-1">+92 325 5822254</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mr-4 shrink-0">
                  <Mail className="text-blue-300" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Email Us</h4>
                  <p className="text-blue-200 mt-1">info@aitemadmarketing.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-7/12">
            <div className="bg-white text-gray-900 rounded-3xl p-8 md:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Book Free Consultation</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Form submitted successfully!"); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="John Doe" required className="bg-gray-50 border-gray-200 focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" type="tel" placeholder="+92 3xx xxxxxxx" required className="bg-gray-50 border-gray-200 focus-visible:ring-primary h-12" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" className="bg-gray-50 border-gray-200 focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label>Primary Interest *</Label>
                    <Select defaultValue="buy">
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus-visible:ring-primary h-12">
                        <SelectValue placeholder="Select Interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="buy">Buying Property</SelectItem>
                        <SelectItem value="sell">Selling Property</SelectItem>
                        <SelectItem value="invest">Investment/ROI</SelectItem>
                        <SelectItem value="consult">General Consultation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Expected Budget (PKR)</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-50 border-gray-200 focus-visible:ring-primary h-12">
                      <SelectValue placeholder="Select Budget Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under_10">Under 1 Crore</SelectItem>
                      <SelectItem value="10_50">1 Crore - 5 Crore</SelectItem>
                      <SelectItem value="50_100">5 Crore - 10 Crore</SelectItem>
                      <SelectItem value="above_100">10 Crore+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Any specific requirements?</Label>
                  <Textarea id="message" placeholder="Tell us what you're looking for..." className="bg-gray-50 border-gray-200 focus-visible:ring-primary min-h-[100px] resize-none" />
                </div>

                <Button type="submit" size="lg" className="w-full h-14 text-lg">Submit Request</Button>
                <p className="text-xs text-center text-gray-500 mt-4">Your information is strictly confidential and will not be shared with third parties.</p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}