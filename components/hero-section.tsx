"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, Star, Shield, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
function AnimatedCounter({
  end,
  duration = 2000,
  suffix = "",
}: {
  end: number;
  duration?: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("hero-stats");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}
export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maa.JPG-EIoQt7SxXaAsWprCooNuAMGnILkCCX.jpeg"
          alt="מעלית זכוכית מעוצבת"
          fill
          className="object-cover scale-110 animate-slow-zoom"
          priority
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-l from-primary/95 via-primary/80 to-primary/60" />
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-in-down">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="text-sm text-primary-foreground/90">
              שירות ברמה גבוהה
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight text-balance">
            התקנת מעליות
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-accent via-red-400 to-accent animate-gradient-x">
              בבתים קיימים
            </span>
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-primary-foreground/90 mb-10 leading-relaxed text-pretty animate-fade-in-up animation-delay-200 max-w-2xl mx-auto">
            אנו מתמחים בהתאמת פתרונות מעלית מודרניים לבניינים קיימים, תוך שדרוג
            איכות החיים והעלאת ערך הנכס שלכם
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center animate-fade-in-up animation-delay-400">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-10 py-7 text-lg font-bold w-full sm:w-auto shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transition-all duration-300 hover:scale-105"
            >
              <Link href="/projects">
                לפרויקטים שלנו
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground/20 px-10 py-7 text-lg font-semibold w-full sm:w-auto transition-all duration-300 hover:scale-105"
            >
              <Link href="/contact">
                <Phone className="w-5 h-5 ml-2" />
                התקשרו עכשיו
              </Link>
            </Button>
          </div>

          {/* Trust indicators with animated counters */}
          <div
            id="hero-stats"
            className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 animate-fade-in-up animation-delay-600"
          >
            <div className="flex flex-col items-center p-4 bg-primary-foreground/5 backdrop-blur-sm rounded-2xl border border-primary-foreground/10">
              <Clock className="w-6 h-6 text-accent mb-2" />
              <span className="text-3xl sm:text-4xl font-bold text-accent">
                <AnimatedCounter end={30} suffix="+" />
              </span>
              <span className="text-sm text-primary-foreground/80">
                שנות ניסיון
              </span>
            </div>
            <div className="flex flex-col items-center p-4 bg-primary-foreground/5 backdrop-blur-sm rounded-2xl border border-primary-foreground/10">
              <Shield className="w-6 h-6 text-accent mb-2" />
              <span className="text-3xl sm:text-4xl font-bold text-accent">
                <AnimatedCounter end={300} suffix="+" />
              </span>
              <span className="text-sm text-primary-foreground/80">
                פרויקטים
              </span>
            </div>
            <div className="flex flex-col items-center p-4 bg-primary-foreground/5 backdrop-blur-sm rounded-2xl border border-primary-foreground/10">
              <Star className="w-6 h-6 text-accent fill-accent mb-2" />
              <span className="text-3xl sm:text-4xl font-bold text-accent">
                <AnimatedCounter end={100} suffix="%" />
              </span>
              <span className="text-sm text-primary-foreground/80">
                שביעות רצון
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
