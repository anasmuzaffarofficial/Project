import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useAuth } from "@/context/AuthContext";
import {
  useAdminListProperties,
  useApproveProperty,
  useRejectProperty,
  getAdminListPropertiesQueryKey,
} from "@workspace/api-client-react";
import { PropertyStatus } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, User as UserIcon } from "lucide-react";

const statusOptions = [
  { label: "Pending", value: PropertyStatus.pending },
  { label: "Approved", value: PropertyStatus.approved },
  { label: "Rejected", value: PropertyStatus.rejected },
];

export default function Admin() {
  useDocumentMeta({
    title: "Admin - Aitemad Marketing",
    description: "Admin dashboard for managing property listings.",
  });

  const { user, isLoading: authLoading, openAuthModal } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [status, setStatus] = useState<(typeof PropertyStatus)[keyof typeof PropertyStatus]>(
    PropertyStatus.pending,
  );
  const [rejectTarget, setRejectTarget] = useState<number | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const { data, isLoading } = useAdminListProperties(
    { status },
    { query: { enabled: !!user && user.role === "admin", queryKey: getAdminListPropertiesQueryKey({ status }) } },
  );

  const approveMutation = useApproveProperty();
  const rejectMutation = useRejectProperty();

  useEffect(() => {
    if (!authLoading && !user) {
      openAuthModal("login");
      navigate("/");
    } else if (!authLoading && user && user.role !== "admin") {
      navigate("/");
    }
  }, [authLoading, user, openAuthModal, navigate]);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: getAdminListPropertiesQueryKey({ status }) });

  const handleApprove = async (id: number) => {
    try {
      await approveMutation.mutateAsync({ id });
      toast({ title: "Property approved" });
      invalidate();
    } catch {
      toast({ title: "Failed to approve", variant: "destructive" });
    }
  };

  const handleReject = async () => {
    if (rejectTarget == null) return;
    try {
      await rejectMutation.mutateAsync({ id: rejectTarget, data: { reason: rejectReason || null } });
      toast({ title: "Property rejected" });
      setRejectTarget(null);
      setRejectReason("");
      invalidate();
    } catch {
      toast({ title: "Failed to reject", variant: "destructive" });
    }
  };

  if (authLoading || !user || user.role !== "admin") {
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
          <div className="mb-8">
            <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-4">
              Admin Dashboard
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Property Approvals</h1>
          </div>

          <Tabs
            value={status}
            onValueChange={(v) => setStatus(v as (typeof PropertyStatus)[keyof typeof PropertyStatus])}
            className="mb-8"
          >
            <TabsList>
              {statusOptions.map((opt) => (
                <TabsTrigger key={opt.value} value={opt.value}>
                  {opt.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {isLoading && <p className="text-center text-gray-500 py-20">Loading properties...</p>}

          {!isLoading && data && data.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No {status} properties.</p>
            </div>
          )}

          {!isLoading && data && data.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {data.map((property) => (
                <Card key={property.id} className="border-gray-100 shadow-sm overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-48 h-40 sm:h-auto bg-gray-100 flex-shrink-0">
                      {property.images[0] ? (
                        <img
                          src={property.images[0].imageUrl}
                          alt={property.address}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                          No Image
                        </div>
                      )}
                    </div>
                    <CardContent className="p-5 flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-lg font-bold text-primary font-heading">
                          PKR {property.price.toLocaleString()}
                        </p>
                        <Badge variant="outline">{property.propertyType}</Badge>
                      </div>
                      <p className="text-gray-900 font-semibold">{property.address}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1.5">
                        <MapPin size={14} />
                        {property.area}, {property.city}
                      </p>
                      {property.listerName && (
                        <p className="text-sm text-gray-500 flex items-center gap-1.5">
                          <UserIcon size={14} /> {property.listerName}
                        </p>
                      )}
                      {property.listerPhone && (
                        <p className="text-sm text-gray-500 flex items-center gap-1.5">
                          <Phone size={14} /> {property.listerPhone}
                        </p>
                      )}
                      <p className="text-xs text-gray-400">ID: {property.propertyId}</p>

                      {property.status === "pending" && (
                        <div className="flex gap-3 pt-3">
                          <Button size="sm" onClick={() => handleApprove(property.id)} disabled={approveMutation.isPending}>
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setRejectTarget(property.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      )}
                      {property.status === "rejected" && property.rejectionReason && (
                        <p className="text-xs text-red-600 pt-2 border-t border-gray-100 mt-2">
                          Reason: {property.rejectionReason}
                        </p>
                      )}
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <FloatingButtons />

      <Dialog open={rejectTarget != null} onOpenChange={(open) => !open && setRejectTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Property</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Reason for rejection (optional)"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            rows={4}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReject} disabled={rejectMutation.isPending}>
              Confirm Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
