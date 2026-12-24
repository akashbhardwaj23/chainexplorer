import { AvailableChainData } from "@/components/landing/availablechaindata";
import { LandingPageHero } from "@/components/landing/landingPage";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1392px] px-4 pb-16 sm:px-6">
      <LandingPageHero />
      <AvailableChainData />
          </main>
  );
}
