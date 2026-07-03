import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { Services } from "@/components/Services";
import { Calculator } from "@/components/Calculator";
import { useDocumentMeta } from "@/hooks/use-document-meta";

export default function Service() {
  useDocumentMeta({
    title: "Our Services - Aitemad Marketing",
    description:
      "Explore Aitemad Marketing's real estate services: property buying, selling, investment advisory, and portfolio management in Karachi.",
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32 pb-8">
        <div className="container mx-auto px-4 md:px-6 mb-8">
          <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-4">
            Our Services
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight max-w-2xl">
            Comprehensive Real Estate Solutions
          </h1>
        </div>
        <Services />
        <Calculator />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
