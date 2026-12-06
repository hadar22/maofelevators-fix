"use client";

import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const downloads = [
  {
    title: "כבלי פלדה במעליות",
    description: "מדריך טכני מקיף על כבלי פלדה למעליות - PFEIFER DRAKO",
    fileName: "SteelRopes.pdf",
    fileSize: "2.8 MB",
    category: "מדריכים טכניים",
  },
  {
    title: "אקוסטיקה במעליות - חלק 1",
    description: "מסמך טכני בנושא אקוסטיקה ורעש במערכות מעליות",
    fileName: "acoustics.pdf",
    fileSize: "1.2 MB",
    category: "מדריכים טכניים",
  },
  {
    title: "אקוסטיקה במעליות - חלק 2",
    description: "המשך המסמך הטכני בנושא אקוסטיקה ורעש",
    fileName: "acoustics2.pdf",
    fileSize: "1.0 MB",
    category: "מדריכים טכניים",
  },
  {
    title: "מעליות כבאים",
    description: "ת\"י 2481 חלק 72 - דרישות בטיחות למעליות כבאים",
    fileName: "firemen-lifts.pdf",
    fileSize: "1.5 MB",
    category: "תקנים ותקנות",
  },
  {
    title: "אמצעי זהירות",
    description: "הנחיות בטיחות ואמצעי זהירות בעבודה עם מעליות",
    fileName: "precautions.pdf",
    fileSize: "0.8 MB",
    category: "בטיחות",
  },
  {
    title: "מבוא למעליות",
    description: "מסמך מבוא והיכרות עם עולם המעליות",
    fileName: "introduction-blocked.pdf",
    fileSize: "1.1 MB",
    category: "מדריכים טכניים",
  },
  {
    title: "תקן נגישות לאנשים עם מוגבלות",
    description: "דרישות נגישות במעליות לאנשים עם מוגבלות",
    fileName: "standard-disabled.pdf",
    fileSize: "1.3 MB",
    category: "תקנים ותקנות",
  },
  {
    title: "מעלית שבת הידראולית",
    description: "מפרט טכני למעליות שבת הידראוליות",
    fileName: "hydraulic-sabbath.pdf",
    fileSize: "0.9 MB",
    category: "מעליות שבת",
  },
  {
    title: "מעלית שבת חשמלית",
    description: "מפרט טכני למעליות שבת חשמליות",
    fileName: "electric-sabbath.pdf",
    fileSize: "0.9 MB",
    category: "מעליות שבת",
  },
  {
    title: "ציוד הגנה מפני נפילה",
    description: "דרישות לציוד הגנה מנפילה בעבודות מעליות",
    fileName: "fall-protection.pdf",
    fileSize: "1.0 MB",
    category: "בטיחות",
  },
  {
    title: "תקנות בנייה",
    description: "תקנות בנייה הנוגעות להתקנת מעליות",
    fileName: "construction-regulations.pdf",
    fileSize: "1.4 MB",
    category: "תקנים ותקנות",
  },
];

export function DownloadsSection() {
  return (
    <section id="downloads" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            מרכז הידע
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            קבצים להורדה
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            מסמכים טכניים, מדריכים ומידע מקצועי בנושא מעליות
          </p>
        </div>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {downloads.map((file, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl border border-border p-6 hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              {/* Category Badge */}
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium mb-4">
                {file.category}
              </span>

              {/* Icon & Title */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-card-foreground mb-1 group-hover:text-primary transition-colors">
                    {file.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {file.fileSize}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                {file.description}
              </p>

              {/* Download Button */}
              <a
                href={`/downloads/${file.fileName}`}
                download
                className="w-full"
              >
                <Button
                  variant="outline"
                  className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Download className="w-4 h-4 ml-2" />
                  הורדה
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* Info Text */}
        <p className="text-center text-muted-foreground text-sm mt-8">
          לקבצים נוספים או שאלות טכניות, אנא{" "}
          <a href="/contact" className="text-primary underline hover:text-primary/80">
            צרו קשר
          </a>
        </p>
      </div>
    </section>
  );
}
