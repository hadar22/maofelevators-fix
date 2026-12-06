"use client";

import { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChevronLeft, ChevronRight, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

// Project data - each project has multiple images
const projects = [
  {
    id: "rishon-lezion-private",
    title: "בית פרטי - ראשון לציון",
    description: "הוספת מעלון בחלל המדרגות בבית פרטי כולל פיר זכוכית",
    location: "ראשון לציון",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rshlz4-WcOvcOXzj3GiMH7XROLP2uOEdVbbBO.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rshlz-kDbFxEIKEn2HmoqYaX5dYoDeikt8sT.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rshlz3-Y0u6JrSxEImedX203EoKEfbxVLf8wF.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rshlz2-QdRWgrnncOfyooNf4XvtnIaSGZt90m.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rshlz1-DSu5EPDeNOGW4IdJkheYSlLJXTk2Qs.jpeg",
    ],
  },
  {
    id: "ben-tzion-tel-aviv",
    title: "בית משותף - שד' בן ציון, תל אביב",
    description: "הוספת מעלית בבניין משותף בתוך חדר המדרגות. חדר המדרגות במסגרת אגף השימור",
    location: "תל אביב",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bentzion1-DUa4gDjv9ruelE0LVM5mVKtHjlRDp0.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bentzion2-9KIo7q0apzhZHJHP2LZQmoscYAO3Dv.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bentzion3-rbfaPfzj9bBHQbYBMmft9qFG6ZBQiq.jpeg",
    ],
  },
  {
    id: "rishon-panoramic",
    title: "בית פרטי - ראשון לציון (פנורמית)",
    description: "הוספת והתקנת מעלית פנורמית יחודית המתאימה לעיצוב הבית",
    location: "ראשון לציון",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mendel3-bcJW7qcQtr1OEy5CW5IehHOnsmoNSC.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mendel5-mvQshzReW3ZR55axBBzRWMSNbiqcLU.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mendel4-6umopPPOAHTu3uCqZBx42Gojcu4jgw.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mendel2-VUnoQek5rVOPOdrjv23jw6M1zRD9Q0.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mendel1-fKf2ksnQdzh2R8SyK3Vnz6FCPJt6uI.jpeg",
    ],
  },
  {
    id: "petah-tikva-synagogue",
    title: "בית כנסת - פתח תקווה",
    description: "הוספת מעלית חיצונית מונגשת כולל פיר וגשר למבנה הקיים",
    location: "פתח תקווה",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/petahTiqwa2-jE7bFv8gkoHRSLT1TAdFK3tToyVAw4.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/petahTiqwa4-X8ECAiRcaymxhzwVRn4sdCZI7xG1JK.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/petahTiqwa1-v5L4zLcFXnbI3bqtcQhc6ZoXFp9w7e.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/petahTiqwa3-OZGwCLudYfCMwvK71SfuPvxK8HVi9r.jpeg",
    ],
  },
  {
    id: "ramat-gan-yehuda-hanasi",
    title: "בניין קיים - יהודה הנשיא, ר\"ג",
    description: "הרכבת והעברת פיר מעלית קומפלט מהמפעל לאתר. הוספת מעלית חיצונית לבניין קיים",
    location: "רמת גן",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda7-6kke02AHqhZ5l3LHqeWlqYkeUbBKiQ.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda8-tTzYNmnMNzejCA8NqYu0boQT25tLrp.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda6-YikitplS1vbd319Bn66NBktgvmARcp.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda5-cSOsySFcsWHAiqKA9DycbTIn9G0yhc.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda4-3BORjfhDRntDQ9fuOIXKVF9kVqftJ0.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda3-65EH6xiDzFYAPOOG2SI7RjOHUQUkGj.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda2-2i0lo4cRjrqNP2MplliXRiPKxwZg57.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda1%20%281%29-XNhGe1nJJKJ6y2cjLavHFLsVwGyWRS.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yehuda9%20%281%29-E6kgPpym7i2GYwG5En15rmDmMpSqz0.jpeg",
    ],
  },
  {
    id: "ramat-gan-barkai",
    title: "בניין קיים - ברקאי, ר\"ג",
    description: "הוספת מעלית חיצונית בבניין קיים, שינוי מהלך מדרגות והגדלת לובי",
    location: "רמת גן",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12-iirOdEA4T7QjwOcqParbT8BVfakqXm.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/13-jhLwZkUzxIoQ9UzfaIwbmsGcQIUWiT.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-PqUxfdDvhSFls8iU4r4hVTmUZPV1Sk.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-Ycl8POui2YxT0yDH2KOyDTax1iv72e.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-BlIlcr7c7bXwoV7LhLL7FypKsqsrqV.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-CDWMLWbRDgHuxFFHplp0eqsN7eMF4f.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-ZXIB7BSsMrkb35p5Zk318XsWynjwr6.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-rOzFTEbrQgGUm7TKTEXJTZ07klUc00.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-zf1k8R0mF8kqqeEfkYPb9EmAQUG9CX.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-NviclKzIX59HOr75Ud8kbyGDK9xM1q.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-KLEedTXmHnDfDJu4QEr4OP0bqhBmZn.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-DK72mMgpgDrD1xNeixj5lRfdQ59DTB.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-XH0x7G3bUqwM0dqXtXdLRqmMUrdPZw.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/14-yMlW9OqsCzs0Sl1Fn88PLvn3o2eiI4.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/15-xQifK5kxpFRZNLkT8HP6IM7Rh1wthJ.jpg",
    ],
  },
  {
    id: "tama38-dvora-baron",
    title: "תמ\"א 38 - דבורה בארון, ראשל\"צ",
    description: "במסגרת פרויקט תמ\"א 38 הוספת מעלית MRL חשמלית 8 תחנות לפי דרישות",
    location: "ראשון לציון",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-58.JPG-AxHMlz4khYgLvzF1RO9vGSWXarTQi3.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-59.JPG-BjDZc9GXAOtiP27JDJM0u4d924qlq7.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-60.JPG-9nbipIaiAt5xjOB2vRd3Wm0Oolr8Ia.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-61.JPG-5yQcMqxpS8tzSY4cHbYttGEWBPJkTw.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-62.JPG-LyMHuIjvxg4DJeja5GV0CjykIb8Qpe.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-64.JPG-71DeZh6p9UyvPvuZLxGXzPWrNAdjHQ.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-66.JPG-0CLDDSR1LpOCzYOLPDRpFi8KyIrNc9.jpeg",
    ],
  },
  {
    id: "modiin-nahal-tzin",
    title: "בניין משותף - נחל צין, מודיעין",
    description: "מעלית MRL בתוך פיר קונסטרטיבי מחופה זכוכית חלבית. מעלית יחודית המאפשרת תא גדול יחסית לשטח הפיר שנבנה בין המדרגות",
    location: "מודיעין",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-10.JPG-A6HjWIOH51Ar7lA9VOZahKGVIkxOsu.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-11.JPG-shp6xOoLxjF1SyJMG2iN8DXKtbWOT0.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-12.JPG-wDcggyJ7mI3w1B2FL7RQLzwM28L42J.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-13.JPG-kG4q8LaA2fyxBjju7vrrWGm1Zj7JCa.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-14.JPG-30Xk985QNma7KeW5OoSvj0NhZE7N08.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-15.JPG-m5r8hoE5XUq8VYBFkDLWflkV3WRU6g.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-16.JPG-oi1Dmdjs0NJ0AshER9ddvqAG9MpRM4.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-17.JPG-hgc0oV6xOvlYTaDEPpnwJ6iRLWvLnE.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g%26m-20.JPG-UVou7Ac214N0IJ4ZYGesq1oVbZbjes.jpeg",
    ],
  },
];

