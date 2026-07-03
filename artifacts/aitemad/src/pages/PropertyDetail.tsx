import React, { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useGetPropertyByPublicId } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, BedDouble, Bath, Ruler, Phone, User as UserIcon } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function PropertyDetail() {
  const { propertyId } = useParams<{ propertyId: string }>();
  const { data: property, isLoading, error } = useGetPropertyByPublicId(propertyId ?? "");
  const [activeImage, setActiveImage] = useState(0);

  useDocumentMeta({
    title: property
      ? `${property.address} - ${property.propertyId} | Aitemad Marketing`
      : "Property Details - Aitemad Marketing",
    description: property
      ? `${property.propertyType} for ${property.purpose} in ${property.area}, ${property.city}. PKR ${property.price.toLocaleString()}.`
      : "View property details on Aitemad Marketing.",
  });

  useEffect(() => {
    if (property && typeof document !== "undefined") {
      const scriptId = "property-schema-jsonld";
      let script = document.getElementById(scriptId) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        name: property.address,
        description: property.description,
        url: window.location.href,
        datePosted: property.createdAt,
        image: property.images.map((i) => i.imageUrl),
        offers: {
          "@type": "Offer",
          price: property.price,
          priceCurrency: "PKR",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: property.address,
          addressLocality: property.area,
          addressRegion: property.city,
          addressCountry: "PK",
        },
      });
      return () => {
        script?.remove();
      };
    }
    return undefined;
  }, [property]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-40 pb-20 text-center text-gray-500">Loading property...</div>
        <Footer />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-40 pb-20 text-center">
          <p className="text-gray-500 text-lg mb-4">Property not found.</p>
          <Link href="/properties">
            <Button>Browse Properties</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <Badge className="bg-primary text-white">
              {property.purpose === "Sale" ? "For Sale" : "For Rent"}
            </Badge>
            <Badge variant="outline">{property.propertyType}</Badge>
            <span className="text-sm text-gray-400">ID: {property.propertyId}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video bg-gray-100">
                {property.images.length > 0 ? (
                  <img
                    src={property.images[activeImage]?.imageUrl}
                    alt={property.address}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image Available
                  </div>
                )}
              </div>
              {property.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {property.images.map((img, idx) => (
                    <button
                      key={img.id}
                      onClick={() => setActiveImage(idx)}
                      className={`w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 ${
                        idx === activeImage ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <Card className="border-gray-100 shadow-sm">
                <CardContent className="p-6">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 font-heading">
                    {property.address}
                  </h1>
                  <p className="text-gray-500 flex items-center gap-1.5 mb-6">
                    <MapPin size={16} />
                    {property.area}, {property.city}
                  </p>
                  <div className="flex flex-wrap gap-6 pb-6 border-b border-gray-100">
                    {property.bedrooms != null && (
                      <span className="flex items-center gap-2 text-gray-700">
                        <BedDouble size={18} /> {property.bedrooms} Beds
                      </span>
                    )}
                    {property.bathrooms != null && (
                      <span className="flex items-center gap-2 text-gray-700">
                        <Bath size={18} /> {property.bathrooms} Baths
                      </span>
                    )}
                    <span className="flex items-center gap-2 text-gray-700">
                      <Ruler size={18} /> {property.size} {property.sizeUnit}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mt-6 mb-3 font-heading">Description</h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.description}</p>
                  {property.paymentPlan && (
                    <>
                      <h2 className="text-lg font-bold text-gray-900 mt-6 mb-3 font-heading">Payment Plan</h2>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.paymentPlan}</p>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-gray-100 shadow-sm sticky top-32">
                <CardContent className="p-6 space-y-6">
                  <p className="text-3xl font-bold text-primary font-heading">
                    PKR {property.price.toLocaleString()}
                  </p>
                  {(property.listerName || property.listerPhone) && (
                    <div className="pt-4 border-t border-gray-100 space-y-3">
                      {property.listerName && (
                        <p className="flex items-center gap-2 text-gray-700">
                          <UserIcon size={16} /> {property.listerName}
                        </p>
                      )}
                      {property.listerPhone && (
                        <p className="flex items-center gap-2 text-gray-700">
                          <Phone size={16} /> {property.listerPhone}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="space-y-3 pt-2">
                    <a
                      href={`https://wa.me/923255822254?text=${encodeURIComponent(
                        `Hi, I'm interested in property ${property.propertyId} - ${property.address}`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full bg-[#25D366] hover:bg-[#1ebe5a] text-white flex items-center gap-2">
                        <SiWhatsapp size={18} /> WhatsApp Inquiry
                      </Button>
                    </a>
                    <a href="tel:+923255822254">
                      <Button variant="outline" className="w-full flex items-center gap-2">
                        <Phone size={18} /> Call Us
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
