import { FinalTribute } from "@/components/home/FinalTribute";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroductionSection } from "@/components/home/IntroductionSection";
import { JourneySection } from "@/components/home/JourneySection";
import { MuseumPreview } from "@/components/home/MuseumPreview";
import { SpeechPreview } from "@/components/home/SpeechPreview";
import { TimelinePreview } from "@/components/home/TimelinePreview";
import { VisionWall } from "@/components/home/VisionWall";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <JourneySection />
      <TimelinePreview />
      <SpeechPreview />
      <VisionWall />
      <MuseumPreview />
      <FinalTribute />
    </>
  );
}
