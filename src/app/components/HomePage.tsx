
import { BannerSection } from "./BannerSection";
import { WelcomeSection } from "./WelcomeSection";
import { OurStorySection } from "./OurStorySection";
import { AgendaSection } from "./AgendaSection";
import { InfoSection } from "./InfoSection";
import { RSVPForm } from "./RSVPForm";
import { GallerySection } from "./GallerySection";
import { FooterSection } from "./FooterSection";
import { WaveSeparator } from "./Ornaments";

export function HomePage() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <BannerSection />
      <WelcomeSection />
      <WaveSeparator color="#ffffff" />
      <OurStorySection />
      <WaveSeparator color="#f7f9fc" />
      <AgendaSection />
      <WaveSeparator color="#f7f9fc" />
      <InfoSection />
      <WaveSeparator color="#ffffff" />
      <RSVPForm />
      <WaveSeparator color="#f7f9fc" />
      <GallerySection />
      <FooterSection />
    </div>
  );
}