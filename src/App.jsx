import { useState } from "react";
import "./index.css";
import animeAvatar from "./assets/anime-avatar.jpg";
const PROFILE = {
  name: "Ashley Shane Dialde",
  badge: "ADV 101 • BSIT 2nd Year",
  title: "2nd Year BSIT Student • Aspiring Developer",
  bio: "I'm Ashley Shane Dialde, a 2nd-year Bachelor of Science in Information Technology (BSIT) student from Davao del Sur, currently residing in Purok Salvation, R. Castillo, Agdao Proper, Davao City. I build responsive React applications, organize clean front-end interfaces, and keep learning practical software development.",
  email: "ashleyshane.dialde@hcdc.edu.ph",
  github: "https://github.com/ashley-dialde-portfolio",
  linkedin: "https://linkedin.com/in/ashley-shane-dialde",
  avatar: animeAvatar,
  avatarAlt: "Anime illustration for Ashley Shane Dialde",
};

const RESUME = {
  fullName: "Ashley Shane Dialde",
  courseYear: "2nd Year College — Bachelor of Science in Information Technology (BSIT)",
  courseCode: "ADV 101 • IT Elective 1",
  birthDate: "February 9, 2007",
  provinceOrigin: "Davao del Sur",
  address: "Purok Salvation, R. Castillo, Agdao Proper, Davao City",
  email: "ashleyshane.dialde@hcdc.edu.ph",
  objective:
    "Seeking opportunities and practical software projects to apply IT fundamentals, web development skills, and structured problem-solving in real-world environments.",
  education: {
    program: "Bachelor of Science in Information Technology (BSIT)",
    standing: "2nd Year Undergraduate",
    location: "Davao del Sur & Davao City, Philippines",
  },
};

const SKILL_GROUPS = [
  {
    category: "Web & UI",
    items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "PHP", "MySQL", "REST APIs"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "VS Code", "Vite", "Vercel"],
  },
];

const PROJECTS = [
  {
    title: "Clinic Appointment & Queue System",
    summary:
      "Web interface for booking campus clinic slots, viewing live queue numbers, and managing patient check-ins.",
    stack: ["React", "JavaScript", "CSS3"],
    repo: "https://github.com/ashley-dialde-portfolio/clinic-queue-system",
    demo: "https://ashley-clinic-queue.vercel.app",
  },
  {
    title: "Expense & Allowance Tracker",
    summary:
      "Mobile-first budgeting app that categorizes daily student expenses and calculates weekly remaining allowance.",
    stack: ["React", "LocalStorage", "CSS Flexbox"],
    repo: "https://github.com/ashley-dialde-portfolio/allowance-tracker",
    demo: "https://ashley-allowance.vercel.app",
  },
  {
    title: "IT Ticketing & Helpdesk Portal",
    summary:
      "Dashboard for submitting hardware/network support tickets, filtering by priority, and tracking resolution status.",
    stack: ["React", "REST API", "Vite"],
    repo: "https://github.com/ashley-dialde-portfolio/it-helpdesk-portal",
    demo: "https://ashley-helpdesk.vercel.app",
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [imgMissing, setImgMissing] = useState(false);

  const categories = ["All", ...SKILL_GROUPS.map((group) => group.category)];

  const visibleSkills =
    selectedCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === selectedCategory);

  const personalDetails = [
    { label: "Full Name", value: RESUME.fullName },
    { label: "Birth Date", value: RESUME.birthDate },
    { label: "Province of Origin", value: RESUME.provinceOrigin },
    { label: "Current Address", value: RESUME.address },
    { label: "Course / Year", value: RESUME.courseYear },
    { label: "Course Code", value: RESUME.courseCode },
  ];

  return (
    <div id="top" className="page">
      <header className="navbar">
        <a href="#top" className="brand">
          {PROFILE.name}
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#about">About Me</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="container">
        {/* Hero Section */}
        <section id="hero" className="hero">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="eyebrow">{PROFILE.badge}</p>
              <h1>{PROFILE.name}</h1>
              <p className="hero-copy">{PROFILE.title}</p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                </a>
                <a href="#resume" className="btn btn-secondary">
                  Go to Resume
                </a>
              </div>
            </div>

            <div className="hero-visual">
              {!imgMissing ? (
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.avatarAlt}
                  className="hero-anime-img"
                  onError={() => setImgMissing(true)}
                />
              ) : (
                <div className="hero-anime-placeholder">
                  <span>Add image URL or save public/anime-avatar.jpg</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="section">
          <div className="section-header">
            <div>
              <h2>About Me</h2>
              <p className="section-sub">Background, focus areas, and resume.</p>
            </div>
          </div>
          <p className="bio-text">{PROFILE.bio}</p>
          <a href="#resume" className="card-link">
            Read Resume Details →
          </a>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="section-header">
            <div>
              <h2>Technical Skills</h2>
              <p className="section-sub">Filter by category to explore core tools.</p>
            </div>
            <div className="filter-bar" role="group" aria-label="Skill categories">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category ? "filter-btn active" : "filter-btn"
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid">
            {visibleSkills.map((group) => (
              <article key={group.category} className="card">
                <h3>{group.category}</h3>
                <ul className="tag-list">
                  {group.items.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects Showcase Section */}
        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <h2>Projects Showcase</h2>
              <p className="section-sub">Selected academic and personal builds.</p>
            </div>
          </div>

          <div className="grid">
            {PROJECTS.map((project, index) => (
              <article key={project.title} className="card">
                <span className="project-num">0{index + 1}</span>
                <h3>{project.title}</h3>
                <p className="card-copy">{project.summary}</p>
                <ul className="tag-list">
                  {project.stack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="project-actions">
                  <a href={project.repo} target="_blank" rel="noreferrer" className="card-link">
                    GitHub Repo ↗
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="card-link">
                    Live Demo ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Resume Section */}
        <section id="resume" className="section">
          <div className="resume-header-bar">
            <div>
              <h2>Resume</h2>
              <p className="section-sub">{RESUME.courseYear}</p>
            </div>
          </div>

          <div className="details-grid">
            {personalDetails.map((item) => (
              <div key={item.label} className="detail-card">
                <span className="detail-label">{item.label}</span>
                <span className="detail-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="resume-block">
            <h3>Career Objective</h3>
            <p className="card-copy">{RESUME.objective}</p>
          </div>

          <div className="resume-block">
            <h3>Education</h3>
            <div className="detail-card">
              <span className="detail-label">{RESUME.education.program}</span>
              <span className="detail-value">
                {RESUME.education.standing} — {RESUME.education.location}
              </span>
            </div>
          </div>
        </section>

        {/* Contact Links Section */}
        <section id="contact" className="section">
          <div className="section-header">
            <div>
              <h2>Contact Links</h2>
              <p className="section-sub">Connect via email, GitHub, or LinkedIn.</p>
            </div>
          </div>

          <div className="grid">
            <a href={`mailto:${PROFILE.email}`} className="card">
              <span className="detail-label">Email</span>
              <strong>{PROFILE.email}</strong>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="card">
              <span className="detail-label">GitHub</span>
              <strong>github.com/keikoinactive</strong>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="card">
              <span className="detail-label">LinkedIn</span>
              <strong>linkedin.com/in/keiko</strong>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} • {RESUME.courseCode}
          </span>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </div>
      </footer>
    </div>
  );
}