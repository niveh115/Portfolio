import skillsData from "../data/skills.json";
import projectsData from "../data/projects.json";

// Types
export interface Skill {
  name: string;
  emoji: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  gradient: string;
  hoverGradient: string;
  skills: Skill[];
}

export interface Technology {
  name: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: "completed" | "in-progress";
  icon: string;
  gradient: string;
  githubUrl: string | null;
  technologies: Technology[];
}

export interface ProjectsData {
  featured: Project[];
  all: Project[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

// Type assertions for JSON imports
const typedSkillsData = skillsData as SkillsData;
const typedProjectsData = projectsData as ProjectsData;

// Data loading functions
export function getSkillsData(): SkillCategory[] {
  return typedSkillsData.categories;
}

export function getProjectsData(): ProjectsData {
  return typedProjectsData;
}

export function getFeaturedProjects(): Project[] {
  return typedProjectsData.featured;
}

export function getAllProjects(): Project[] {
  return typedProjectsData.all;
}
