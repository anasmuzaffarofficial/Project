import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useAuth } from "@/context/AuthContext";
import { useCreateProperty } from "@workspace/api-client-react";
import { PropertyType, PropertyPurpose, SizeUnit } from "@workspace/api-client-react";
import { useUpload } from "@workspace/object-storage-web";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { X, ImagePlus, Loader2, CheckCircle2 } from "lucide-react";

const STEPS = ["Basics", "Details", "Photos", "Review"];
const MAX_IMAGES = 10;

interface UploadedImage {
  objectPath: string;
  previewUrl: string;
}

export default function AddProperty() {
  useDocumentMeta({
    title: "Add Property - Aitemad Marketing",
    description: "List your property with Aitemad Marketing for review and publishing.",
  });

  const { user, isLoading: authLoading, openAuthModal } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const createProperty = useCreateProperty();
  const { uploadFile, isUploading } = useUpload({
    onError: (err) => {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    },
  });

  const [step, setStep] = useState(0);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    propertyType: PropertyType.Residential as (typeof PropertyType)[keyof typeof PropertyType],
    purpose: PropertyPurpose.Sale as (typeof PropertyPurpose)[keyof typeof PropertyPurpose],
    city: "",
    area: "",
    address: "",
    price: "",
    size: "",
    sizeUnit: SizeUnit.Marla as (typeof SizeUnit)[keyof typeof SizeUnit],
    bedrooms: "",
    bathrooms: "",
    description: "",
    paymentPlan: "",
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

  const update = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const canProceedStep0 = form.city && form.area && form.address && form.price;
  const canProceedStep1 = form.size && form.description;
  const canProceedStep2 = images.length > 0;

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    for (const file of files) {
      if (images.length >= MAX_IMAGES) break;
      const result = await uploadFile(file);
      if (result) {
        setImages((prev) => [...prev, { objectPath: result.objectPath, previewUrl: URL.createObjectURL(file) }]);
      }
    }
    e.target.value = "";
  };

  const removeImage = (idx: number) => setImages((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = async () => {
    try {
      await createProperty.mutateAsync({
        data: {
          propertyType: form.propertyType,
          purpose: form.purpose,
          city: form.city,
          area: form.area,
          address: form.address,
          price: Number(form.price),
          size: Number(form.size),
          sizeUnit: form.sizeUnit,
          bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
          bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
          description: form.description,
          paymentPlan: form.paymentPlan || null,
          images: images.map((i) => i.objectPath),
        },
      });
      setSubmitted(true);
    } catch (err) {
      toast({
        title: "Submission failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-40 pb-24 text-center max-w-lg mx-auto px-4">
          <CheckCircle2 className="mx-auto text-primary mb-6" size={64} />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 font-heading">
            Property Submitted for Review
          </h1>
          <p className="text-gray-600 mb-8">
            Your listing has been submitted and is pending admin approval. You'll be able to track its status in My Listings.
          </p>
          <div className="flex justify-center gap-4">
            <Button onClick={() => navigate("/my-listings")}>Go to My Listings</Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Back Home
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="mb-8">
            <div className="inline-block px-3 py-1 bg-blue-50 text-primary font-medium rounded-full text-sm mb-4">
              List Your Property
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Add Property</h1>
          </div>

          <div className="flex items-center mb-10">
            {STEPS.map((label, idx) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm ${
                      idx <= step ? "bg-primary text-white" : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className="text-xs mt-2 text-gray-500 hidden sm:block">{label}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${idx < step ? "bg-primary" : "bg-gray-200"}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          <Card className="border-gray-100 shadow-sm">
            <CardContent className="p-6 md:p-8 space-y-6">
              {step === 0 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Property Type</Label>
                      <Select value={form.propertyType} onValueChange={(v) => update("propertyType", v)}>
                        <SelectTrigger className="mt-1.5">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(PropertyType).map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Purpose</Label>
                      <Select value={form.purpose} onValueChange={(v) => update("purpose", v)}>
                        <SelectTrigger className="mt-1.5">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(PropertyPurpose).map((p) => (
                            <SelectItem key={p} value={p}>
                              {p}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>City</Label>
                      <Input className="mt-1.5" value={form.city} onChange={(e) => update("city", e.target.value)} />
                    </div>
                    <div>
                      <Label>Area</Label>
                      <Input className="mt-1.5" value={form.area} onChange={(e) => update("area", e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <Label>Full Address</Label>
                    <Input className="mt-1.5" value={form.address} onChange={(e) => update("address", e.target.value)} />
                  </div>
                  <div>
                    <Label>Price (PKR)</Label>
                    <Input
                      className="mt-1.5"
                      type="number"
                      value={form.price}
                      onChange={(e) => update("price", e.target.value)}
                    />
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <Label>Size</Label>
                      <Input className="mt-1.5" type="number" value={form.size} onChange={(e) => update("size", e.target.value)} />
                    </div>
                    <div>
                      <Label>Size Unit</Label>
                      <Select value={form.sizeUnit} onValueChange={(v) => update("sizeUnit", v)}>
                        <SelectTrigger className="mt-1.5">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(SizeUnit).map((u) => (
                            <SelectItem key={u} value={u}>
                              {u}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div />
                  </div>
                  {form.propertyType === PropertyType.Residential && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label>Bedrooms</Label>
                        <Input
                          className="mt-1.5"
                          type="number"
                          value={form.bedrooms}
                          onChange={(e) => update("bedrooms", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>Bathrooms</Label>
                        <Input
                          className="mt-1.5"
                          type="number"
                          value={form.bathrooms}
                          onChange={(e) => update("bathrooms", e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      className="mt-1.5"
                      rows={5}
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Payment Plan (optional)</Label>
                    <Textarea
                      className="mt-1.5"
                      rows={3}
                      value={form.paymentPlan}
                      onChange={(e) => update("paymentPlan", e.target.value)}
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <Label>Property Photos (up to {MAX_IMAGES})</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-3">
                    {images.map((img, idx) => (
                      <div key={img.objectPath} className="relative aspect-square rounded-lg overflow-hidden group">
                        <img src={img.previewUrl} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute top-1.5 right-1.5 w-7 h-7 bg-black/60 rounded-full flex items-center justify-center text-white"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                    {images.length < MAX_IMAGES && (
                      <label className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:border-primary hover:text-primary transition-colors">
                        {isUploading ? <Loader2 className="animate-spin" size={24} /> : <ImagePlus size={24} />}
                        <span className="text-xs mt-1.5">Add Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={handleFileSelect}
                          disabled={isUploading}
                        />
                      </label>
                    )}
                  </div>
                </>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-bold text-gray-900 font-heading">Review Your Listing</h3>
                  <dl className="grid grid-cols-2 gap-y-3 text-sm">
                    <dt className="text-gray-500">Type</dt>
                    <dd className="text-gray-900">{form.propertyType} · {form.purpose}</dd>
                    <dt className="text-gray-500">Location</dt>
                    <dd className="text-gray-900">{form.area}, {form.city}</dd>
                    <dt className="text-gray-500">Address</dt>
                    <dd className="text-gray-900">{form.address}</dd>
                    <dt className="text-gray-500">Price</dt>
                    <dd className="text-gray-900">PKR {Number(form.price || 0).toLocaleString()}</dd>
                    <dt className="text-gray-500">Size</dt>
                    <dd className="text-gray-900">{form.size} {form.sizeUnit}</dd>
                    <dt className="text-gray-500">Photos</dt>
                    <dd className="text-gray-900">{images.length} uploaded</dd>
                  </dl>
                </div>
              )}

              <div className="flex justify-between pt-4 border-t border-gray-100">
                <Button
                  variant="outline"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                >
                  Back
                </Button>
                {step < STEPS.length - 1 ? (
                  <Button
                    disabled={
                      (step === 0 && !canProceedStep0) ||
                      (step === 1 && !canProceedStep1) ||
                      (step === 2 && !canProceedStep2)
                    }
                    onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                  >
                    Next
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} disabled={createProperty.isPending}>
                    {createProperty.isPending ? "Submitting..." : "Submit for Review"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
