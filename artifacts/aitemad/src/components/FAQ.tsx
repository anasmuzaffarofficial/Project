import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "Why should I invest in Karachi's real estate market?",
      answer: "Karachi is Pakistan's economic hub. Real estate here consistently offers high capital appreciation and strong rental yields, making it one of the most lucrative and secure investment avenues in the region."
    },
    {
      question: "How does Aitemad Marketing verify properties?",
      answer: "We conduct rigorous due diligence involving complete legal vetting, checking NOCs from relevant authorities (like SBCA, DHA, KDA), and evaluating the builder's track record before recommending any project."
    },
    {
      question: "Do you offer services for Overseas Pakistanis?",
      answer: "Yes, a large portion of our clientele is overseas. We provide end-to-end services including virtual tours, secure documentation, legal representation, and property management so you can invest from anywhere with complete peace of mind."
    },
    {
      question: "What is the typical ROI for commercial vs residential properties?",
      answer: "Commercial properties generally offer higher rental yields (typically 6-10% annually) but require larger capital. Residential properties offer steady rental yields (3-5%) but often experience faster capital appreciation in developing areas."
    },
    {
      question: "Are there installment plans available?",
      answer: "Yes, most of our primary projects offer flexible payment plans ranging from 2 to 4 years, allowing you to secure premium properties with manageable monthly or quarterly installments."
    },
    {
      question: "Do you charge consultation fees?",
      answer: "No, our initial advisory and investment consultation is completely free of charge. We believe in building trust and helping you understand the market before you make any commitment."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-lg">Clear answers to help you make informed real estate decisions.</p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-medium text-gray-900 hover:text-primary transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}