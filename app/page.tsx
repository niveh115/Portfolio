import Navbar from "../components/Navbar";
import BackgroundEffects from "../components/BackgroundEffects";
import Hero from "../components/Hero";
import SkillsSection from "../components/SkillsSection";
import FeaturedProjects from "../components/FeaturedProjects";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <BackgroundEffects />
      <Navbar activePage="home" />
      <Hero />
      <SkillsSection />
      <FeaturedProjects />
      <Footer />
    </div>
  );
}
