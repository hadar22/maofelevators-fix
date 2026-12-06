import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { 
  Clock, 
  Award, 
  Users, 
  Lightbulb, 
  Shield, 
  HeartHandshake 
} from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "אודות | מעוף מעליות",
  description: "מעוף מעליות - חברה משפחתית בעלת יותר מ-30 שנות ניסיון בייצור, עיצוב והתקנה של מעליות בבניינים קיימים.",
  alternates: {
    canonical: "/about",
  },
}
const features = [
  {
    icon: Clock,
    title: "ניסיון",
    description: "מעוף מעליות הינה חברה משפחתית בעלת יותר מ-30 שנות ניסיון ומוניטין בייצור, בעיצוב ובהתקנה של מעליות.",
  },
  {
    icon: Lightbulb,
    title: "תפירה אישית",
    description: "אנשי המקצוע שלנו מומחים בתפירה אישית של המעלית הכי כדאית למקום ולכן כל מעלית מיוצרת בהתאמה יחודית ומדויקת לדרישות הלקוח.",
  },
  {
    icon: HeartHandshake,
    title: "יחס אישי",
    description: "היחס האישי אצלנו מבטיח טיפול צמוד ומקצועי בכל פרויקט - לשביעות רצון כל הלקוחות. הצוות שלנו עושה את המרב והמיטב ומגשימים את החלום של הלקוח כל פעם מחדש.",
  },
  {
    icon: Users,
    title: "ייעוץ והדרכה",
    description: "השירות כולל ייעוץ והדרכה, ליווי מקצועי צמוד של ועד הבית, ניסוח פרוטוקול החלטות והנפקת היתרי בנייה ממהנדסים, מיועצים ומעירייות.",
  },
  {
    icon: Award,
    title: "סטנדרט גבוה",
    description: "מעוף מעליות מייצרת מעליות ברמה גבוהה, תוך שימוש ברכיבים איכותיים. רכיבי המעליות של מעוף מעליות מגיעים מהחברות הגדולות ביותר בתחום, דבר המאפשר גמישות בתכנון, בייצור ובהתקנה.",
  },
  {
    icon: Shield,
    title: "אחריות",
    description: "לאחר ההתקנה, אנשי המקצוע שלנו נותנים הסברי שימוש ותחזוקה מונעת - החברה נותנת אחריות בסיסית לשנתיים מתום ההתקנה. מעוף מעליות מחוייבת למתן שירות מקצועי לאורך כל הדרך.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0">
             <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-zlVpsVvQn0bBARttSA3jzwKGsUOpIj.jpeg"
            alt="רקע מעלית"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6">
            אודות מעוף מעליות
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            חברה משפחתית בעלת יותר מ-30 שנות ניסיון ומוניטין בייצור, בעיצוב ובהתקנה של מעליות
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Intro Text */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed">
              הבנתם שאתם זקוקים למעלית - מעלית בבניין ישן, מעלית בבניין קיים, מעלית בפנטהאוז, מעלית בבית פרטי. 
              חברת מעוף מעליות כאן בשביל להגשים לכם את החלום בצורה הטובה ביותר והמקצועית ביותר עם יחסי אנוש מצויינים.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-card-foreground mb-4">
                  {feature.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">30+</div>
              <div className="text-muted-foreground">שנות ניסיון</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">פרויקטים</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">שביעות רצון</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2</div>
              <div className="text-muted-foreground">שנות אחריות</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}