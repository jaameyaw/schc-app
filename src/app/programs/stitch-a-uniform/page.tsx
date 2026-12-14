import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABanner from "@/components/home/CTABanner";
import SlideCarousel from "./components/SlideCarousel";
import CampaignRounds from "./components/CampaignRounds";
import GiveSection from "./components/GiveSection";
import { campaign, slides } from "@/data/stitchAUniform";

export const metadata: Metadata = {
  title: "Stitch-a-Uniform Campaign | Sylfi's Child Health Corner",
  description:
    "Sylfi's Child Health Corner is providing free school uniforms to pupils in government schools. See the story, follow each campaign round, and help stitch the next uniform.",
  alternates: {
    canonical: campaign.href,
  },
  openGraph: {
    title: "Stitch-a-Uniform Campaign | Sylfi's Child Health Corner",
    description: campaign.slogan,
    url: campaign.href,
    siteName: "Sylfi's Child Health Corner",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: slides[0].src,
        width: slides[0].width,
        height: slides[0].height,
        alt: "The Journey to School: Stitch-a-Uniform Campaign",
      },
    ],
  },
};

export default function StitchAUniformPage() {
  return (
    <>
      <PageHero
        tag="Featured Campaign"
        title={campaign.title}
        subtitle={campaign.slogan}
        imageSrc="/images/about-pg-imgs/stitch-a-uniform.jpeg"
        imageAlt="Children receiving school uniforms"
        imagePriority
      />

      <section
        aria-labelledby="campaign-story-heading"
        className="relative overflow-x-clip bg-gradient-to-b from-light-bg to-white py-14 sm:py-20"
      >
        <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-12">
          <div className="mb-8 sm:mb-10">
            <SectionHeader
              tag="The Story"
              title="Why a Uniform Matters"
              subtitle="Swipe or use the arrows to follow the story."
              headingId="campaign-story-heading"
            />
          </div>
          <SlideCarousel slides={slides} label="Stitch-a-Uniform campaign story" />
        </div>
      </section>

      <CampaignRounds />
      <GiveSection />
      <CTABanner />
    </>
  );
}
