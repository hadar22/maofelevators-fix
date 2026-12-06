import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Wrench,
  Building2,
  FileCheck,
  Footprints,
  Cog,
  Headphones,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "השירותים שלנו | מעוף מעליות",
  description: "מגוון רחב של שירותי מעליות מקצועיים - מתכנון ועיצוב ועד התקנה ותחזוקה שוטפת של מעליות בבניינים קיימים.",
  alternates: {
    canonical: "/services",
  },
};

const elevatorTypes = [
  {
    title: "מעלית הידראולית",
    description:
      "מעליות הידראוליות נחשבות לפתרון אמין ואיכותי בבניינים קיימים או בבתים פרטיים.",
    features: [
      "מתאימה לבניינים של עד 6 קומות או 7 תחנות",
      "מהירות ממוצעת של 0.62 מטר לשנייה",
      "ניצול אופטימלי של שטח הפיר",
      "אין צורך במשקל נגדי",
      "פיר קטן מאפשר תא גדול",
    ],
    mechanism: "מבוסס על משאבה חשמלית ובוכנה הידראולית",
  },
  {
    title: "מעלית חשמלית",
    description: "מעליות חשמליות מתאימות לכל הגבהים עם מהירויות שונות.",
    features: [
      "מתאימה לכל הגבהים",
      "מהירות 0.8 עד 2.5 מטר לשנייה",
      "מנוע וגיר חשמליים",
      "אמינות גבוהה",
    ],
    mechanism: "מבוסס על מנוע וגיר חשמליים בחדר מכונות",
  },
  {
    title: "מעלית MRL",
    description:
      "מעליות MRL הן מעליות חשמליות שאינן מצריכות חדר מכונות, מה שחוסך מקום.",
    features: [
      "ללא חדר מכונות - חוסך מקום",
      "נסיעה חלקה כמעט ללא עצירה מורגשת",
      "בפסגה הטכנולוגית של תחום המעליות",
      "חסכונית באנרגיה",
      "מערכת גיבוי לחילוץ אוטומטי",
      "מהירות 1.0 עד 2.5 מטר לשנייה",
    ],
    mechanism: 'מנוע ממוקם בתוך הפיר, מופעל ע"י בקר תדר משוכלל',
  },
  {
    title: "מעלון",
    description:
      "מעלונים מתאימים לשינוע נוסעים לגבהים קטנים - פנטהאוזים, וילות, דופלקסים ובתים פרטיים.",
    features: [
      "מחיר נמוך משמעותית ממעלית",
      "לא זקוק לבור כמו מעלית",
      "מתאים לעד 3 תחנות",
      "ניתן להתאים לעיצוב הבית",
      "פתרון נגישות במחיר סביר",
    ],
    mechanism: "הינע הידראולי עם מנוע חד פאזי, מהירות 0.15 מ'/ש'",
  },
];

const services = [
  {
    icon: Wrench,
    title: "התקנת מעליות",
    description: "התקנת כל סוגי המעליות - הידראוליות, חשמליות, MRL ומעלונים",
  },
  {
    icon: Building2,
    title: "בניית פיר מעלית",
    description:
      "תכנון ובניית פיר פנימי או חיצוני בהתאם לתקנות הבניה ואישורי כיבוי האש",
  },
  {
    icon: FileCheck,
    title: "הוצאת היתרי בנייה",
    description: "הגשת בקשה לקבלת היתר בנייה מהרשות המקומית בשמכם",
  },
  {
    icon: Footprints,
    title: "שינוי מהלך מדרגות",
    description: "התאמת מהלך המדרגות לאפשר מיקום נוח ואופטימלי למעלית",
  },
  {
    icon: Cog,
    title: "תכנון וייצור מעליות",
    description: "ייצור מעליות ברמת עיצוב גבוהה מחברות אירופאיות איכותיות",
  },
  {
    icon: Headphones,
    title: "שירות ותחזוקה",
    description: "בדיקות שגרתיות לפחות 6 פעמים בשנה וטיפול מונע ומשמר",
  },
];

export default function ServicesPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/14-JxslVR5Ry1prbJ3luCoCSp6OtCFsVW.jpg"
            alt="רקע שירותי מעליות"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6">
            השירותים שלנו
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            מגוון רחב של שירותי מעליות מקצועיים - מתכנון ועד תחזוקה שוטפת
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
            שירותי החברה
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            אנו מספקים מעטפת שירותים מלאה לכל צרכי המעליות שלכם
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elevator Types */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
            סוגי המעליות
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            ישנו מגוון רחב של סוגי מעליות בשוק - אנו מתקינים את כולן
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {elevatorTypes.map((type, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl border border-border hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-primary mb-3">
                  {type.title}
                </h3>
                <p className="text-foreground mb-4 leading-relaxed">
                  {type.description}
                </p>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2 font-medium">
                    מנגנון הפעלה:
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {type.mechanism}
                  </p>
                </div>
                <ul className="space-y-2">
                  {type.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shaft Building */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            בניית פיר מעלית
          </h2>
          <div className="bg-card p-8 rounded-xl border border-border">
            <p className="text-foreground leading-relaxed mb-6">
              כל מעלית נמצאת בתוך פיר שנבנה במיוחד עבורה. יש פיר חיצוני ופיר
              פנימי ובלבד שהיציאה והכניסה למעלית תהיה ממבוא המאפשר יציאה לרחוב,
              תמיד.
            </p>
            <p className="text-foreground leading-relaxed mb-6">
              הפיר חייב להיות ע"פ תקנות הבניה ולפי אישורי התקינה של כיבוי האש
              ומתאים לכל תנאי מזג האוויר כדי לשמור על המעלית שלא תפגע.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-secondary p-6 rounded-lg">
                <h3 className="font-bold text-foreground mb-2">פיר חיצוני</h3>
                <p className="text-muted-foreground text-sm">
                  פיר המעלית ימוקם מחוץ למבנה אבל עם קשר לחדר המדרגות.
                </p>
              </div>
              <div className="bg-secondary p-6 rounded-lg">
                <h3 className="font-bold text-foreground mb-2">פיר פנימי</h3>
                <p className="text-muted-foreground text-sm">
                  ימוקם בתוך חדר המדרגות או בתוך הדירה בפנטהאוזים ובבתים פרטיים.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standards Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-primary-foreground">
            כל ההתקנות בפיקוח מכון התקנים
          </h2>
          <p className="text-primary-foreground/90 leading-relaxed mb-8">
            מעלית היא מוצר שמחייב תכנון, יצור והרכבה לפי תקן ישראלי. רק חברה
            מורשה על ידי מכון התקנים רשאית להתקין מעליות ו/או מעלונים. כל מעלית
            חדשה חייבת להיבדק בדיקה ראשונית ע"י מכון התקנים.
          </p>
          <p className="text-primary-foreground/80 text-sm">
            * פעם בחצי שנה מתבצעת בדיקת בטיחות של המעלית ע"י בודק מעליות מוסמך
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-foreground">
            מעוניינים לשמוע עוד?
          </h2>
          <p className="text-muted-foreground mb-8">
            צרו איתנו קשר לקבלת ייעוץ והצעת מחיר ללא התחייבות
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              צור קשר
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
