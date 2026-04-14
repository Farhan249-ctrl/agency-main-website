import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import EcosystemMarquee from "../components/EcosystemMarquee";
import PainSection from "../components/PainSection";
import ReasoningEngineSection from "../components/ReasoningEngineSection";
import ROILab from "../components/ROILab";
import IndustriesSection from "../components/sections/IndustriesSection";
import FounderManifestoSection from "../components/FounderManifestoSection";
import SovereignTruthsSection from "../components/SovereignTruthsSection";
import DiscoveryIngressSection from "../components/DiscoveryIngressSection";
import Footer from "../components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <HeroSection />
    <EcosystemMarquee />
    <PainSection />
    <ReasoningEngineSection />
    <ROILab />
    <IndustriesSection />
    <FounderManifestoSection />
    <SovereignTruthsSection />
    <DiscoveryIngressSection />
    <Footer />
  </div>
);

export default Index;
