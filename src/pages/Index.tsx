import Navbar from "../components/Navbar";
import DiscoveryIngressSection from "../components/DiscoveryIngressSection";
import EcosystemMarquee from "../components/EcosystemMarquee";
import PainSection from "../components/PainSection";
import ReasoningEngineSection from "../components/ReasoningEngineSection";
import ROILab from "../components/ROILab";
import IndustriesSection from "../components/sections/IndustriesSection";
import FounderManifestoSection from "../components/FounderManifestoSection";
import SovereignTruthsSection from "../components/SovereignTruthsSection";
import Footer from "../components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />
    <DiscoveryIngressSection />
    <EcosystemMarquee />
    <PainSection />
    <div id="infrastructure">
      <ReasoningEngineSection />
    </div>
    <div id="revenue-lab">
      <ROILab />
    </div>
    <div id="sectors">
      <IndustriesSection />
    </div>
    <div id="manifesto">
      <FounderManifestoSection />
    </div>
    <SovereignTruthsSection />
    <Footer />
  </div>
);

export default Index;
