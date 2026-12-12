import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Binary,
  Brain,
  Braces,
  BriefcaseBusiness,
  Check,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Github,
  GraduationCap,
  Headphones,
  BookOpen,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  PieChart,
  Phone,
  Search,
  Share2,
  Sparkles,
  Table,
  Terminal,
  Trophy,
  Users,
  Zap,
  LineChart,
  X,
  Cloud,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCES, PROJECTS, SKILLS, SOFT_SKILLS } from "../constants";
import type { Project, Skill, SoftSkill } from "../types";

type SectionId =
  | "overview"
  | "about"
  | "analytics"
  | "workflow"
  | "hobbies"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "achievements"
  | "contact";

type ProjectFilter = "All projects" | Project["category"];
type MilestoneFilter = "All milestones" | "Certificates" | "Experience" | "Recognition" | "Leadership" | "Community";
type ChartFocus = {
  chartTitle: string;
  label: string;
  value: number;
  total: number;
  unit: string;
  color: string;
  relatedItems: string[];
};
const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "overview", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "workflow", label: "Workflow" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const PROJECT_CATEGORIES: Project["category"][] = [
  "Data analysis",
  "Dashboards",
  "Python projects",
  "AI & analytics",
];

const PROJECT_FILTERS: ProjectFilter[] = [
  "All projects",
  ...PROJECT_CATEGORIES,
];

const MILESTONE_FILTERS: MilestoneFilter[] = [
  "All milestones",
  "Certificates",
  "Experience",
  "Recognition",
  "Leadership",
  "Community",
];

function getMilestoneGroup(category: string): Exclude<MilestoneFilter, "All milestones"> {
  if (["Completion", "Certification", "Onboarding"].includes(category)) return "Certificates";
  if (["Internship", "Virtual Experience", "Workshop"].includes(category)) return "Experience";
  if (["Competition", "Award", "Appreciation", "Milestone"].includes(category)) return "Recognition";
  if (category === "Leadership") return "Leadership";
  if (["Event", "Participation", "Volunteering"].includes(category)) return "Community";
  return "Recognition";
}

const PROJECT_CHART_COLORS = ["#7159df", "#3978e8", "#159c9a", "#f29b38", "#d96baa"];
const SKILL_CHART_COLORS = [
  "#7159df",
  "#3978e8",
  "#159c9a",
  "#f29b38",
  "#d96baa",
  "#8b70d6",
  "#4f91c8",
  "#d17b49",
  "#438f7c",
];
const SKILL_CHART_LABELS: Record<Skill["category"], string> = {
  "Programming Languages": "Lang",
  "Querying & Databases": "Query",
  "Data Visualization & BI": "Viz / BI",
  Spreadsheets: "Sheets",
  "Developer Tools": "Tools",
  "Cloud & Deployment": "Cloud",
  "Data Science Libraries": "Data Sci",
  "AI & Machine Learning": "AI / ML",
  "Analytics Methods": "Methods",
};
const ACHIEVEMENT_CHART_COLORS = ["#7159df", "#3978e8", "#159c9a", "#f29b38", "#d96baa"];
const PROJECT_DONUT_RADIUS = 51;
const PROJECT_DONUT_CIRCUMFERENCE = 2 * Math.PI * PROJECT_DONUT_RADIUS;
const SKILL_DONUT_RADIUS = 61;
const SKILL_DONUT_CIRCUMFERENCE = 2 * Math.PI * SKILL_DONUT_RADIUS;

function ProjectArtwork({ project, modal = false }: { project: Project; modal?: boolean }) {
  const image = project.coverImage ?? project.image;
  if (image) {
    return <img className={modal ? "modal-image" : ""} src={image} alt={modal ? `${project.title} project cover` : ""} loading={modal ? "eager" : "lazy"} />;
  }

  const isSocialAnalysis = project.id === "accenture-social-content";
  const ArtIcon = isSocialAnalysis ? Share2 : Users;

  return (
    <span className={`project-art ${modal ? "project-art-modal" : ""} ${isSocialAnalysis ? "project-art-social" : "project-art-churn"}`}>
      <span className="project-art-topline">
        <span>{isSocialAnalysis ? "ACCENTURE NORTH AMERICA · FORAGE" : "COGNIFYZ TECHNOLOGY · CUSTOMER DATA"}</span>
        <ArtIcon size={modal ? 25 : 19} strokeWidth={1.7} />
      </span>
      <strong>{isSocialAnalysis ? "CONTENT TRENDS" : "CHURN PATTERNS"}</strong>
      <span className="project-art-process">
        {isSocialAnalysis ? "CLEAN  ·  MODEL  ·  ANALYZE" : "EXPLORE  ·  IDENTIFY  ·  VISUALISE"}
      </span>
      <span className="project-art-footer">
        {isSocialAnalysis ? (
          <>
            <span className="dataset-count">7</span>
            <span>datasets reviewed</span>
          </>
        ) : (
          <>
            <span className="churn-signal"><i /><i /><i /><i /><i /><i /></span>
            <span>Exploratory analysis</span>
          </>
        )}
      </span>
    </span>
  );
}

const SKILL_CATEGORY_DETAILS: {
  category: Skill["category"];
  icon: LucideIcon;
}[] = [
  { category: "Programming Languages", icon: Code2 },
  { category: "Querying & Databases", icon: Database },
  { category: "Data Visualization & BI", icon: BarChart3 },
  { category: "Spreadsheets", icon: Table },
  { category: "Developer Tools", icon: GitBranch },
  { category: "Cloud & Deployment", icon: Cloud },
  { category: "Data Science Libraries", icon: Binary },
  { category: "AI & Machine Learning", icon: Brain },
  { category: "Analytics Methods", icon: Search },
];

