
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Accessibility, Phone, Mail, Calendar } from "lucide-react";

export const metadata = {
  title: "הצהרת נגישות | מעוף מעליות",
  description: "הצהרת נגישות של אתר מעוף מעליות בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות",
   alternates: {
    canonical: "/accessibility",
  },
};

export default function AccessibilityPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6">
                <Accessibility className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                הצהרת נגישות
              </h1>
              <p className="text-xl text-muted-foreground">
                מעוף מעליות מחויבת לנגישות האתר לאנשים עם מוגבלות
              </p>
            </div>

            {/* Content */}
            <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
              
              {/* Introduction */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">מבוא</h2>
                <p className="text-muted-foreground leading-relaxed">
                  חברת מעוף מעליות פועלת רבות על מנת להבטיח שהשירותים הדיגיטליים שלה יהיו נגישים לאנשים עם מוגבלות. 
                  אנו מאמינים שלכל אדם מגיעה גישה שווה ומלאה למידע ולשירותים המוצעים באתר. 
                  הנגשת האתר נעשתה בהתאם להמלצות התקן הישראלי (ת&quot;י 5568) לנגישות תכנים באינטרנט ברמת AA 
                  ומסמך WCAG2.0 הבינלאומי.
                </p>
              </div>

              {/* Accessibility Features */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">התאמות הנגישות באתר</h2>
                <p className="text-muted-foreground mb-4">באתר זה בוצעו התאמות הנגישות הבאות:</p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>התאמה לקוראי מסך ותוכנות עזר</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>ניווט באמצעות מקלדת בלבד</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>הגדלה והקטנה של טקסט</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>שינוי ניגודיות צבעים</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>הדגשת קישורים</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>שינוי גודל הסמן</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>פונט קריא</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>תיאור טקסטואלי לתמונות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>מבנה כותרות היררכי</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>קישור &quot;דלג לתוכן&quot; בראש הדף</span>
                  </li>
                </ul>
              </div>

              {/* How to use */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">כיצד להשתמש בתפריט הנגישות</h2>
                <p className="text-muted-foreground leading-relaxed">
                  באתר זה מותקן תפריט נגישות. לחיצה על כפתור הנגישות (סמל האדם בתחתית המסך משמאל) 
                  תפתח תפריט המאפשר התאמות שונות כגון: שינוי גודל הטקסט, הפעלת ניגודיות גבוהה, 
                  הדגשת קישורים, שינוי גודל הסמן ובחירת פונט קריא. 
                  ההגדרות נשמרות באופן אוטומטי לביקורים הבאים שלך באתר.
                </p>
              </div>

              {/* Keyboard Navigation */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">ניווט באמצעות מקלדת</h2>
                <p className="text-muted-foreground mb-4">ניתן לנווט באתר באמצעות המקלדת:</p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="bg-muted px-2 py-1 rounded text-sm font-mono">Tab</span>
                    <span>מעבר לאלמנט הבא</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-muted px-2 py-1 rounded text-sm font-mono">Shift + Tab</span>
                    <span>מעבר לאלמנט הקודם</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-muted px-2 py-1 rounded text-sm font-mono">Enter</span>
                    <span>הפעלת קישור או כפתור</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-muted px-2 py-1 rounded text-sm font-mono">Esc</span>
                    <span>סגירת חלונות קופצים</span>
                  </li>
                </ul>
              </div>

              {/* Browsers */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">דפדפנים נתמכים</h2>
                <p className="text-muted-foreground leading-relaxed">
                  האתר תומך בדפדפנים הנפוצים: Google Chrome, Mozilla Firefox, Microsoft Edge ו-Safari. 
                  מומלץ להשתמש בגרסה העדכנית ביותר של הדפדפן לחוויית גלישה מיטבית.
                </p>
              </div>

              {/* Contact */}
              <div className="bg-primary/5 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">פרטי קשר לפניות בנושא נגישות</h2>
                <p className="text-muted-foreground mb-6">
                  אם נתקלתם בבעיית נגישות באתר, או שיש לכם הצעות לשיפור, אנא פנו אלינו:
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {/*<div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                     <div>
                      <p className="font-medium text-foreground">טלפון</p>
                      <a href="tel:0548803490" className="text-primary hover:underline" dir="ltr">054-880-3490</a>
                    </div> */}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">דוא&quot;ל</p>
                      <a href="mailto:maof.elevators1@gmail.com" className="text-primary hover:underline">maof.elevators1@gmail.com</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Update Date */}
              <div className="flex items-center gap-3 text-muted-foreground pt-4 border-t border-border">
                <Calendar className="w-5 h-5" />
                <p>הצהרה זו עודכנה לאחרונה בתאריך: מאי 2026</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
