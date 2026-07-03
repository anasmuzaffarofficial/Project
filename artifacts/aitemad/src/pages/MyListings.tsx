import React, { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useAuth } from "@/context/AuthContext";
import { useListMyProperties, getListMyPropertiesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function MyListings() {
  useDocumentMeta({
    title: "My Listings - Aitemad Marketing",
    description: "Manage your submitted property listings with Aitemad Marketing.",
  });

  const { user, isLoading: authLoading, openAuthModal } = useAuth();
  const [, navigate] = useLocation();
  const { data, isLoading } = useListMyProperties({
    query: { enabled: !!user, queryKey: getListMyPropertiesQueryKey() },
  });

  useEffect(() => {
    if (!authLoading && !user) {
      openAuthModal("login");
      navigate("/");
    }
  }, [authLoading, user, openAuthModal, navigate]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-40 pb-20 text-center text-gray-500">Loading...</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-4">
                My Listings
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Your Property Listings</h1>
            </div>
            <Link href="/add-property">
              <Button>Add Property</Button>
            </Link>
          </div>

          {isLoading && <p className="text-center text-gray-500 py-20">Loading listings...</p>}

          {!isLoading && data && data.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg mb-6">You haven't listed any properties yet.</p>
              <Link href="/add-property">
                <Button>List Your First Property</Button>
              </Link>
            </div>
          )}

          {!isLoading && data && data.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.map((property) => (
                <Card key={property.id} className="overflow-hidden border-gray-100 shadow-sm">
                  <div className="relative h-48 bg-gray-100">
                    {property.images[0] ? (
                      <img
                        src={property.images[0].imageUrl}
                        alt={property.address}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                    )}
                    <Badge className={`absolute top-3 left-3 ${statusColors[property.status]}`}>
                      {property.status}
                    </Badge>
                  </div>
                  <CardContent className="p-5 space-y-2">
                    <p className="text-lg font-bold text-primary font-heading">
                      PKR {property.price.toLocaleString()}
                    </p>
                    <p className="text-gray-900 font-semibold line-clamp-1">{property.address}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1.5">
                      <MapPin size={14} />
                      {property.area}, {property.city}
                    </p>
                    {property.status === "rejected" && property.rejectionReason && (
                      <p className="text-xs text-red-600 pt-2 border-t border-gray-100">
                        Reason: {property.rejectionReason}
                      </p>
                    )}
                    <p className="text-xs text-gray-400 pt-1">ID: {property.propertyId}</p>
                    {property.status === "approved" && (
                      <Link href={`/property/${property.propertyId}`}>
                        <Button variant="outline" size="sm" className="w-full mt-2">
                          View Live Listing
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
