import CrisisBanner from "@/components/CrisisBanner";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import IntegrationsBar from "@/components/IntegrationsBar";
import ContentPillars from "@/components/ContentPillars";
import ResearchHub from "@/components/ResearchHub";
import AITools from "@/components/AITools";
import ProviderMap from "@/components/ProviderMap";
import TreatmentFramework from "@/components/TreatmentFramework";
import FamilyFriends from "@/components/FamilyFriends";
import CommunityVoices from "@/components/CommunityVoices";
import Newsletter from "@/components/Newsletter";
import Disclaimer from "@/components/Disclaimer";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CrisisBanner />
      <Nav />
      <Hero />
      <IntegrationsBar />
      <ContentPillars />
      <ResearchHub />
      <AITools />
      <ProviderMap />
      <TreatmentFramework />
      <FamilyFriends />
      <CommunityVoices />
      <Newsletter />
      <Disclaimer />
      <Footer />
    </>
  );
}
