import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL('https://maofelevators.com'),
  title: "צור קשר | מעוף מעליות",
  description: "צרו קשר עם מעוף מעליות לקבלת ייעוץ והצעת מחיר להתקנת מעלית בבניין קיים. שירות מקצועי ואמין.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
