import React, { useMemo, useState } from "react";
import { useLocation, useSearch, Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useListProperties } from "@workspace/api-client-react";
import { PropertyType, PropertyPurpose } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, BedDouble, Bath, Ruler } from "lucide-react";

const PAGE_SIZE = 12;

export default function Properties() {
  useDocumentMeta({
    title: "Properties for Sale & Rent - Aitemad Marketing",
    description:
      "Browse verified residential, commercial, plot, and investment properties for sale and rent in Karachi with Aitemad Marketing.",
  });

  const search = useSearch();
  const [, navigate] = useLocation();
  const params = new URLSearchParams(search);

  const [city, setCity] = useState(params.get("city") ?? "");
  const [propertyType, setPropertyType] = useState(params.get("type") ?? "");
  const [purpose, setPurpose] = useState(params.get("purpose") ?? "");
  const [page, setPage] = useState(1);

  const queryParams = useMemo(
    () => ({
      city: city || undefined,
      propertyType: (propertyType as (typeof PropertyType)[keyof typeof PropertyType]) || undefined,
      purpose: (purpose as (typeof PropertyPurpose)[keyof typeof PropertyPurpose]) || undefined,
      page,
      pageSize: PAGE_SIZE,
    }),
    [city, propertyType, purpose, page],
  );

  const { data, isLoading } = useListProperties(queryParams);

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10">
            <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-4">
              Property Listings
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Find Your Next Property
            </h1>
          </div>

          {/* Filters */}
          <Card className="mb-10 border-gray-100 shadow-sm">
            <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Input
                placeholder="City"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setPage(1);
                }}
              />
              <Select
                value={propertyType || "all"}
                onValueChange={(v) => {
                  setPropertyType(v === "all" ? "" : v);
                  setPage(1);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {Object.values(PropertyType).map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={purpose || "all"}
                onValueChange={(v) => {
                  setPurpose(v === "all" ? "" : v);
                  setPage(1);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Buy or Rent</SelectItem>
                  {Object.values(PropertyPurpose).map((p) => (
                    <SelectItem key={p} value={p}>
                      {p === "Sale" ? "Buy" : "Rent"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={() => {
                  setCity("");
                  setPropertyType("");
                  setPurpose("");
                  setPage(1);
                  navigate("/properties");
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>

          {isLoading && <p className="text-center text-gray-500 py-20">Loading properties...</p>}

          {!isLoading && data && data.items.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No properties match your search criteria.</p>
            </div>
          )}

          {!isLoading && data && data.items.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.items.map((property) => (
                  <Link key={property.id} href={`/property/${property.propertyId}`}>
                    <Card className="overflow-hidden border-gray-100 shadow-sm hover:shadow-xl transition-shadow cursor-pointer h-full">
                      <div className="relative h-52 bg-gray-100">
                        {property.images[0] ? (
                          <img
                            src={property.images[0].imageUrl}
                            alt={property.address}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            No Image
                          </div>
                        )}
                        <Badge className="absolute top-3 left-3 bg-primary text-white">
                          {property.purpose === "Sale" ? "For Sale" : "For Rent"}
                        </Badge>
                      </div>
                      <CardContent className="p-5 space-y-3">
                        <p className="text-xl font-bold text-primary font-heading">
                          PKR {property.price.toLocaleString()}
                        </p>
                        <p className="text-gray-900 font-semibold line-clamp-1">{property.address}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1.5">
                          <MapPin size={14} />
                          {property.area}, {property.city}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500 pt-2 border-t border-gray-100">
                          {property.bedrooms != null && (
                            <span className="flex items-center gap-1">
                              <BedDouble size={14} /> {property.bedrooms}
                            </span>
                          )}
                          {property.bathrooms != null && (
                            <span className="flex items-center gap-1">
                              <Bath size={14} /> {property.bathrooms}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Ruler size={14} /> {property.size} {property.sizeUnit}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 pt-1">ID: {property.propertyId}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                  <Button
                    variant="outline"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-gray-600">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
