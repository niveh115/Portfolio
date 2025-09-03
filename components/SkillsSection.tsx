"use client";

import { getSkillsData, type SkillCategory } from "../lib/data";

export default function SkillsSection() {
  const skillsData = getSkillsData();

  const getIconSvg = (iconName: string) => {
    switch (iconName) {
      case "monitor":
        return (
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        );
      case "server":
        return (
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
            />
          </svg>
        );
      case "database":
        return (
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "purple":
        return {
          textColor: "group-hover:text-purple-400",
          bgColor: "group-hover:bg-purple-500/10",
          borderColor: "group-hover:border-purple-500/30",
          shadowColor: "hover:shadow-purple-500/25",
          borderHoverColor: "hover:border-purple-500/50",
        };
      case "cyan":
        return {
          textColor: "group-hover:text-cyan-400",
          bgColor: "group-hover:bg-cyan-500/10",
          borderColor: "group-hover:border-cyan-500/30",
          shadowColor: "hover:shadow-cyan-500/25",
          borderHoverColor: "hover:border-cyan-500/50",
        };
      case "green":
        return {
          textColor: "group-hover:text-green-400",
          bgColor: "group-hover:bg-green-500/10",
          borderColor: "group-hover:border-green-500/30",
          shadowColor: "hover:shadow-green-500/25",
          borderHoverColor: "hover:border-green-500/50",
        };
      default:
        return {
          textColor: "group-hover:text-purple-400",
          bgColor: "group-hover:bg-purple-500/10",
          borderColor: "group-hover:border-purple-500/30",
          shadowColor: "hover:shadow-purple-500/25",
          borderHoverColor: "hover:border-purple-500/50",
        };
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Technologies
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((category: SkillCategory) => {
            const colorClasses = getColorClasses(category.color);

            return (
              <div
                key={category.id}
                className={`group bg-card/80 backdrop-blur-sm rounded-xl p-8 border border-border/50 shadow-xl ${colorClasses.shadowColor} transition-all duration-500 hover:scale-105 ${colorClasses.borderHoverColor} relative overflow-hidden`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.hoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      {getIconSvg(category.icon)}
                    </div>
                    <h3
                      className={`text-2xl font-bold text-foreground ${colorClasses.textColor} transition-colors duration-300`}
                    >
                      {category.title}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, index) => (
                      <div
                        key={index}
                        className={`flex items-center space-x-3 p-3 bg-background/50 rounded-lg border border-border/30 ${colorClasses.bgColor} ${colorClasses.borderColor} transition-all duration-300 group-hover:scale-105`}
                      >
                        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                          {skill.emoji}
                        </span>
                        <span
                          className={`text-foreground font-medium ${colorClasses.textColor} transition-colors duration-300`}
                        >
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
