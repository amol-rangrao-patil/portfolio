import type { Experience, Project, Skill, SoftSkill } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "zomato-analysis",
    title: "Zomato Restaurant Data Analysis",
    description: "Explored restaurant data to understand restaurant trends and customer patterns.",
    coverImage: "/images/project-zomato-analysis.jpg",
    image: "/images/Experience Letter Inlighn Tech Intership_page-0001.jpg",
    category: "Data analysis",
    context: "Inlighn Tech · Data Analyst internship",
    objective: "Explore the Zomato dataset and identify market trends, restaurant patterns and consumer behaviour.",
    approach: [
      "Queried and explored the data using SQL and Python.",
      "Used exploratory analysis to look for patterns in restaurants and customer behaviour.",
      "Presented findings through interactive Tableau dashboards.",
    ],
    deliverable: "Exploratory analysis and interactive Tableau dashboards.",
    tags: ["Python", "SQL", "EDA", "Data Analysis"],
  },
  {
    id: "bi-dashboards",
    title: "Business Intelligence Dashboards",
    description: "Turned complex datasets into interactive views that are easier to scan and understand.",
    coverImage: "/images/project-bi-dashboard.jpg",
    image: "/images/data science workshop_page-0001.jpg",
    category: "Dashboards",
    context: "Business intelligence · Tableau and Power BI",
    objective: "Make complex data easier to explore and use in decision-making.",
    approach: [
      "Organised information into clear visual dashboard views.",
      "Used Tableau and Power BI to present data for reporting and analysis.",
    ],
    deliverable: "Interactive business-intelligence dashboards.",
    tags: ["Tableau", "Power BI", "Data visualisation"],
  },
  {
    id: "jarvis-ai",
    title: "Jarvis AI",
    description: "A voice-controlled assistant that understands everyday commands and automates routine tasks.",
    coverImage: "/images/project-jarvis-ai.jpg",
    image: "/images/Google Gemini_page-0001.jpg",
    category: "Python projects",
    context: "Python · Personal AI build",
    objective: "Explore how voice commands can make everyday task automation easier.",
    approach: [
      "Built a voice-controlled interaction in Python for everyday commands.",
      "Applied AI and machine-learning concepts to automate routine tasks.",
    ],
    deliverable: "A voice-controlled personal assistant.",
    tags: ["Python", "Voice Assistant", "Machine Learning", "AI"],
  },
  {
    id: "weather-app",
    title: "Python Weather App",
    description: "A Python app that fetches current weather and forecasts from an API and presents them visually.",
    coverImage: "/images/project-weather-app.jpg",
    image: "/images/Solution Challenge Google.jpeg",
    category: "Python projects",
    context: "Python · API integration",
    objective: "Make current weather conditions and forecasts easy to check.",
    approach: [
      "Connected the app to a weather API for live conditions and forecast data.",
      "Presented the returned information with simple visualisations.",
    ],
    deliverable: "A Python weather application with API-powered forecasts.",
    tags: ["Python", "API", "Web Development"],
  },
  {
    id: "ai-data-analytics",
    title: "AI-Powered Data Analytics",
    description: "A web app that brings data cleaning and exploration together, with AI-assisted trend discovery.",
    coverImage: "/images/project-ai-analytics.jpg",
    image: "/images/gsa-3-0-completion-certificate.jpeg",
    category: "AI & analytics",
    context: "AI · Data processing",
    objective: "Make it easier to prepare and explore larger datasets.",
    approach: [
      "Bring dataset cleaning and processing into one application.",
      "Use AI to help surface trends and possible insights.",
    ],
    deliverable: "A web application for AI-assisted data analytics.",
    tags: ["React", "AI Analytics", "Data Processing", "Generative AI"],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Google Student Ambassador Program 2026 - Semester 1 Completion",
    category: "Completion",
    image: "/images/gsa-3-0-completion-certificate.jpeg",
  },
  {
    title: "Google Student Ambassador for Gemini",
    category: "Completion",
    image: "/images/amolemail10gmail.comamolemail10gmail.com_page-0001.jpg",
  },
  {
    title: "Cognifyz Technology Data Analysis Internship",
    category: "Internship",
    image: "/images/CognifyzTechnology_page-0001.jpg",
  },
  {
    title: "TCS ION Career Edge Certification",
    category: "Certification",
    image: "/images/tcsnqt.jpeg",
  },
  {
    title: "10-Day Data Science Workshop by 3RI Technologies",
    category: "Workshop",
    image: "/images/data science workshop_page-0001.jpg",
  },
  {
    title: "Tech Hub - Nexitrove Quiz Battle Participation",
    category: "Competition",
    image: "/images/Tech- Hub_page-0001.jpg",
  },
  {
    title: "Accenture North America Data Analytics and Visualization Job Simulation on Forage",
    category: "Virtual Experience",
    image: "/images/Forage certificate_page-0001.jpg",
  },
  {
    title: "Yash 2K25 Event Volunteer",
    category: "Volunteering",
    image: "/images/yash2k25.jpeg",
  },
  {
    title: "Inlighn Tech Data Analysis Internship",
    category: "Internship",
    image: "/images/Experience Letter Inlighn Tech Intership_page-0001.jpg",
  },
  {
    title: "Google Solution Challenge Participation",
    category: "Competition",
    image: "/images/Solution Challenge Google.jpeg",
  },
  {
    title: "Google Student Ambassador for Gemini Onboarding",
    category: "Onboarding",
    image: "/images/GSA Onboarding.jpeg",
  },
  {
    title: "Scan & Win Sprint Winner",
    category: "Award",
    image: "/images/Winner Of the scan & win Spirit.jpeg",
  },
  {
    title: "DevFest Goa 2025 Participation",
    category: "Event",
    image: "/images/Devfest Goa 2k25.jpeg",
  },
  {
    title: "Gemini Certified Educator",
    category: "Certification",
    image: "/images/Google Gemini_page-0001.jpg",
  },
  {
    title: "Mood Indigo, IIT Bombay - Vendor Participation",
    category: "Participation",
    image: "/images/Mood indigo IIt Bombay.jpeg",
  },
  {
    title: "Google Student Ambassador Promotion",
    category: "Milestone",
    image: "/images/Promotion GSA 2.0.jpeg",
  },
  {
    title: "Best Event Organizer",
    category: "Appreciation",
    image: "/images/Best Event Organizer.jpeg",
  },
  {
    title: "India Tech Summit - GSA Lead Organizer",
    category: "Leadership",
    image: "/images/Gsa Lead Organizer.jpeg",
  },
  {
    title: "Best GSA Leader Recognition",
    category: "Award",
    image: "/images/Letter of Appreciation_page-0001.jpg",
  },
].sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));

