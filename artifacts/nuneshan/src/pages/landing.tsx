import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#111] text-white">
      <Navbar />
      <HeroSection />
    </div>
  );
}