const SKILL_ICONS: Record<string, LucideIcon> = {
  Python: Code2,
  C: Braces,
  "C++": Braces,
  SQL: Database,
  MySQL: Database,
  Oracle: Database,
  "Qlik Sense": PieChart,
  "Power BI": BarChart3,
  Tableau: BarChart3,
  Seaborn: LineChart,
  Plotly: PieChart,
  Excel: Table,
  Git: GitBranch,
  GitHub: Github,
  "Google Cloud Platform (GCP)": Cloud,
  Vercel: Terminal,
  LLMs: Brain,
  "Prompt Engineering": Terminal,
  Gemini: Sparkles,
  ChatGPT: MessageSquare,
  "Machine Learning Basics": Brain,
  "Deep Learning Fundamentals": Cpu,
  NumPy: Binary,
  Pandas: Table,
  Matplotlib: LineChart,
  "Exploratory Data Analysis": Search,
};

const SOFT_SKILL_ICONS: Record<SoftSkill["icon"], LucideIcon> = {
  Lightbulb,
  MessageSquare,
  Users,
  Zap,
};

const HOBBIES: { name: string; icon: LucideIcon }[] = [
  { name: "Playing hockey", icon: Trophy },
  { name: "Listening to podcasts", icon: Headphones },
  { name: "Reading tech books", icon: BookOpen },
  { name: "Exploring AI", icon: Brain },
];

const EDUCATION = [
  {
    period: "2026 — Present",
    title: "B.Tech in Computer Science & Engineering (Data Science)",
    school: "D. Y. Patil College of Engineering and Technology",
    location: "Kolhapur, India",
  },
  {
    period: "2023 — 2026",
    title: "Diploma in Computer Science & Engineering",
    school: "DKTE Society's Yashwantrao Chavan Polytechnic",
    location: "Ichalkaranji, India",
  },
  {
    period: "2023",
    title: "Maharashtra State Board",
    school: "D. C. Narke Vidyaniketan (Public School) & Jr. College",
    location: "Kuditre, Kolhapur, India",
  },
];

