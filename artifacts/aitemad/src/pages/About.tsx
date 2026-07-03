import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { About as AboutSection } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { useDocumentMeta } from "@/hooks/use-document-meta";

export default function About() {
  useDocumentMeta({
    title: "About Us - Aitemad Marketing",
    description:
      "Learn about Aitemad Marketing, a trusted Karachi-based real estate marketing, investment advisory, and property consultancy firm.",
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32 pb-8">
        <AboutSection />
        <Testimonials />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
