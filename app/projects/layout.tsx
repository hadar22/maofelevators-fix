import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "הפרויקטים שלנו | מעוף מעליות",
  description: "גלריית פרויקטים של מעוף מעליות - מעליות שהותקנו בבניינים קיימים. צפו בעבודות שביצענו.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}