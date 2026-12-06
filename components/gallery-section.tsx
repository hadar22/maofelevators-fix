"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

const projects = [
  {
    id: 1,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maa.JPG-EIoQt7SxXaAsWprCooNuAMGnILkCCX.jpeg",
    alt: "מעלית זכוכית עגולה יוקרתית",
    title: "מעלית פנורמית",
    description: "מעלית זכוכית עגולה בבית פרטי",
  },
  {
    id: 2,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/13-NTRChxXthaF2ARyNdld3thYh7hKa3F.jpg",
    alt: "מעלית זכוכית פנימית",
    title: "מעלית פנימית",
    description: "התקנה בבניין מגורים קיים",
  },
  {
    id: 3,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-QEZsI5VvCDSzZuxUHUqK1ZxWdF8Ocn.jpg",
    alt: "מעלית חיצונית",
    title: "מעלית חיצונית",
    description: "פיר מעלית חיצוני עם זכוכית",
  },
];

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<typeof projects[0] | null>(null);

  return (
    <section id="gallery" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            הפרויקטים שלנו
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            צפו במבחר מהפרויקטים שביצענו - מעליות מעוצבות המשתלבות בצורה מושלמת בבניינים קיימים
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedImage(project)}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-card shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={project.src}
                alt={project.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-right translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-primary-foreground mb-1">
                  {project.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  {project.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-muted-foreground">
            יש לנו עוד פרויקטים רבים - צרו קשר לצפייה בתיק העבודות המלא
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 left-4 text-background hover:text-accent transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1200}
              height={800}
              className="object-contain w-full h-auto max-h-[80vh] rounded-lg"
            />
            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-background">
                {selectedImage.title}
              </h3>
              <p className="text-background/80">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
