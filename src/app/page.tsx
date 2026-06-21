import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SuccessStories from "@/components/SuccessStories";
import ServicesSection from "@/components/ServicesSection";
import PartneringSection from "@/components/PartneringSection";
import ProcessFlow from "@/components/ProcessFlow";
import IndustriesServed from "@/components/IndustriesServed";
import MissionSection from "@/components/MissionSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-dark overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SuccessStories />
      <ServicesSection />
      <PartneringSection />
      <ProcessFlow />
      <IndustriesServed />
      <MissionSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
