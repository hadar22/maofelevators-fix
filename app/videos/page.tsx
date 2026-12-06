"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Play } from "lucide-react";
import Image from "next/image";

const videos = [
  {
    id: "rKS3yWZTbW4",
    title: "התקנת מעלית בבניין מגורים",
    description: "צפו בתהליך התקנת מעלית מודרנית בבניין קיים",
  },
  {
    id: "xXUzreziUn4",
    title: "פרויקט מעלית זכוכית",
    description: "מעלית זכוכית פנורמית - מהתכנון ועד ההפעלה",
  },
];

export default function VideosPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <Navbar />
      
         {/* Hero Section with background image */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-37bvToNIjLEAqtoEHzFTjpDZzCuw15.jpg"
            alt="רקע מעלית"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">
            הפרויקטים שלנו בוידאו
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            צפו בסרטונים מפרויקטים שביצענו - מהתכנון ועד ההפעלה
          </p>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow"
              >
                {/* YouTube Embed */}
                <div className="relative aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                
                {/* Video Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-accent mb-2">
                    <Play className="w-5 h-5" />
                    <span className="text-sm font-medium">סרטון</span>
                  </div>
                  <h2 className="text-xl font-bold text-card-foreground mb-2">
                    {video.title}
                  </h2>
                  <p className="text-muted-foreground">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center bg-secondary rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              רוצים לראות עוד?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              יש לנו עוד המון פרויקטים מרשימים. צרו איתנו קשר ונשמח להציג לכם עוד דוגמאות מעבודתנו.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              צרו קשר
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
