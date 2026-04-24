import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { Button } from "@/components/Button";
import { internshipCards } from "@/data/internships";
import { JobCard } from "@/components/JobCard";
import { Hero } from "./Hero";
// import { Categories } from "./Categories";
import { Stats } from "./Stats";
// import { CTABanner } from "./CTABanner";
import { MissionVision } from "./MissionVision";
import { HowItWorks } from "./HowItWorks";
import { LatestJobOpenings } from "./Latestjobopenings";
import FaqSection from "./FAQ";
import CareerTipsSection from "./CareerTipsSection";



export function HomePage() {
  return (
    <main>
      <Hero />
      {/* <Stats /> */}
      <MissionVision/>
      <LatestJobOpenings/>
      <FaqSection/>
      <HowItWorks/>
      <CareerTipsSection/>
    </main>
  );
}