export function Dashboard() {
  const [activeSection, setActiveSection] = useState<SectionId>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All projects");
  const [milestoneFilter, setMilestoneFilter] = useState<MilestoneFilter>("All milestones");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [chartFocus, setChartFocus] = useState<ChartFocus | null>(null);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const chartFocusCloseRef = useRef<HTMLButtonElement>(null);
  const resumeNoticeCloseRef = useRef<HTMLButtonElement>(null);

  const visibleProjects = useMemo(
    () =>
      PROJECTS.filter(
        (project) =>
          projectFilter === "All projects" || project.category === projectFilter,
      ),
    [projectFilter],
  );
  const visibleMilestones = useMemo(
    () =>
      ACHIEVEMENTS.filter(
        (achievement) =>
          milestoneFilter === "All milestones" ||
          getMilestoneGroup(achievement.category) === milestoneFilter,
      ),
    [milestoneFilter],
  );
  const projectBreakdown = useMemo(
    () =>
      PROJECT_CATEGORIES.map((category) => ({
        category,
        count: PROJECTS.filter((project) => project.category === category).length,
      })).filter(({ count }) => count > 0),
    [],
  );
  const projectSegments = useMemo(() => {
    let offset = 0;
    return projectBreakdown.map((item, index) => {
      const length = (item.count / PROJECTS.length) * PROJECT_DONUT_CIRCUMFERENCE;
      const segment = {
        ...item,
        color: PROJECT_CHART_COLORS[index],
        dashOffset: -offset,
        dashLength: length,
      };
      offset += length;
      return segment;
    });
  }, [projectBreakdown]);
  const skillDistribution = useMemo(
    () =>
      SKILL_CATEGORY_DETAILS.map(({ category }) => ({
        category,
        count: SKILLS.filter((skill) => skill.category === category).length,
      })),
    [],
  );
  const skillSegments = useMemo(() => {
    let offset = 0;
    return skillDistribution.map((item, index) => {
      const length = (item.count / SKILLS.length) * SKILL_DONUT_CIRCUMFERENCE;
      const segment = {
        ...item,
        color: SKILL_CHART_COLORS[index],
        dashOffset: -offset,
        dashLength: length,
      };
      offset += length;
      return segment;
    });
  }, [skillDistribution]);
  const achievementBreakdown = useMemo(() => {
    const groupCategory = (category: string) => {
      if (["Completion", "Certification", "Onboarding"].includes(category)) return "Certificates";
      if (["Internship", "Virtual Experience", "Workshop"].includes(category)) return "Experience";
      if (["Competition", "Award", "Appreciation", "Milestone"].includes(category)) return "Recognition";
      if (["Event", "Participation", "Volunteering"].includes(category)) return "Community";
      if (category === "Leadership") return "Leadership";
      return "Other";
    };
    const categoryCounts = ACHIEVEMENTS.reduce<Record<string, number>>((counts, item) => {
      const group = groupCategory(item.category);
      counts[group] = (counts[group] ?? 0) + 1;
      return counts;
    }, {});
    const order = ["Certificates", "Experience", "Recognition", "Leadership", "Community"];
    return Object.entries(categoryCounts)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
  }, []);
  const maxSkillCount = Math.max(...skillDistribution.map(({ count }) => count));
  const maxAchievementCount = Math.max(
    ...achievementBreakdown.map(({ count }) => count),
    1,
  );
  const orderedExperiences = [...EXPERIENCES].sort(
    (a, b) => Number(b.status === "current") - Number(a.status === "current"),
  );
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) setActiveSection(visibleEntry.target.id as SectionId);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("has-reveal-animations");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    document.querySelectorAll(".reveal-on-scroll").forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-reveal-animations");
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }

      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>(".project-modal");
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    modalCloseRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!chartFocus) return;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setChartFocus(null);
      } else if (event.key === "Tab") {
        event.preventDefault();
        chartFocusCloseRef.current?.focus();
      }
    };

    chartFocusCloseRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [chartFocus]);

  useEffect(() => {
    if (!resumeNoticeOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setResumeNoticeOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>(".resume-notice-dialog");
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    resumeNoticeCloseRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [resumeNoticeOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1200) setMobileMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  const scrollTo = (id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileMenuOpen(false);
  };
  const focusProjectCategory = (category: string, count: number, color: string) => {
    setChartFocus({
      chartTitle: "Project mix",
      label: category,
      value: count,
      total: PROJECTS.length,
      unit: "projects",
      color,
      relatedItems: PROJECTS.filter((project) => project.category === category).map((project) => project.title),
    });
  };
  const focusSkillCategory = (category: string, count: number, color: string) => {
    setChartFocus({
      chartTitle: "Skills by area",
      label: category,
      value: count,
      total: SKILLS.length,
      unit: "listed skills",
      color,
      relatedItems: SKILLS.filter((skill) => skill.category === category).map((skill) => skill.name),
    });
  };
  const focusAchievementCategory = (category: string, count: number, color: string) => {
    setChartFocus({
      chartTitle: "Achievement mix",
      label: category,
      value: count,
      total: ACHIEVEMENTS.length,
      unit: "milestones",
      color,
      relatedItems: ACHIEVEMENTS.filter((achievement) => getMilestoneGroup(achievement.category) === category).map((achievement) => achievement.title),
    });
  };

  return (
    <div className={`dashboard-shell ${chartFocus ? "chart-focus-active" : ""}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {mobileMenuOpen && (
        <button
          className="nav-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <header className="topbar">
        <a
          className="brand topbar-brand"
          href="#overview"
          onClick={(event) => {
            event.preventDefault();
            scrollTo("overview");
          }}
          aria-label="Amol Patil portfolio home"
        >
          <span className="brand-mark" aria-hidden="true">
            <img src="/images/logo2.png" alt="" />
          </span>
          <span className="brand-name">Amol Patil</span>
        </a>

        <nav
          id="primary-navigation"
          className={`topbar-nav ${mobileMenuOpen ? "topbar-nav-open" : ""}`}
          aria-label="Portfolio sections"
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`topbar-nav-link ${activeSection === id ? "topbar-nav-link-active" : ""}`}
              aria-current={activeSection === id ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(id);
              }}
            >
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <a className="topbar-contact" href="mailto:amolemail10@gmail.com"><Mail size={16} /> Get in touch</a>
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            aria-controls="primary-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="main-content" className="dashboard-main">
        <div className="dashboard-content">
          <section id="overview" className="welcome-section dashboard-section">
            <div className="welcome-copy">
              <h1 className="hero-title">
                <span className="hero-first-name">Amol</span>{" "}
                <span className="hero-last-name">Patil</span>{" "}
                <span className="hero-name-dots" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((dot) => <span className="hero-name-dot" key={dot}>.</span>)}
                </span>
              </h1>
              <p className="welcome-role">Data Analyst</p>
              <h2 className="welcome-tagline">Turning Complex Data into Clear, Actionable Business Decisions</h2>
              <p className="welcome-description">
                I specialize in transforming messy, raw datasets into structured insights, automated dashboards, and data-driven strategies that drive measurable business growth.
              </p>
              <div className="welcome-actions">
                <button className="button-primary" onClick={() => scrollTo("projects")}>Explore Projects <ArrowRight size={17} /></button>
                <button
                  className="button-secondary"
                  type="button"
                  onClick={() => setResumeNoticeOpen(true)}
                >
                  Download Resume <Download size={16} />
                </button>
              </div>
              <div className="welcome-location"><MapPin size={15} /> Kolhapur, India</div>
            </div>
            <div className="welcome-visual">
              <div className="profile-analytics-backdrop" aria-hidden="true">
                <span className="profile-chart-label">INSIGHTS IN MOTION</span>
                <div className="profile-chart-bars">
                  <span /><span /><span /><span /><span /><span /><span />
                </div>
                <svg className="profile-chart-line" viewBox="0 0 640 360" preserveAspectRatio="none">
                  <path className="profile-chart-area" d="M0 266 C54 252 74 280 126 237 S208 219 256 241 S342 200 390 216 S463 169 510 188 S586 111 640 129 L640 360 L0 360Z" />
                  <path className="profile-chart-stroke" d="M0 266 C54 252 74 280 126 237 S208 219 256 241 S342 200 390 216 S463 169 510 188 S586 111 640 129" />
                </svg>
              </div>
              <div className="hero-profile-frame">
                <div className="profile-photo-stage">
                  <img
                    src="/images/Photo.jpeg"
                    alt="Amol Patil"
                  />
                </div>
                <div className="hero-nameplate">
                  <span>Amol Patil</span>
                  <small>Aspiring Data Analyst</small>
                </div>
              </div>
            </div>
          </section>

          <section className="stat-grid" aria-label="Data analyst portfolio metrics">
            <button className="stat-card stat-card-lilac" onClick={() => scrollTo("projects")}>
              <span className="stat-icon"><PieChart size={18} /></span><span className="stat-arrow"><ArrowUpRight size={17} /></span>
              <strong>{PROJECTS.length.toString().padStart(2, "0")}</strong><span>Featured projects</span>
              <span className="stat-accent accent-lilac" />
            </button>
            <button className="stat-card stat-card-yellow" onClick={() => scrollTo("skills")}>
              <span className="stat-icon"><Code2 size={18} /></span><span className="stat-arrow"><ArrowUpRight size={17} /></span>
              <strong>{SKILLS.length.toString().padStart(2, "0")}</strong><span>Technical skills</span>
              <span className="stat-accent accent-yellow" />
            </button>
            <button className="stat-card stat-card-blue" onClick={() => scrollTo("experience")}>
              <span className="stat-icon"><BriefcaseBusiness size={18} /></span><span className="stat-arrow"><ArrowUpRight size={17} /></span>
              <strong>{EXPERIENCES.filter((item) => item.role.toLowerCase().includes("intern")).length.toString().padStart(2, "0")}</strong><span>Data internships</span>
              <span className="stat-accent accent-blue" />
            </button>
            <button className="stat-card stat-card-blue" onClick={() => scrollTo("education")}>
              <span className="stat-icon"><GraduationCap size={18} /></span><span className="stat-arrow"><ArrowUpRight size={17} /></span>
              <strong>Data Science</strong><span>Current study focus</span>
              <span className="stat-accent accent-blue" />
            </button>
          </section>

          <section id="workflow" className="workflow-section dashboard-section reveal-on-scroll" aria-labelledby="workflow-title">
            <div className="section-heading">
              <div>
                <div className="section-kicker">HOW I WORK</div>
                <h2 id="workflow-title">From raw data to <span>clear decisions.</span></h2>
                <p className="workflow-intro">A structured analytics process that keeps every insight traceable, useful, and easy to communicate.</p>
              </div>
              <GitBranch className="workflow-heading-icon" size={24} aria-hidden="true" />
            </div>
            <div className="workflow-steps">
              {[
                { title: "Data collection", description: "Understand the business question and gather relevant data from files, databases, or available sources." },
                { title: "Data cleaning", description: "Review quality, handle missing values, remove duplicates, and prepare consistent datasets." },
                { title: "Exploratory analysis", description: "Use Python, Pandas, NumPy, and SQL to identify patterns, relationships, and outliers." },
                { title: "Visualization", description: "Build clear charts and dashboards with Power BI, Tableau, and Python visualization tools." },
                { title: "Insights & reporting", description: "Summarize findings, explain their implications, and communicate practical next steps." },
              ].map((step, index) => (
                <article className="workflow-step" key={step.title}>
                  <span className="workflow-step-number">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="analytics" className="analytics-grid dashboard-section reveal-on-scroll" aria-label="Portfolio analytics">
            <article className="panel analytics-panel project-mix-panel">
              <div className="analytics-heading">
                <div>
                  <div className="section-kicker">PORTFOLIO ANALYTICS</div>
                  <h2>Work by <span>focus area.</span></h2>
                  <p>How the {PROJECTS.length} featured projects are distributed.</p>
                </div>
                <span className="analytics-heading-icon"><PieChart size={18} /></span>
              </div>
              <div className="project-mix-content">
                <div
                  className="project-donut-wrap"
                >
                  <svg viewBox="0 0 140 140" role="group" aria-label="Projects by focus area">
                    <circle className="project-donut-track" cx="70" cy="70" r={PROJECT_DONUT_RADIUS} aria-hidden="true" />
                    {projectSegments.map(({ category, count, color, dashLength, dashOffset }) => (
                      <circle
                        key={category}
                        className="project-donut-segment"
                        role="button"
                        tabIndex={0}
                        aria-label={`${category}: ${count} projects`}
                        cx="70"
                        cy="70"
                        r={PROJECT_DONUT_RADIUS}
                        transform="rotate(-90 70 70)"
                        stroke={color}
                        strokeDasharray={`${dashLength} ${PROJECT_DONUT_CIRCUMFERENCE - dashLength}`}
                        strokeDashoffset={dashOffset}
                        onClick={() => focusProjectCategory(category, count, color)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            focusProjectCategory(category, count, color);
                          }
                        }}
                      />
                    ))}
                  </svg>
                  <div className="project-donut-center">
                    <strong>{PROJECTS.length.toString().padStart(2, "0")}</strong>
                    <span>projects</span>
                  </div>
                </div>
                <ul className="project-legend">
                  {projectBreakdown.map(({ category, count }, index) => (
                    <li key={category}>
                      <button
                        className="project-legend-item"
                        onClick={() => focusProjectCategory(category, count, PROJECT_CHART_COLORS[index])}
                        aria-label={`View ${count} ${category} ${count === 1 ? "project" : "projects"}`}
                      >
                        <span className="project-legend-dot" style={{ backgroundColor: PROJECT_CHART_COLORS[index] }} />
                        <span>{category}</span>
                        <strong>{count}</strong>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="panel analytics-panel skill-distribution-panel">
              <div className="analytics-heading">
                <div>
                  <div className="section-kicker">SKILLS SNAPSHOT</div>
                  <h2>Tools across <span>{SKILL_CATEGORY_DETAILS.length} areas.</span></h2>
                  <p>Bar length shows the number of listed skills, not proficiency.</p>
                </div>
                <span className="analytics-heading-icon"><BarChart3 size={18} /></span>
              </div>
              <div className="skill-distribution-chart">
                {skillDistribution.map(({ category, count }, index) => (
                  <button
                    className="skill-distribution-row"
                    key={category}
                    onClick={() => focusSkillCategory(category, count, SKILL_CHART_COLORS[index])}
                    aria-label={`View ${count} ${category} skills`}
                  >
                    <span className="skill-distribution-label">{category}</span>
                    <span className="skill-distribution-track">
                      <span
                        className="skill-distribution-bar"
                        style={{
                          width: `${(count / maxSkillCount) * 100}%`,
                          backgroundColor: SKILL_CHART_COLORS[index],
                        }}
                      />
                    </span>
                    <strong>{count}</strong>
                  </button>
                ))}
              </div>
              <button className="analytics-link" onClick={() => scrollTo("skills")}>
                Explore all {SKILLS.length} skills <ArrowRight size={15} />
              </button>
            </article>

            <article className="panel analytics-panel achievement-distribution-panel">
              <div className="analytics-heading">
                <div>
                  <div className="section-kicker">ACHIEVEMENT MIX</div>
                  <h2>Recognition by <span>category.</span></h2>
                  <p>{ACHIEVEMENTS.length} listed milestones grouped by their recorded category.</p>
                </div>
                <span className="analytics-heading-icon"><Award size={18} /></span>
              </div>
              <div className="achievement-distribution-chart">
                {achievementBreakdown.map(({ category, count }, index) => (
                  <button
                    className="achievement-distribution-row"
                    key={category}
                    onClick={() => focusAchievementCategory(category, count, ACHIEVEMENT_CHART_COLORS[index])}
                    aria-label={`View ${count} ${category} ${count === 1 ? "achievement" : "achievements"}`}
                  >
                    <span className="achievement-distribution-label">{category}</span>
                    <strong>{count}</strong>
                    <span className="achievement-distribution-track" aria-hidden="true">
                      <span
                        className="achievement-distribution-bar"
                        style={{
                          width: `${(count / maxAchievementCount) * 100}%`,
                          backgroundColor: ACHIEVEMENT_CHART_COLORS[index],
                        }}
                      />
                    </span>
                  </button>
                ))}
              </div>
              <button className="analytics-link" onClick={() => scrollTo("achievements")}>
                Explore all {ACHIEVEMENTS.length} achievements <ArrowRight size={15} />
              </button>
            </article>
          </section>

          <section id="about" className="panel about-panel dashboard-section reveal-on-scroll">
            <div className="section-heading">
              <div><div className="section-kicker">A LITTLE ABOUT ME</div><h2>Curious about the <span>why behind the data.</span></h2></div>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <p>I’m Amol, a Computer Science &amp; Engineering (Data Science) student based in Kolhapur. I enjoy starting with a practical question, exploring the data, and explaining what I find in a way people can actually use.</p>
                <p>During my internships with Inlighn Tech and Cognifyz Technology, I worked on exploratory analysis and data visualisation. Outside that work, I’m a Google Student Ambassador for Gemini — I like helping other students get comfortable with new tools, too.</p>
              </div>
              <div className="analysis-approach">
                <h3>How I approach an analysis</h3>
                <ol>
                  <li><span>01</span><div><strong>Start with a question</strong><small>Understand what we need to learn.</small></div></li>
                  <li><span>02</span><div><strong>Get to know the data</strong><small>Clean it, check it, and look for gaps.</small></div></li>
                  <li><span>03</span><div><strong>Explore the patterns</strong><small>Use Python or SQL to find what stands out.</small></div></li>
                  <li><span>04</span><div><strong>Share what matters</strong><small>Make the takeaway clear with a visual.</small></div></li>
                </ol>
              </div>
            </div>
          </section>

          <section id="projects" className="panel projects-panel dashboard-section reveal-on-scroll">
            <div className="section-heading">
              <div><div className="section-kicker">SELECTED WORK</div><h2>A few projects I’ve <span>worked on.</span></h2></div>
              <span className="section-count">{visibleProjects.length} projects <ArrowDownRight size={15} /></span>
            </div>
            <p className="projects-intro">Internship work, a real-world job simulation, dashboards and a few personal builds. Open a case study to see the brief, approach and deliverable.</p>
            <div className="filter-row" aria-label="Filter projects">
              {PROJECT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  className={`filter-chip ${projectFilter === filter ? "filter-chip-active" : ""}`}
                  onClick={() => setProjectFilter(filter)}
                  aria-pressed={projectFilter === filter}
                >
                  {filter === "All projects" && <Search size={14} />}
                  {filter}
                </button>
              ))}
            </div>
            <div className="project-grid">
              {visibleProjects.map((project, index) => (
                <button
                  className="project-card"
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  aria-haspopup="dialog"
                >
                  <span className={`project-image project-image-${index % 5} ${project.coverImage || project.image ? "" : "project-image-custom"}`}>
                    <ProjectArtwork project={project} />
                    {(project.coverImage || project.image) && <span className="project-image-overlay" />}
                    <span className="project-type">{project.category}</span>
                    <span className="project-open"><ArrowUpRight size={17} /></span>
                  </span>
                  <span className="project-copy">
                    <span className="project-title">{project.title}</span>
                    <span className="project-context">{project.context}</span>
                    <span className="project-description">{project.description}</span>
                    <span className="project-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section id="skills" className="skills-dashboard dashboard-section reveal-on-scroll">
            <div className="skills-section-heading">
              <div>
                <div className="section-kicker">TOOLKIT</div>
                <h2>Skills &amp; <span>strengths.</span></h2>
                <p>Tools I use to explore data, build clear visuals, and share useful findings.</p>
              </div>
              <div className="skills-total" aria-label={`${SKILLS.length} technical skills across ${SKILL_CATEGORY_DETAILS.length} categories`}>
                <strong>{SKILLS.length}</strong>
                <span>technical skills<br />{SKILL_CATEGORY_DETAILS.length} skill areas</span>
              </div>
            </div>

            <div className="skills-analytics-grid reveal-on-scroll">
              <div className="skill-visual-column">
                <article className="skill-visual-card" aria-labelledby="skill-mix-title">
                  <div className="skill-visual-card-heading">
                    <div>
                      <span className="section-kicker">CAPABILITY MIX</span>
                      <h3 id="skill-mix-title">Skills by area</h3>
                    </div>
                    <span className="skill-visual-icon"><PieChart size={18} aria-hidden="true" /></span>
                  </div>
                  <div className="skill-donut-content">
                    <div
                      className="skill-donut-wrap"
                    >
                      <svg viewBox="0 0 160 160" role="group" aria-label="Skills by category">
                        <circle className="skill-donut-track" cx="80" cy="80" r={SKILL_DONUT_RADIUS} aria-hidden="true" />
                        {skillSegments.map(({ category, count, color, dashLength, dashOffset }) => (
                          <circle
                            key={category}
                            className="skill-donut-segment"
                            role="button"
                            tabIndex={0}
                            aria-label={`${category}: ${count} listed skills`}
                            cx="80"
                            cy="80"
                            r={SKILL_DONUT_RADIUS}
                            transform="rotate(-90 80 80)"
                            stroke={color}
                            strokeDasharray={`${dashLength} ${SKILL_DONUT_CIRCUMFERENCE - dashLength}`}
                            strokeDashoffset={dashOffset}
                            onClick={() => focusSkillCategory(category, count, color)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                focusSkillCategory(category, count, color);
                              }
                            }}
                          />
                        ))}
                      </svg>
                      <div className="skill-donut-center">
                        <strong>{SKILLS.length}</strong>
                        <span>listed skills</span>
                      </div>
                    </div>
                    <ul className="skill-donut-legend">
                      {skillDistribution.map(({ category, count }, index) => (
                        <li key={category}>
                          <button
                            className="skill-donut-legend-item"
                            onClick={() => focusSkillCategory(category, count, SKILL_CHART_COLORS[index])}
                            aria-label={`View ${count} ${category} skills in the table`}
                          >
                            <span className="skill-donut-legend-dot" style={{ backgroundColor: SKILL_CHART_COLORS[index] }} />
                            <span>{category}</span>
                            <strong>{count}</strong>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="skill-chart-note" id="skills-data-note">Chart shows listed skill counts, not proficiency ratings.</p>
                </article>

                <article className="skill-count-card" aria-labelledby="skill-count-title">
                  <div className="skill-visual-card-heading">
                    <div>
                      <span className="section-kicker">LISTED SKILLS</span>
                      <h3 id="skill-count-title">Tool count by area</h3>
                    </div>
                    <span className="skill-inventory-count">{SKILLS.length} total</span>
                  </div>
                  <div
                    className="skill-count-chart"
                  >
                    {skillDistribution.map(({ category, count }, index) => (
                      <button
                        type="button"
                        className="skill-column-item"
                        key={category}
                        onClick={() => focusSkillCategory(category, count, SKILL_CHART_COLORS[index])}
                        aria-label={`Focus on ${category}: ${count} listed skills`}
                        title={category}
                      >
                        <strong className="skill-column-value">{count}</strong>
                        <span className="skill-column-track">
                          <span
                            className="skill-column-fill"
                            style={{ height: `${(count / maxSkillCount) * 100}%`, backgroundColor: SKILL_CHART_COLORS[index] }}
                          />
                        </span>
                        <span className="skill-column-label">{SKILL_CHART_LABELS[category]}</span>
                      </button>
                    ))}
                  </div>
                  <p className="skill-chart-note">Counts reflect listed tools and concepts—not proficiency.</p>
                </article>
              </div>

              <article className="skill-table-card" aria-labelledby="skill-inventory-title">
                <div className="skill-visual-card-heading">
                  <div>
                    <span className="section-kicker">SKILL INVENTORY</span>
                    <h3 id="skill-inventory-title">Tools &amp; concepts</h3>
                  </div>
                  <span className="skill-inventory-count">{SKILL_CATEGORY_DETAILS.length} areas</span>
                </div>
                <div className="skill-table-wrap">
                  <table className="skill-table" aria-describedby="skills-data-note">
                    <thead>
                      <tr><th scope="col">Skill area</th><th scope="col">Listed skills</th><th scope="col">Count</th></tr>
                    </thead>
                    <tbody>
                      {SKILL_CATEGORY_DETAILS.map(({ category, icon: CategoryIcon }, index) => {
                        const categorySkills = SKILLS.filter((skill) => skill.category === category);
                        return (
                          <tr id={`skill-area-${index}`} key={category}>
                            <th scope="row">
                              <span className="skill-table-category">
                                <CategoryIcon size={17} aria-hidden="true" />
                                <span>{category}</span>
                              </span>
                            </th>
                            <td>
                              <div className="skill-table-tags">
                                {categorySkills.map((skill) => {
                                  const SkillIcon = SKILL_ICONS[skill.name] ?? Code2;
                                  return (
                                    <span className="skill-table-tag" key={skill.name}>
                                      <SkillIcon size={13} aria-hidden="true" />
                                      {skill.name}
                                    </span>
                                  );
                                })}
                              </div>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="skill-count-cell"
                                onClick={() => focusSkillCategory(category, categorySkills.length, SKILL_CHART_COLORS[index])}
                                aria-label={`Focus on ${category}: ${categorySkills.length} listed skills`}
                              >
                                <strong>{categorySkills.length}</strong>
                                <span className="skill-table-track" aria-hidden="true">
                                  <span
                                    className="skill-table-bar"
                                    style={{
                                      width: `${(categorySkills.length / maxSkillCount) * 100}%`,
                                      backgroundColor: SKILL_CHART_COLORS[index],
                                    }}
                                  />
                                </span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot>
                      <tr><th scope="row" colSpan={2}>Total listed skills</th><td>{SKILLS.length}</td></tr>
                    </tfoot>
                  </table>
                </div>
              </article>
            </div>

            <section
              id="hobbies"
              className="soft-interests-panel dashboard-section reveal-on-scroll"
              aria-label="Soft skills and personal interests"
            >
              <div className="soft-interests-column">
                <div className="soft-interests-heading">
                  <span className="section-kicker">HOW I WORK</span>
                  <h3 id="soft-skills-title">Soft skills</h3>
                  <p>Strengths I bring to analysis, teamwork, and communication.</p>
                </div>
                <div className="soft-skill-grid">
                  {SOFT_SKILLS.map(({ name, icon }) => {
                    const Icon = SOFT_SKILL_ICONS[icon];
                    return (
                      <div className="soft-skill-item" key={name}>
                        <span className="soft-skill-icon"><Icon size={18} aria-hidden="true" /></span>
                        <strong>{name}</strong>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="soft-interests-column soft-interests-hobbies" aria-labelledby="hobbies-title">
                <div className="soft-interests-heading">
                  <span className="section-kicker">OUTSIDE ANALYSIS</span>
                  <h3 id="hobbies-title">Interests &amp; hobbies</h3>
                  <p>A few things I enjoy away from project work.</p>
                </div>
                <div className="hobby-grid">
                  {HOBBIES.map(({ name, icon: Icon }) => (
                    <article className="hobby-card" key={name}>
                      <span className="hobby-icon"><Icon size={19} aria-hidden="true" /></span>
                      <h4>{name}</h4>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </section>

          <section id="experience" className="panel experience-panel dashboard-section reveal-on-scroll">
            <div className="section-heading">
              <div><div className="section-kicker">EXPERIENCE</div><h2>Where I’ve <span>contributed.</span></h2></div>
              <span className="section-count">{EXPERIENCES.length} experiences <BriefcaseBusiness size={15} /></span>
            </div>
            <div className="experience-list">
              {orderedExperiences.map((experience) => (
                <article
                  className={`timeline-card experience-item ${experience.status === "current" ? "experience-current" : ""}`}
                  key={`${experience.company}-${experience.role}`}
                >
                  <span className="experience-logo">{experience.company.slice(0, 1)}</span>
                  <div className="experience-details">
                    <h3>{experience.role}</h3>
                    <div className="experience-company-line">
                      <span>{experience.company}</span>
                      {experience.status === "current" && <span className="experience-status">CURRENT</span>}
                    </div>
                    <p>{experience.description[0]}</p>
                    {experience.description.length > 1 && (
                      <details className="experience-more">
                        <summary>More about this role</summary>
                        <ul>{experience.description.slice(1).map((detail) => <li key={detail}>{detail}</li>)}</ul>
                      </details>
                    )}
                  </div>
                  <span className="experience-date">{experience.period}</span>
                </article>
              ))}
            </div>
          </section>

          <section id="education" className="panel education-panel dashboard-section reveal-on-scroll">
            <div className="section-heading">
              <div><div className="section-kicker">EDUCATION</div><h2>Learning, <span>step by step.</span></h2></div>
              <GraduationCap className="highlights-award" size={24} />
            </div>
            <div className="education-list">
              {EDUCATION.map((item, index) => (
                <article className={`timeline-card education-item ${index === 0 ? "education-current" : ""}`} key={item.title}>
                  <span className="education-icon"><GraduationCap size={20} /></span>
                  <div className="education-copy">
                    <h3>{item.title}</h3>
                    <div className="education-school-line">
                      <p>{item.school}</p>
                      {index === 0 && <span className="experience-status">CURRENT</span>}
                    </div>
                    <span>{item.location}</span>
                  </div>
                  <span className="education-period">{item.period}</span>
                </article>
              ))}
            </div>
          </section>

          <section id="achievements" className="panel highlights-panel dashboard-section reveal-on-scroll">
            <div className="section-heading">
              <div><div className="section-kicker">CERTIFICATES &amp; MILESTONES</div><h2>Credentials and moments <span>that matter.</span></h2></div>
              <Award className="highlights-award" size={24} />
            </div>
            <div className="filter-row milestone-filter-row" aria-label="Filter milestones">
              {MILESTONE_FILTERS.map((filter) => (
                <button
                  key={filter}
                  className={`filter-chip ${milestoneFilter === filter ? "filter-chip-active" : ""}`}
                  onClick={() => setMilestoneFilter(filter)}
                  aria-pressed={milestoneFilter === filter}
                >
                  {filter === "All milestones" && <Award size={14} />}
                  {filter}
                </button>
              ))}
            </div>
            <div className="highlight-grid">
              {visibleMilestones.map((highlight) => (
                <a className="highlight-card" key={highlight.title} href={highlight.image} target="_blank" rel="noopener noreferrer">
                  <img src={highlight.image} alt={highlight.title} loading="lazy" />
                  <span className="highlight-shade" />
                  <span className="highlight-category">{highlight.category}</span>
                  <span className="highlight-title">{highlight.title}</span>
                  <span className="highlight-open"><ExternalLink size={15} /></span>
                </a>
              ))}
            </div>
          </section>

          <section id="contact" className="contact-banner dashboard-section reveal-on-scroll">
            <div className="contact-banner-copy">
              <span className="contact-eyebrow"><span /> GET IN TOUCH</span>
              <h2>Have a question or<br />an opportunity in data?</h2>
              <p>I’d be glad to hear from you. Send me a note and I’ll get back to you.</p>
            </div>
            <div className="contact-banner-actions">
              <div className="contact-methods">
                <a className="contact-method" href="tel:+918669750625">
                  <Phone size={17} aria-hidden="true" />
                  <span><small>Call me</small><strong>+91 8669750625</strong></span>
                </a>
                <a className="contact-method" href="mailto:amolemail10@gmail.com">
                  <Mail size={17} aria-hidden="true" />
                  <span><small>Email me</small><strong>amolemail10@gmail.com</strong></span>
                </a>
              </div>
              <div className="contact-social-links" aria-label="Social media profiles">
                <a href="https://github.com/amol-rangrao-patil" target="_blank" rel="noopener noreferrer">
                  <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a href="https://linkedin.com/in/amol-rangrao-patil" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© {new Date().getFullYear()} Amol Patil</span>
            <div className="footer-links">
              <a href="https://github.com/amol-rangrao-patil" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a>
              <a href="https://linkedin.com/in/amol-rangrao-patil" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
            </div>
          </footer>
        </div>
      </main>

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button ref={modalCloseRef} className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button>
            <ProjectArtwork project={selectedProject} modal />
            <div className="modal-content">
              <span className="section-kicker">{selectedProject.category}</span>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <div className="case-study-context"><span>CONTEXT</span><strong>{selectedProject.context}</strong></div>
              <div className="case-study-block"><span>THE OBJECTIVE</span><p>{selectedProject.objective}</p></div>
              <div className="case-study-block">
                <span>WHAT I DID</span>
                <ol>{selectedProject.approach.map((step) => <li key={step}>{step}</li>)}</ol>
              </div>
              <div className="case-study-deliverable"><span>DELIVERABLE</span><strong>{selectedProject.deliverable}</strong></div>
<div className="modal-tags">{selectedProject.tags.map((tag) => <span key={tag}><Check size={13} />{tag}</span>)}</div>
              <a className="button-primary modal-contact" href="mailto:amolemail10@gmail.com?subject=Let's%20talk%20about%20your%20project">Ask me about this project <Mail size={16} /></a>
            </div>
          </section>
        </div>
      )}

      {resumeNoticeOpen && (
        <div className="modal-backdrop" onClick={() => setResumeNoticeOpen(false)}>
          <section
            className="resume-notice-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-notice-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={resumeNoticeCloseRef}
              className="modal-close"
              type="button"
              onClick={() => setResumeNoticeOpen(false)}
              aria-label="Close resume update notice"
            >
              <X size={20} />
            </button>
            <span className="resume-notice-icon"><Download size={22} aria-hidden="true" /></span>
            <span className="section-kicker">RESUME</span>
            <h2 id="resume-notice-title">Resume updated soon</h2>
            <p>My updated resume will be available here soon. Thanks for your interest!</p>
            <button className="button-primary resume-notice-action" type="button" onClick={() => setResumeNoticeOpen(false)}>
              Got it
            </button>
          </section>
        </div>
      )}

      {chartFocus && (
        <div
          className="chart-focus-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setChartFocus(null);
          }}
        >
          <button
            ref={chartFocusCloseRef}
            className="chart-focus-close"
            type="button"
            onClick={() => setChartFocus(null)}
            aria-label="Close chart focus and show the full website"
          >
            <X size={21} />
          </button>
          <section
            className="chart-focus-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="chart-focus-title"
            aria-describedby="chart-focus-description"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <span className="section-kicker">{chartFocus.chartTitle}</span>
            <h2 id="chart-focus-title">{chartFocus.label}</h2>
            <p id="chart-focus-description">
              {chartFocus.value} of {chartFocus.total} {chartFocus.unit} · {Math.round((chartFocus.value / chartFocus.total) * 100)}% of this chart
            </p>
            <div className="chart-focus-selection">
              <div className="chart-focus-selection-heading">
                <span className="chart-focus-dot" style={{ backgroundColor: chartFocus.color }} />
                <strong>{chartFocus.label}</strong>
                <span>{chartFocus.value}</span>
              </div>
              <span className="chart-focus-track">
                <span
                  style={{
                    width: `${(chartFocus.value / chartFocus.total) * 100}%`,
                    backgroundColor: chartFocus.color,
                  }}
                />
              </span>
            </div>
            <div className="chart-focus-related">
              <h3>Related {chartFocus.unit === "listed skills" ? "skills" : chartFocus.unit}</h3>
              <ul>
                {chartFocus.relatedItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
