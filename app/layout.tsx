import type { Metadata } from 'next'
import { Heebo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { AccessibilityWidget } from '@/components/accessibility-widget'

const heebo = Heebo({ 
  subsets: ["hebrew", "latin"],
  variable: '--font-heebo',
});

export const metadata: Metadata = {
   metadataBase: new URL('https://maofelevators.com'),
  title: 'מעוף מעליות | התקנת מעליות בבתים קיימים',
  description: 'מעוף מעליות - מומחים בהתקנת מעליות בבניינים קיימים. שירות מקצועי, איכותי ואמין.',
  // generator: 'v0.app',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      {
        url: '/maofNew3.ico',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/maofNew3.ico',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/maofNew3.ico',
        type: 'image/svg+xml',
      },
    ],
    apple: '/maofNew3.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="he" dir="rtl" className="bg-background">
      <body className={`${heebo.variable} font-sans antialiased`}>
        <a href="#main-content" className="skip-to-content">
          דלג לתוכן הראשי
        </a>
        {children}
        <AccessibilityWidget />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
