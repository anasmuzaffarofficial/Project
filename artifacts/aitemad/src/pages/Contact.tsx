import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FAQ } from "@/components/FAQ";
import { useDocumentMeta } from "@/hooks/use-document-meta";

export default function Contact() {
  useDocumentMeta({
    title: "Contact Us - Aitemad Marketing",
    description:
      "Get in touch with Aitemad Marketing for real estate consultation in Karachi. Call 0325 5822254 or send us a message.",
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32 pb-8">
        <div className="container mx-auto px-4 md:px-6 mb-4">
          <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-4">
            Contact Us
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight max-w-2xl">
            Let's Talk About Your Next Move
          </h1>
        </div>
        <ConsultationForm />
        <FAQ />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