export const SKILLS: Skill[] = [
  // Programming Languages
  { name: "Python", icon: "Code2", category: "Programming Languages" },
  { name: "C", icon: "FileCode", category: "Programming Languages" },
  { name: "C++", icon: "FileCode", category: "Programming Languages" },

  // Querying & Databases
  { name: "SQL", icon: "Database", category: "Querying & Databases" },
  { name: "MySQL", icon: "Database", category: "Querying & Databases" },
  { name: "Oracle", icon: "Database", category: "Querying & Databases" },

  // Data Visualization & BI
  { name: "Qlik Sense", icon: "PieChart", category: "Data Visualization & BI" },
  { name: "Power BI", icon: "BarChart3", category: "Data Visualization & BI" },
  { name: "Tableau", icon: "BarChart3", category: "Data Visualization & BI" },
  { name: "Seaborn", icon: "LineChart", category: "Data Visualization & BI" },
  { name: "Plotly", icon: "PieChart", category: "Data Visualization & BI" },

  // Spreadsheets
  { name: "Excel", icon: "Table", category: "Spreadsheets" },

  // Developer Tools
  { name: "Git", icon: "GitBranch", category: "Developer Tools" },
  { name: "GitHub", icon: "Github", category: "Developer Tools" },

  // Cloud & Deployment
  { name: "Google Cloud Platform (GCP)", icon: "Cloud", category: "Cloud & Deployment" },
  { name: "Vercel", icon: "Terminal", category: "Cloud & Deployment" },

  // Data Science Libraries
  { name: "NumPy", icon: "Binary", category: "Data Science Libraries" },
  { name: "Pandas", icon: "Table", category: "Data Science Libraries" },
  { name: "Matplotlib", icon: "LineChart", category: "Data Science Libraries" },

  // AI & Machine Learning
  { name: "LLMs", icon: "Brain", category: "AI & Machine Learning" },
  { name: "Prompt Engineering", icon: "Terminal", category: "AI & Machine Learning" },
  { name: "Gemini", icon: "Zap", category: "AI & Machine Learning" },
  { name: "ChatGPT", icon: "MessageSquare", category: "AI & Machine Learning" },
  { name: "Machine Learning Basics", icon: "Brain", category: "AI & Machine Learning" },
  { name: "Deep Learning Fundamentals", icon: "Cpu", category: "AI & Machine Learning" },

  // Analytics Methods
  { name: "Exploratory Data Analysis", icon: "Search", category: "Analytics Methods" },
];

