import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { 
  Phone, 
  MapPin, 
  FileText, 
  Hammer, 
  Building2, 
  Package, 
  Wrench, 
  Zap,
  ClipboardCheck,
  KeyRound,
  HeartHandshake,
  CheckCircle2
} from "lucide-react";

export const metadata = {
  title: "התהליך שלנו | מעוף מעליות",
  description: "מהשיחה הראשונה ועד למסירת המפתח - כך עובד תהליך התקנת מעלית בבניין קיים עם מעוף מעליות.",
  alternates: {
    canonical: "/process",
  },
};

const steps = [
  {
    number: 1,
    icon: Phone,
    title: "יצירת קשר",
    description: "מתקשרים או שולחים טופס לחברת מעוף מעליות. לבקשת התחלת התהליך אנו זקוקים רק לשם, מספר טלפון, וכתובת.",
  },
  {
    number: 2,
    icon: MapPin,
    title: "הגעה של איש מקצוע",
    description: "נציג מטעם החברה מגיע בחינם לצורך מדידות, חלופות והתסכלות על השטח. הוא מכין סרטוט של המקום כדי לדעת גדלים אפשריים למעלית.",
  },
  {
    number: 3,
    icon: FileText,
    title: "הצעת מחיר",
    description: "אחרי שיש גדלים והבנה מה בדיוק נדרש כדי להוסיף מעלית, הלקוח מקבל הצעת מחיר המותאמת למקום.",
  },
  {
    number: 4,
    icon: ClipboardCheck,
    title: "חתימה על חוזה",
    description: "הלקוח הבין שהצעת המחיר של חברת מעוף מעליות היא הכי טובה והגיונית. החברה מנפיקה חוזה לפרויקט.",
  },
  {
    number: 5,
    icon: FileText,
    title: "התחלת עבודה",
    description: "תכנון הנדסי מוקדם לאחר המדידות בשטח ובדיקת חלופות. הכנת תוכנית הגשה לעירייה לקבלת היתר בנייה.",
  },
  {
    number: 6,
    icon: Building2,
    title: "תכנון הפרויקט",
    description: "אחרי קבלת ההיתר ואישור תחילת העבודה, מגיעים שוב לשטח למדידות וחפירת בור היסוד לפיר. הקמת/בניית הפיר בהתאם לשטח.",
  },
  {
    number: 7,
    icon: Package,
    title: "הזמנה וייבוא",
    description: "הזמנה וייבוא חלקי המעלית או ייבוא קומפלט של המעלית מהחברות האירופאיות האיכותיות ביותר.",
  },
  {
    number: 8,
    icon: Hammer,
    title: "הרכבה בשטח",
    description: "הרכבה בשטח, חיפוי הפיר וגמר עבודות הבינוי.",
  },
  {
    number: 9,
    icon: Wrench,
    title: "התקנת מערכות",
    description: "התקנת מערכות המעלית ותא המעלית.",
  },
  {
    number: 10,
    icon: Zap,
    title: "חיבור חשמל",
    description: "הזמנת חברת החשמל לצורך קבלת טופס 4, ולאחר מכן הרצת המערכות לאחר ההתקנה.",
  },
  {
    number: 11,
    icon: CheckCircle2,
    title: "בדיקת מכון התקנים",
    description: "הזמנת מכון התקנים לבדיקה ואישור המעלית לנסיעה.",
  },
  {
    number: 12,
    icon: KeyRound,
    title: "מסירת המעלית",
    description: "בעת המסירה מתבצע גם הסבר על תפעול המעלית ושימוש נכון.",
  },
  {
    number: 13,
    icon: HeartHandshake,
    title: "ליווי צמוד",
    description: "מתן שירות מקצועי לאורך כל הדרך ושירות תחזוקה שוטף.",
  },
];

export default function ProcessPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-FDh6O4GZL1IpTBSnkeSsbxtsgDNJuk.jpg"
            alt="רקע תהליך התקנת מעלית"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6">
            התהליך שלנו
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            מהשיחה הראשונה ועד למסירת המפתח - כך עובד תהליך התקנת המעלית
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-foreground leading-relaxed">
            הבנתם שאתם זקוקים למעלית - מעלית בבניין ישן, מעלית בבניין קיים, מעלית בפנטהאוז, מעלית בבית פרטי. 
            חברת מעוף מעליות כאן בשביל להגשים לכם את החלום בצורה הטובה ביותר והמקצועית ביותר עם יחסי אנוש מצויינים.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16 text-foreground">
            אז מה השלבים להוספת מעלית?
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute right-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
            
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="relative flex gap-6 md:gap-8"
                >
                  {/* Step number circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">
                      {step.number}
                    </div>
                  </div>
                  
                  {/* Content card */}
                  <div className="flex-1 bg-card p-6 rounded-xl border border-border hover:border-primary hover:shadow-md transition-all duration-300 mb-4">
                    <div className="flex items-center gap-3 mb-3">
                      <step.icon className="w-6 h-6 text-primary" />
                      <h3 className="text-xl font-bold text-card-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
