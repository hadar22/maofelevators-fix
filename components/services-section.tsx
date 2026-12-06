import { Wrench, Building2, FileCheck, Footprints, Cog, Headphones } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "התקנת מעליות",
    description: "התקנה מקצועית של מעליות חדישות בבניינים קיימים וחדשים",
  },
  {
    icon: Building2,
    title: "בניית פיר",
    description: "תכנון ובניית פיר מעלית המותאם למבנה הקיים",
  },
  {
    icon: FileCheck,
    title: "הוצאת היתרי בנייה",
    description: "טיפול מלא בכל ההיבטים הבירוקרטיים והרגולטוריים",
  },
  {
    icon: Footprints,
    title: "שינוי מהלך מדרגות",
    description: "התאמת חדר המדרגות לצורך התקנת המעלית",
  },
  {
    icon: Cog,
    title: "תכנון וייצור מעלית",
    description: "תכנון מותאם אישית וייצור מעליות באיכות גבוהה",
  },
  {
    icon: Headphones,
    title: "מתן שירות",
    description: "שירות תחזוקה ותמיכה לאורך כל חיי המעלית",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4 text-balance">
            שירותים
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            אנו מציעים מגוון רחב של שירותים בתחום המעליות
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-6 bg-card rounded-xl border border-border hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer"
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
  );
}