export const SOFT_SKILLS: SoftSkill[] = [
  { name: "Problem solving & analytical thinking", icon: "Lightbulb" },
  { name: "Communication & presentation", icon: "MessageSquare" },
  { name: "Team collaboration", icon: "Users" },
  { name: "Time management & adaptability", icon: "Zap" },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Google Gemini",
    role: "Google Student Ambassador",
    period: "Aug 2025 - Present",
    status: "current",
    description: [
      "Represent Google Gemini on campus by introducing students to AI tools that save time and boost productivity.",
      "Organize workshops, events, and sessions where students learn how to use Gemini for studying, research, and projects.",
      "Helped peers understand AI features like summarizing notes and generating ideas.",
    ],
  },
  {
    company: "Participant",
    role: "Google Cloud Arcade Program",
    period: "Present",
    status: "current",
    description: [
      "Currently completing gamified labs, trivia challenges, and cloud quests on the Google Cloud Skills Boost platform.",
      "Building practical familiarity with cloud storage, virtual machines, and IAM security policies through hands-on labs.",
      "Exploring data analytics tools and foundational cloud concepts through structured learning tracks.",
      "Working toward Google Cloud skill badges and program milestones.",
    ],
  },
  {
    company: "Inlighn Tech",
    role: "Remote Data Analyst Intern",
    period: "Feb 2025 - Mar 2025",
    status: "completed",
    description: [
      "Spearheaded exploratory analysis on Zomato datasets using SQL and Python, resulting in actionable insights.",
      "Collaborated with remote teams to streamline data reporting and visualization workflows.",
      "Implemented interactive Tableau dashboards, leading to enhanced clarity of complex internal and external data.",
    ],
  },
  {
    company: "Accenture North America · Forage",
    role: "Data Analytics and Visualization Job Simulation",
    period: "February 17, 2025",
    status: "completed",
    description: [
      "Completed a simulation focused on advising a hypothetical social media client as a Data Analyst at Accenture.",
      "Cleaned, modelled and analyzed 7 datasets to uncover insights into content trends to inform strategic decisions.",
      "Prepared a PowerPoint deck and video presentation to communicate key insights for the client and internal stakeholders.",
    ],
  },
  {
    company: "Cognifyz Technology",
    role: "Remote Data Analysis Intern",
    period: "Jan 2025 - Feb 2025",
    status: "completed",
    description: [
      "Spearheaded exploratory data analysis (EDA) on raw customer datasets, identifying critical churn patterns.",
      "Collaborated with remote cross-functional teams to streamline project workflows.",
      "Implemented data visualization strategies using charts and graphs for data-driven decision-making.",
    ],
  },
];
