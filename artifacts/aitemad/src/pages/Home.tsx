import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Features } from "@/components/Features";
import { Projects } from "@/components/Projects";
import { Calculator } from "@/components/Calculator";
import { PropertyFinder } from "@/components/PropertyFinder";
import { Testimonials } from "@/components/Testimonials";
import { BlogPreview } from "@/components/BlogPreview";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Features />
        <Projects />
        <Calculator />
        <PropertyFinder />
        <Testimonials />
        <BlogPreview />
        <ConsultationForm />
        <FAQ />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}