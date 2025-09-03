import Navbar from "../../components/Navbar";
import BackgroundEffects from "../../components/BackgroundEffects";
import ProjectsGrid from "../../components/ProjectsGrid";
import Footer from "../../components/Footer";

export default function Projects() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <BackgroundEffects />
      <Navbar activePage="projects" />

      {/* Projects Header */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                My Projects
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              A collection of my work and ongoing projects
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <ProjectsGrid />
        </div>
      </section>

      <Footer />
    </div>
  );
}
