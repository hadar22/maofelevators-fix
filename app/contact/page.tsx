"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MapPin, Phone, Mail, Send, CheckCircle, Loader2 } from "lucide-react";
import Image from "next/image";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  street: string;
  buildingNumber: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    street: "",
    buildingNumber: "",
  });
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setShowConfirmDialog(true);
  };

  const handleConfirm = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "https://server-maof.onrender.com";
       
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setShowConfirmDialog(false);
      setShowSuccessDialog(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        city: "",
        street: "",
        buildingNumber: "",
      });
    } catch {
      setError("אירעה שגיאה בשליחת ההודעה. אנא נסו שוב.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setShowConfirmDialog(false);
  };

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
                   <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-NMzG8NirnqLCVvyDvoO4NMjnSbgDkD.jpg"
            alt="רקע מעלית"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">
            צור קשר
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            תמיד כאן לשירותכם. מוזמנים להתקשר, לשלוח אימייל או להשאיר פרטים ואנחנו נחזור אליכם
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="border-border shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  השאירו פרטים
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="fullName" className="text-foreground">
                      שם מלא *
                    </Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="mt-1"
                      placeholder="הכניסו את שמכם המלא"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      אימייל *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-1"
                      placeholder="example@email.com"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-foreground">
                      מספר טלפון *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-1"
                      placeholder="050-0000000"
                      dir="ltr"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-foreground">
                        עיר *
                      </Label>
                      <Input
                        id="city"
                        name="city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        className="mt-1"
                        placeholder="תל אביב"
                      />
                    </div>
                    <div>
                      <Label htmlFor="buildingNumber" className="text-foreground">
                        מספר בניין *
                      </Label>
                      <Input
                        id="buildingNumber"
                        name="buildingNumber"
                        type="text"
                        required
                        value={formData.buildingNumber}
                        onChange={handleInputChange}
                        className="mt-1"
                        placeholder="12"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="street" className="text-foreground">
                      רחוב *
                    </Label>
                    <Input
                      id="street"
                      name="street"
                      type="text"
                      required
                      value={formData.street}
                      onChange={handleInputChange}
                      className="mt-1"
                      placeholder="שם הרחוב"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Send className="w-5 h-5 ml-2" />
                    שליחת פרטים
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  פרטי התקשרות
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">כתובת</h3>
                      <p className="text-muted-foreground">
                        ישראל ב״ק 27, תל אביב
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">טלפון</h3>
                      <a
                        href="tel:03-5618432"
                        className="text-primary hover:underline text-lg"
                        dir="ltr"
                      >
                        03-5618432
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">אימייל</h3>
                      <a
                        href="mailto:maof.elevators1@gmail.com"
                        className="text-primary hover:underline"
                        dir="ltr"
                      >
                        maof.elevators1@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <Card className="border-border overflow-hidden">
                <div className="h-64 bg-muted flex items-center justify-center">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.0876!2d34.7818!3d32.0853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDA1JzA3LjEiTiAzNMKwNDYnNTQuNSJF!5e0!3m2!1siw!2sil!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="מיקום מעוף מעליות"
                  />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl">אישור פרטים</DialogTitle>
            <DialogDescription>
              אנא וודאו שהפרטים שהזנתם נכונים לפני השליחה
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4 text-sm">
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">שם מלא:</span>
              <span className="font-medium">{formData.fullName}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">אימייל:</span>
              <span className="font-medium" dir="ltr">{formData.email}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">טלפון:</span>
              <span className="font-medium" dir="ltr">{formData.phone}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">עיר:</span>
              <span className="font-medium">{formData.city}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">רחוב:</span>
              <span className="font-medium">{formData.street}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">מספר בניין:</span>
              <span className="font-medium">{formData.buildingNumber}</span>
            </div>
          </div>
          {error && (
            <p className="text-destructive text-sm text-center">{error}</p>
          )}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              חזרה לעריכה
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  שולח...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 ml-2" />
                  אישור ושליחה
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="max-w-md text-center" dir="rtl">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="text-xl">ההודעה נשלחה בהצלחה!</DialogTitle>
            <DialogDescription className="text-base">
              תודה שפניתם אלינו. נחזור אליכם בהקדם האפשרי.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button
              onClick={() => setShowSuccessDialog(false)}
              className="bg-primary hover:bg-primary/90"
            >
              סגירה
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
}
