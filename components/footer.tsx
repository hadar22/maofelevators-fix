import Link from "next/link";
import Image from "next/image";
import { Facebook, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="text-right">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo_maof-removebg-preview-aVxpXdAd452QmGjQH4dWSUoPJ4DaJ2.png"
              alt="מעוף מעליות"
              width={120}
              height={50}
              className="h-12 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              מתמחים בהתקנת מעליות בבניינים קיימים ברחבי הארץ. 
              פתרונות מותאמים אישית, איכות ללא פשרות.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-right">
            <h2 className="font-bold text-lg mb-4">קישורים מהירים</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  בית
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  שירותים
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  פרויקטים
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  צור קשר
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  הצהרת נגישות
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-right">
            <h2 className="font-bold text-lg mb-4">צרו קשר</h2>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 justify-end">
                <span className="text-primary-foreground/80">03-5618432</span>
                <Phone className="w-4 h-4 text-accent" />
              </li>
              <li className="flex items-center gap-2 justify-end">
                <span className="text-primary-foreground/80">maof.elevators1@gmail.com</span>
                <Mail className="w-4 h-4 text-accent" />
              </li>
              <li className="flex items-center gap-2 justify-end">
                <span className="text-primary-foreground/80">ישראל</span>
                <MapPin className="w-4 h-4 text-accent" />
              </li>
              <li>
                <Link
                  href="https://www.facebook.com/maofma"
                  className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  <span>עקבו אחרינו בפייסבוק</span>
                  <Facebook className="w-5 h-5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-primary-foreground/80 text-sm">
            © {new Date().getFullYear()} מעוף מעליות. כל הזכויות שמורות.
          </p>
        </div>
      </div>
    </footer>
  );
}
