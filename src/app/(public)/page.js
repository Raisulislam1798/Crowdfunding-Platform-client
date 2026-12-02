import HeroSlider from "@/components/home/HeroSlider";
import TopFundedCampaigns from "@/components/home/TopFundedCampaigns";
import TestimonialSlider from "@/components/home/TestimonialSlider";
import ExtraSections from "@/components/home/ExtraSections";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TopFundedCampaigns />
      <TestimonialSlider />
      <ExtraSections />
    </>
  );
}