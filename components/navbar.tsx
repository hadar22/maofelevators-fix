"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Right side for RTL */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_maof-new-2.PNG-HQiiVaIZkPh9uDUnDNai0WGwUkXs0g.png"
              alt="מעוף מעליות"
              width={160}
              height={56}
              className="h-14"
              style={{ width: 'auto', height: 'auto', maxHeight: '56px'  }}
            />
          </Link>

          {/* Desktop Navigation - Left side for RTL */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              בית
            </Link>
            
            <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
              אודות
            </Link>

            <Link href="/process" className="text-foreground hover:text-primary transition-colors font-medium">
              התהליך
            </Link>

            <Link href="/services" className="text-foreground hover:text-primary transition-colors font-medium">
              שירותים
            </Link>
            
            {/* Projects Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProjectsOpen(!projectsOpen)}
                className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium"
              >
                פרויקטים
                <ChevronDown className={`w-4 h-4 transition-transform ${projectsOpen ? "rotate-180" : ""}`} />
              </button>
              {projectsOpen && (
                <div className="absolute top-full right-0 mt-2 bg-card border border-border rounded-lg shadow-lg py-2 min-w-[140px]">
                  <Link
                    href="/projects"
                    className="block px-4 py-2 text-foreground hover:bg-muted transition-colors"
                    onClick={() => setProjectsOpen(false)}
                  >
                    תמונות
                  </Link>
                  <Link
                    href="/videos"
                    className="block px-4 py-2 text-foreground hover:bg-muted transition-colors"
                    onClick={() => setProjectsOpen(false)}
                  >
                    וידאו
                  </Link>
                </div>
              )}
            </div>

            <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              צור קשר
            </Link>
            
            <Link href="/login">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                כניסת לקוח
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="פתח תפריט"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              בית
            </Link>
            <Link
              href="/about"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              אודות
            </Link>
            <Link
              href="/process"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              התהליך
            </Link>
            <Link
              href="/services"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              שירותים
            </Link>
            <div>
              <button
                onClick={() => setProjectsOpen(!projectsOpen)}
                className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium py-2 w-full"
              >
                פרויקטים
                <ChevronDown className={`w-4 h-4 transition-transform ${projectsOpen ? "rotate-180" : ""}`} />
              </button>
              {projectsOpen && (
                <div className="pr-4 space-y-2 mt-2">
                  <Link
                    href="/projects"
                    className="block text-muted-foreground hover:text-foreground transition-colors py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    תמונות
                  </Link>
                  <Link
                    href="/videos"
                    className="block text-muted-foreground hover:text-foreground transition-colors py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    וידאו
                  </Link>
                </div>
              )}
            </div>
            <Link
              href="/contact"
              className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              צור קשר
            </Link>
            <Link href="/login" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-4">
                כניסת לקוח
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
