"use client";

import { getFeaturedProjects, type Project } from "../lib/data";

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full">
            Completed
          </span>
        );
      case "in-progress":
        return (
          <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-sm rounded-full">
            In Progress
          </span>
        );
      default:
        return null;
    }
  };

  const getTechnologyBadge = (tech: { name: string; color: string }) => {
    const colorClasses = {
      purple: "bg-purple-500/20 text-purple-400",
      blue: "bg-blue-500/20 text-blue-400",
      green: "bg-green-500/20 text-green-400",
      cyan: "bg-cyan-500/20 text-cyan-400",
      orange: "bg-orange-500/20 text-orange-400",
      red: "bg-red-500/20 text-red-400",
    };

    return (
      <span
        className={`px-2 py-1 ${
          colorClasses[tech.color as keyof typeof colorClasses] ||
          colorClasses.purple
        } text-xs rounded`}
      >
        {tech.name}
      </span>
    );
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project: Project) => (
            <div
              key={project.id}
              className="bg-card/80 backdrop-blur-sm rounded-xl overflow-hidden border border-border/50 shadow-xl hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
              >
                <span className="text-6xl">{project.icon}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  {getStatusBadge(project.status)}
                </div>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <div key={index}>{getTechnologyBadge(tech)}</div>
                  ))}
                </div>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 transition-colors duration-200"
                  >
                    View on GitHub →
                  </a>
                ) : (
                  <span className="text-muted-foreground">Coming soon...</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
