import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { AnnouncementBanner } from '@/components/AnnouncementBanner';
import { Footer } from '@/components/Footer';
import { HideOnStaff } from '@/components/staff/HideOnStaff';
import { Analytics } from '@/components/Analytics';
import { StructuredData } from '@/components/StructuredData';
import { GOOGLE_ADS_ID, GOOGLE_ANALYTICS_ID } from '@/lib/analytics';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2a476f',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.khmtutoring.com'),
  title: {
    default: 'Math Tutoring & SAT Prep in Honolulu | KHM Tutoring',
    template: '%s | KHM Tutoring Hawaii',
  },
  description: 'One-on-one math tutoring and Digital SAT prep in Honolulu, with online lessons across Hawaiʻi. Contact KHM to plan a first session.',
  keywords: ['hawaii tutoring', 'tutoring hawaii', 'honolulu tutoring', 'math tutoring honolulu', 'hawaii tutors', 'tutors in hawaii', 'oahu tutoring', 'honolulu math tutor', 'SAT prep hawaii', 'SSAT tutor honolulu', 'math tutor oahu', 'english tutor hawaii'],
  authors: [{ name: 'KHM Tutoring' }],
  creator: 'KHM Tutoring',
  publisher: 'KHM Tutoring',
  icons: {
    icon: { url: '/favicon.png', type: 'image/png' },
    apple: '/khm-tutoring-favicon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.khmtutoring.com',
    siteName: 'KHM Tutoring',
    title: 'Math Tutoring & SAT Prep in Honolulu | KHM Tutoring',
    description: 'One-on-one math tutoring and Digital SAT prep in Honolulu, with online lessons across Hawaiʻi. Contact KHM to plan a first session.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KHM Tutoring - Expert Tutors in Hawaii',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Math Tutoring & SAT Prep in Honolulu | KHM Tutoring',
    description: 'Personalized math tutoring and one-on-one Digital SAT prep in Honolulu, with online tutoring available across Hawaiʻi.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.khmtutoring.com',
  },
};

export default function RootLayout({
  children,
  documentHead,
}: {
  children: React.ReactNode;
  documentHead: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          id="google-tag-config"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              window.gtag('js', new Date());
              window.gtag('config', '${GOOGLE_ADS_ID}');
              window.gtag('config', '${GOOGLE_ANALYTICS_ID}');
            `,
          }}
        />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} />
        <StructuredData type="organization" />
        {documentHead}
      </head>
      <body className="min-h-screen bg-background antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-lg">Skip to content</a>
        <HideOnStaff>
          <Navigation />
          <AnnouncementBanner />
        </HideOnStaff>
        <main id="main-content" className="min-h-screen">{children}</main>
        <HideOnStaff>
          <Footer />
        </HideOnStaff>
        <Analytics />
      </body>
    </html>
  );
}
