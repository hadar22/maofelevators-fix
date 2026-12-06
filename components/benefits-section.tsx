import { TrendingUp, Heart, Building, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: TrendingUp,
    title: "ערך דירה",
    description: "הוספת מעלית גורמת לעליית ערך הדירה בשיעורים משמעותיים שבין 15%-30%",
  },
  {
    icon: Heart,
    title: "איכות חיים",
    description: "אנחנו אוהבים קידמה ולכן הוספת מעלית משדרגת לנו את איכות החיים",
  },
  {
    icon: Building,
    title: "יסודות הבניין",
    description: "הוספת מעלית לבניין קיים תורמת לחיזוק היסודות כחלק מעבודות ההתקנה",
  },
  {
    icon: Sparkles,
    title: "אטרקטיביות",
    description: "כשיש מעלית בבניין הדירה הופכת להיות אטרקטיבית יותר לרוכשים פוטנציאלים.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            למה להוסיף מעלית לבניין?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            הוספת מעלית לבניין קיים מביאה יתרונות רבים לדיירים ולבעלי הדירות
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group bg-card border-border hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