// Gallery images for the bottom carousel
const galleryImages = [
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/1.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/10.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/2.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/3.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/4.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/5.jpeg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/6.jpeg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/7.jpeg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/8.jpeg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/9.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/11.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/12.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/13.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/14.jpg",
  "https://q4oj3jzxjsqyzok1.public.blob.vercel-storage.com/15.jpg"
  
  
];

// Project Card with mini carousel
function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image Carousel */}
      <div className="relative aspect-[4/3] bg-muted">
        <Image
          src={project.images[currentIndex]}
          alt={`${project.title} - תמונה ${currentIndex + 1}`}
          fill
          className="object-cover"
        />
        
        {/* Navigation arrows */}
        {project.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="תמונה קודמת"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="תמונה הבאה"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Image counter */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
          {currentIndex + 1} / {project.images.length}
        </div>
      </div>

      {/* Project info */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-card-foreground mb-2">{project.title}</h2>
        <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
        <div className="flex items-center gap-1 text-sm text-primary">
          <MapPin className="w-4 h-4" />
          <span>{project.location}</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Gallery navigation - show 1 image on mobile, 3 on desktop
  const imagesPerViewDesktop = 3;
  const maxGalleryIndexDesktop = Math.max(0, galleryImages.length - imagesPerViewDesktop);

  const nextGallery = () => {
    setGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGallery = () => {
    setGalleryIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Desktop carousel navigation (moves by 3)
  const nextGalleryDesktop = () => {
    setGalleryIndex((prev) => Math.min(prev + 1, maxGalleryIndexDesktop));
  };

  const prevGalleryDesktop = () => {
    setGalleryIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
  
    <main id="main-content" className="min-h-screen bg-background ">
      <Navbar />
      
        {/* Header */}
        {/* <section className="relative py-20 overflow-hidden"> */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-qzVHeJlammwXRBQc6sGw2EnsOl8W9w.jpeg"
              alt="רקע מעלית"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-primary/85" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">הפרויקטים שלנו</h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              צפו בפרויקטים שביצענו - התקנת מעליות ומעלונים בבתים פרטיים ובניינים קיימים
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        {/* <section className="py-16"> */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Gallery Carousel */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              עוד קצת תמונות של המעלונים שלנו
            </h2>

            <div className="relative">
              {/* Mobile: Show single image */}
              <div className="md:hidden overflow-hidden px-12">
                <div
                  className="cursor-pointer mx-auto max-w-sm"
                  onClick={() => openLightbox(galleryIndex)}
                >
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src={galleryImages[galleryIndex]}
                      alt={`תמונת גלריה ${galleryIndex + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center mt-4 text-sm text-muted-foreground">
                    {galleryIndex + 1} / {galleryImages.length}
                  </div>
                </div>
                
                {/* Mobile navigation arrows */}
                <button
                  onClick={prevGallery}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center text-primary-foreground shadow-lg transition-colors z-10"
                  aria-label="הקודם"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={nextGallery}
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center text-primary-foreground shadow-lg transition-colors z-10"
                  aria-label="הבא"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>

              {/* Desktop: Carousel with 3 images */}
              <div className="hidden md:block">
                <div className="overflow-hidden">
                  <div 
                    className="flex gap-6 transition-transform duration-300"
                    style={{ transform: `translateX(${galleryIndex * (100 / imagesPerViewDesktop + 2)}%)` }}
                  >
                    {galleryImages.map((image, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 w-[calc(33.333%-1rem)] cursor-pointer"
                        onClick={() => openLightbox(index)}
                      >
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden hover:shadow-xl transition-shadow">
                          <Image
                            src={image}
                            alt={`תמונת גלריה ${index + 1}`}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-300"
                            loading={index < 6 ? "eager" : "lazy"}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desktop navigation arrows */}
                <button
                  onClick={prevGalleryDesktop}
                  disabled={galleryIndex === 0}
                  className="absolute right-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed rounded-full flex items-center justify-center text-primary-foreground shadow-lg transition-colors z-10"
                  aria-label="הקודם"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  onClick={nextGalleryDesktop}
                  disabled={galleryIndex >= maxGalleryIndexDesktop}
                  className="absolute left-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed rounded-full flex items-center justify-center text-primary-foreground shadow-lg transition-colors z-10"
                  aria-label="הבא"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Dots indicator */}
                <div className="flex justify-center gap-1 mt-8">
                  {Array.from({ length: maxGalleryIndexDesktop + 1 }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setGalleryIndex(index)}
                      className="min-w-[48px] min-h-[48px] flex items-center justify-center"
                      aria-label={`עבור לתמונה ${index + 1}`}
                    >
                      <span className={`w-3 h-3 rounded-full transition-colors ${
                        index === galleryIndex ? "bg-primary" : "bg-border hover:bg-primary/50"
                      }`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">רוצים מעלית גם אצלכם?</h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              צרו איתנו קשר לקבלת ייעוץ והצעת מחיר ללא התחייבות
            </p>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <a href="/contact">צרו קשר</a>
            </Button>
          </div>
        </section>

        {/* Lightbox Modal */}
        {lightboxOpen && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 left-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="סגור"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevLightbox(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="תמונה קודמת"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div 
              className="relative w-full max-w-4xl h-[80vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[lightboxIndex]}
                alt={`תמונה ${lightboxIndex + 1}`}
                fill
                className="object-contain"
              />
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); nextLightbox(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="תמונה הבאה"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-lg">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </div>
        )}
      
      <Footer />
    </main>
  );
}
