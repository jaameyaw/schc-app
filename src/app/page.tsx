import { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ImpactStats from "@/components/home/ImpactStats";
import CampaignTeaser from "@/components/home/CampaignTeaser";
import ProgramsPreview from "@/components/home/ProgramsPreview";
import AboutPreview from "@/components/home/AboutPreview";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTABanner";
import Newsletter from "@/components/home/Newsletter";
import DonateCTAPopup from "@/components/home/DonateCTAPopup";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <DonateCTAPopup />
      <Hero />
      <ImpactStats />
      <CampaignTeaser />
      <ProgramsPreview />
      <AboutPreview />
      <Testimonials />
      <CTABanner />
      <Newsletter />
    </>
  );
}
