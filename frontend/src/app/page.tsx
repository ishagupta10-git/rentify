import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/shared/HeroSection";
import FeaturedProperties from "@/components/property/FeaturedProperties";
import FeaturedSocieties from "@/components/society/FeaturedSocieties";
import Footer from "@/components/shared/Footer";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <HeroSection />
      <FeaturedProperties />
      <FeaturedSocieties />
      <Footer />
    </main>
  );
}