import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { FeaturesSection } from './components/FeaturesSection';
import { PlatformShowcase } from './components/PlatformShowcase';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';

export function LandingPage() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        <TrustStrip />
        <FeaturesSection />
        <PlatformShowcase />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
