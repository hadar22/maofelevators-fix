"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "משפחת כהן",
    location: "תל אביב",
    text: "התקנו מעלית בבניין בן 40 שנה. העבודה הייתה מקצועית, נקייה ומהירה. הצוות היה אדיב והתוצאה מדהימה. ממליצים בחום!",
    rating: 5,
    project: "בניין מגורים, 4 קומות",
  },
  {
    name: "יהודה",
    location: "בני ברק",
    text: "הבנים שלך הם צוות יהלומים. אני מעריך אותם ואת העבודה שלהם ואת הרצון לתת כמה שניתן בלי סוף. הם לא באו לעבוד הם באו כדי לתת מוצר הכי טוב שאפשר. היו כאן המון בעיות והם תמיד רק רצו לתת את המקסימום מצידם. אני מודה לה' שאתם החברה שבנתה את המעלית, ואני לא רוצה לחשוב בכלל מה הייתי עובר אם זה היה חברה אחרת...",
    rating: 5,
    project: "בניין מגורים, 4 קומות",
  },
  {
    name: "ועד הבית",
    location: "רמת גן",
    text: "תהליך מקצועי מא׳ עד ת׳. עזרו לנו עם כל הבירוקרטיה, ההיתרים והתכנון. המעלית שודרגה את איכות החיים של כל הדיירים, במיוחד הקשישים.",
    rating: 5,
    project: "בניין משותף, 3 קומות",
  },
  {
    name: "יצחק",
    location: "הרצליה",
    text: "שירות יוצא מן הכלל! מהרגע הראשון הרגשנו שאנחנו בידיים טובות. המחיר היה הוגן והעבודה הושלמה בזמן. תודה רבה!",
    rating: 5,
    project: "בית פרטי, 2 תחנןת",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section className="py-20 bg-secondary/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold mb-2">המלצות</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            מה הלקוחות שלנו אומרים
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            אלפי לקוחות מרוצים בכל רחבי הארץ סומכים עלינו להתקנת המעלית שלהם
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-none shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-5">
                  {/* Quote Section */}
                  <div className="md:col-span-3 p-8 sm:p-12 relative">
                    <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/10" />
                    
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                      ))}
                    </div>
                    
                    <p className="text-xl sm:text-2xl text-card-foreground leading-relaxed mb-8 relative z-10">
                      {`"${testimonials[activeIndex].text}"`}
                    </p>
                    
                    <div>
                      <p className="font-bold text-lg text-card-foreground">
                        {testimonials[activeIndex].name}
                      </p>
                      <p className="text-muted-foreground">
                        {testimonials[activeIndex].location}
                      </p>
                      <p className="text-sm text-primary mt-1">
                        {testimonials[activeIndex].project}
                      </p>
                    </div>
                  </div>
                  
                  {/* Stats Section */}
                  <div className="md:col-span-2 bg-primary p-8 sm:p-12 flex flex-col justify-center text-primary-foreground">
                    <div className="space-y-8">
                      <div>
                        <p className="text-5xl font-bold mb-2">98%</p>
                        <p className="text-primary-foreground/80">מהלקוחות ממליצים עלינו</p>
                      </div>
                      <div>
                        <p className="text-5xl font-bold mb-2">4.9</p>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                            ))}
                          </div>
                          <span className="text-primary-foreground/80">דירוג ממוצע</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "bg-primary w-8"
                    : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`עבור להמלצה ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                index === activeIndex
                  ? "ring-2 ring-primary shadow-lg"
                  : "hover:ring-1 hover:ring-primary/30"
              }`}
              onClick={() => {
                setActiveIndex(index);
                setIsAutoPlaying(false);
              }}
            >
              <CardContent className="p-6">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {`"${testimonial.text}"`}
                </p>
                <div>
                  <p className="font-semibold text-card-foreground text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
