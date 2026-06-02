import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function BlogPreview() {
  const posts = [
    {
      id: 1,
      title: "Real Estate Market Trends in Karachi for 2025",
      category: "Market Insights",
      image: "/blog-1.png",
      date: "Oct 15, 2024",
      excerpt: "An in-depth analysis of which areas in Karachi are expected to see the highest appreciation in the upcoming year."
    },
    {
      id: 2,
      title: "The Ultimate Guide to Legal Property Transfers",
      category: "Legal Advice",
      image: "/blog-2.png",
      date: "Sep 28, 2024",
      excerpt: "Protect your investment by understanding the necessary legal documentation required for buying property in Pakistan."
    },
    {
      id: 3,
      title: "Commercial vs Residential: Where to Invest?",
      category: "Investment Strategy",
      image: "/about-office.png",
      date: "Sep 10, 2024",
      excerpt: "Comparing rental yields, capital gains, and maintenance costs between commercial and residential real estate assets."
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Market Insights</h2>
            <p className="text-gray-600 text-lg">Stay updated with the latest news, trends, and expert advice.</p>
          </div>
          <a href="#" className="hidden md:flex items-center text-primary font-semibold hover:text-blue-700 transition-colors">
            View All Articles <ArrowRight size={16} className="ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group rounded-2xl">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center text-gray-400 text-xs mb-3">
                  <Calendar size={14} className="mr-1" /> {post.date}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors leading-tight">
                  <a href="#">{post.title}</a>
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <a href="#" className="inline-flex items-center text-primary font-medium text-sm hover:text-blue-700 transition-colors group/link">
                  Read More <ArrowRight size={14} className="ml-1 transform group-hover/link:translate-x-1 transition-transform" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <a href="#" className="inline-flex items-center justify-center w-full bg-gray-50 text-primary py-3 rounded-lg font-semibold border border-gray-200">
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
}