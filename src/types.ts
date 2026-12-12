export interface Project {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  image?: string;
  category: "Data analysis" | "Dashboards" | "Job simulation" | "Python projects" | "AI & analytics";
  context: string;
  objective: string;
  approach: string[];
  deliverable: string;
  tags: string[];
}

export interface Skill {
  name: string;
  icon: string;
  category: "Programming Languages" | "Querying & Databases" | "Data Visualization & BI" | "Spreadsheets" | "Developer Tools" | "Cloud & Deployment" | "Data Science Libraries" | "AI & Machine Learning" | "Analytics Methods";
}

export interface SoftSkill {
  name: string;
  icon: "Lightbulb" | "MessageSquare" | "Users" | "Zap";
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  status: "current" | "completed";
  description: string[];
}
