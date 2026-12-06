import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "סרטונים | מעוף מעליות",
  description: "סרטוני וידאו של מעליות מעוף - צפו במעליות שהתקנו ובתהליך העבודה שלנו.",
  alternates: {
    canonical: "/videos",
  },
};

export default function VideosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}