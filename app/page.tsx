import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { ServiceLinksSection } from '@/components/home/ServiceLinksSection';
import { GroupSatCallout } from '@/components/home/GroupSatCallout';
import { MissionSection } from '@/components/home/MissionSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CTASection } from '@/components/home/CTASection';
import { HomeFaq } from '@/components/home/HomeFaq';
import { StructuredData } from '@/components/StructuredData';

const title = 'Math, SAT & SSAT Tutoring in Honolulu | KHM Tutoring';
const description = "One-on-one K-12 tutoring in Honolulu for math, SAT, SSAT, AP and English. In person in Kaka'ako or online across Hawaii. Book a free consultation.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_US',
    siteName: 'KHM Tutoring',
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'KHM Tutoring - Expert Tutors in Hawaii' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

export default function Home() {
  return (
    <>
      <StructuredData type="home" />
      <div className="bg-background">
        <HeroSection />
        <ServiceLinksSection />
        <GroupSatCallout />
        <MissionSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <HomeFaq />
        <CTASection />
      </div>
    </>
  );
}
