import React, { useEffect, useRef, useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const DATA = {
  name: "Akash Barman",
  title: "Frontend Developer",
  tagline: "2+ years building pixel-perfect React interfaces & full-stack solutions",
  email: "1998akashbarman@gmail.com",
  phone: "+91 6261081914",
  location: "Jabalpur, Madhya Pradesh, India",
  about:
    "Frontend Developer with 2+ years of experience specializing in React.js, JavaScript, and TypeScript. Expert in translating Figma designs into scalable, pixel-perfect e-commerce interfaces while actively expanding into backend development to deliver full-stack solutions. Proven track record of optimizing web performance and collaborating with cross-functional teams.",
  experience: [
    {
      company: "SVAM International Inc.",
      location: "Noida",
      period: "August 2024 – March 2025",
      role: "Frontend Developer",
      bullets: [
        "Architected high-performance UIs with React.js, TypeScript, MUI & modern CSS",
        "Translated Figma designs into pixel-perfect, interactive frontend components",
        "Defined & integrated RESTful API requirements with backend engineers",
        "Managed CI/CD pipelines, Git branching strategy & Merge Requests to production",
        "Optimised state management patterns, reducing render cycles for better scalability",
      ],
    },
    {
      company: "DXC Technology",
      location: "Bengaluru, Karnataka",
      period: "Feb 2022 – May 2023",
      role: "Associate Professional Software Engineer",
      bullets: [
        "Built dynamic web interfaces with React.js and JavaScript across all devices",
        "Integrated RESTful APIs to sync frontend with backend services",
        "Revitalised UI/UX of core modules with improved visual hierarchy",
        "Standardised Git workflows with branch management & peer code reviews",
        "Delivered iterative features in close collaboration with cross-functional teams",
      ],
    },
    {
      company: "IGT Solutions",
      location: "Viman Nagar, Pune, Maharashtra",
      period: "Dec 2021 – Jan 2022",
      role: "Associate Trainee Engineer",
      bullets: [
        "Handled diverse flight-related issues including missed connections & overbooking",
        "Advised passengers on refund requests and travel insurance claim solutions",
        "Enhanced customer satisfaction in a fast-paced travel support environment",
      ],
    },
  ],
  projects: [
    { name: "Zoom Notary", desc: "Remote online notarization platform" },
    { name: "Funds Man", desc: "Investment & funds management dashboard" },
    { name: "Etho Suit", desc: "Enterprise business suite application" },
    { name: "Tour Guide", desc: "Interactive travel guidance platform" },
    { name: "Service Internal", desc: "Internal service management tool" },
  ],
  skillGroups: [
    {
      label: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    },
    {
      label: "Frontend",
      items: ["React.js", "Next.js", "Redux Toolkit", "Material UI", "Tailwind CSS"],
    },
    {
      label: "Backend & DB",
      items: ["Node.js", "Express.js", "MongoDB", "Firebase", "Supabase"],
    },
    {
      label: "Tools & Platforms",
      items: ["WebSockets (Socket.io)", "RESTful APIs", "Git / GitLab", "Webpack", "Vite"],
    },
  ],
  // flat list for hero strip
  skills: [
    "React.js", "TypeScript", "Next.js", "Node.js", "Redux Toolkit",
    "Material UI", "Tailwind CSS", "MongoDB", "Git / GitLab", "Vite",
  ],
  education: [
    {
      degree: "B.Tech — Information Technology",
      institution: "Shri Ram Institute of Technology (SRIT), Jabalpur",
      year: "2017 – 2021",
      note: "CGPA: 7.13",
    },
  ],
};

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useParallax(speed = 0.4) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
      el.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);
  return ref;
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("revealed"); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function HeroSection() {
  const bgRef = useParallax(0.35);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 22,
        y: (e.clientY / window.innerHeight - 0.5) * 14,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero">
      {/* Parallax grid background */}
      <div className="hero-bg-grid" ref={bgRef} />

      {/* Floating orbs */}
      <div className="orb orb-1" style={{ transform: `translate(${mouse.x * 1.2}px, ${mouse.y * 0.8}px)` }} />
      <div className="orb orb-2" style={{ transform: `translate(${-mouse.x * 0.9}px, ${mouse.y * 1.3}px)` }} />
      <div className="orb orb-3" style={{ transform: `translate(${mouse.x * 0.6}px, ${-mouse.y * 1.1}px)` }} />

      {/* Geometric accent lines */}
      <svg className="hero-lines" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <line x1="0" y1="700" x2="600" y2="0" stroke="rgba(99,220,185,0.07)" strokeWidth="1" />
        <line x1="200" y1="700" x2="900" y2="0" stroke="rgba(99,220,185,0.05)" strokeWidth="1" />
        <line x1="1200" y1="700" x2="400" y2="0" stroke="rgba(99,220,185,0.05)" strokeWidth="1" />
        <circle cx="900" cy="120" r="180" fill="none" stroke="rgba(99,220,185,0.04)" strokeWidth="1" />
        <circle cx="900" cy="120" r="100" fill="none" stroke="rgba(99,220,185,0.06)" strokeWidth="1" />
      </svg>

      {/* 3D card */}
      <div
        className="hero-card"
        style={{
          transform: `perspective(1000px) rotateX(${-mouse.y * 0.25}deg) rotateY(${mouse.x * 0.3}deg) translateZ(0)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div className="hero-card-inner">
          <div className="hero-badge">Frontend Engineer</div>
          <h1 className="hero-name">
            <span className="hero-name-first">Akash</span>
            <span className="hero-name-last">Barman</span>
          </h1>
          <p className="hero-tagline">{DATA.tagline}</p>

          <div className="hero-skills-strip">
            {DATA.skills.slice(0, 5).map((s) => (
              <span key={s} className="skill-pill">{s}</span>
            ))}
          </div>

          <div className="hero-cta">
            <button
              className="btn-primary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >Get in Touch</button>
            <button
              className="btn-ghost"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >View Work</button>
          </div>
        </div>

        {/* Avatar placeholder */}
        <div className="hero-avatar">
          <div className="avatar-ring" />
          <div className="avatar-ring avatar-ring-2" />
          <div className="avatar-initials">AB</div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useReveal();
  return (
    <section className="section about-section" id="about">
      <div className="reveal-wrap" ref={ref}>
        <div className="section-label">01 — About</div>
        <div className="about-grid">
          <div className="about-text-col">
            <h2 className="section-heading">The person<br /><em>behind the code</em></h2>
            <p className="about-body">{DATA.about}</p>
            <div className="contact-row">
              <span className="contact-chip">📧 {DATA.email}</span>
              <span className="contact-chip">📞 {DATA.phone}</span>
              <span className="contact-chip">📍 {DATA.location}</span>
            </div>
          </div>
          <div className="about-stat-col">
            <div className="stat-card"><div className="stat-num">2+</div><div className="stat-lbl">Years Experience</div></div>
            <div className="stat-card"><div className="stat-num">5</div><div className="stat-lbl">Products Shipped</div></div>
            <div className="stat-card"><div className="stat-num">10+</div><div className="stat-lbl">Skills Mastered</div></div>
            <div className="stat-card"><div className="stat-num">3</div><div className="stat-lbl">Companies</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const ref = useReveal();
  const [open, setOpen] = useState(0);
  return (
    <section className="section exp-section" id="experience">
      <div className="reveal-wrap" ref={ref}>
        <div className="section-label">02 — Experience</div>
        <h2 className="section-heading">Where I've<br /><em>built things</em></h2>
        <div className="timeline">
          {DATA.experience.map((exp, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-dot" />
              <div className="timeline-body">
                <div className="exp-header" onClick={() => setOpen(open === i ? -1 : i)} style={{cursor:"pointer"}}>
                  <div>
                    <div className="exp-period">{exp.period}</div>
                    <div className="exp-company">{exp.company}</div>
                    <div className="exp-role">{exp.role} · {exp.location}</div>
                  </div>
                  <span className="exp-toggle">{open === i ? "−" : "+"}</span>
                </div>
                {open === i && (
                  <ul className="exp-bullets">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const ref = useReveal();
  const bgRef = useParallax(0.2);
  return (
    <section className="section skills-section" id="skills">
      <div className="skills-parallax-bg" ref={bgRef} />
      <div className="reveal-wrap" ref={ref}>
        <div className="section-label">03 — Skills</div>
        <h2 className="section-heading">My tech<br /><em>arsenal</em></h2>
        <div className="skill-groups">
          {DATA.skillGroups.map((group, gi) => (
            <div className="skill-group" key={gi}>
              <div className="skill-group-label">{group.label}</div>
              <div className="skill-group-chips">
                {group.items.map((skill, i) => (
                  <div
                    key={skill}
                    className="skill-card"
                    style={{ animationDelay: `${(gi * 5 + i) * 0.06}s` }}
                  >
                    <div className="skill-card-inner">
                      <div className="skill-icon">{SKILL_ICONS[skill] || "⚡"}</div>
                      <div className="skill-name">{skill}</div>
                    </div>
                    <div className="skill-glow" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILL_ICONS = {
  "JavaScript (ES6+)": "𝗝𝗦", "TypeScript": "𝗧𝗦", "HTML5": "🌐", "CSS3": "🎨",
  "React.js": "⚛️", "Next.js": "▲", "Redux Toolkit": "🔄", "Material UI": "◾", "Tailwind CSS": "💨",
  "Node.js": "🟢", "Express.js": "🚂", "MongoDB": "🍃", "Firebase": "🔥", "Supabase": "⚡",
  "WebSockets (Socket.io)": "🔌", "RESTful APIs": "🔗", "Git / GitLab": "🔀", "Webpack": "📦", "Vite": "⚡",
};

function ProjectsSection() {
  const ref = useReveal();
  return (
    <section className="section projects-section" id="projects">
      <div className="reveal-wrap" ref={ref}>
        <div className="section-label">04 — Projects</div>
        <h2 className="section-heading">Things I've<br /><em>shipped</em></h2>
        <div className="projects-grid">
          {DATA.projects.map((proj, i) => (
            <div className="proj-card" key={i} style={{ "--i": i }}>
              <div className="proj-number">0{i + 1}</div>
              <div className="proj-name">{proj.name}</div>
              <div className="proj-desc">{proj.desc}</div>
              <div className="proj-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  const ref = useReveal();
  return (
    <section className="section edu-section" id="education">
      <div className="reveal-wrap" ref={ref}>
        <div className="section-label">05 — Education</div>
        <h2 className="section-heading">Academic<br /><em>foundation</em></h2>
        <div className="edu-list">
          {DATA.education.map((e, i) => (
            <div className="edu-item" key={i}>
              <div className="edu-year">{e.year}</div>
              <div className="edu-detail">
                <div className="edu-degree">{e.degree}</div>
                {e.institution && <div className="edu-inst">{e.institution}</div>}
                {e.note && <div className="edu-note">{e.note}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const ref = useReveal();
  const bgRef = useParallax(0.25);
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-parallax-bg" ref={bgRef} />
      <div className="reveal-wrap" ref={ref}>
        <div className="section-label">06 — Contact</div>
        <h2 className="section-heading">Let's build<br /><em>something</em></h2>
        <div className="contact-grid">
          {[
            { icon: "✉", label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
            { icon: "☎", label: "Phone", value: DATA.phone, href: `tel:${DATA.phone}` },
            { icon: "⌂", label: "Location", value: DATA.location, href: null },
          ].map((c) => (
            <a key={c.label} className="contact-card" href={c.href || "#"}>
              <div className="contact-card-icon">{c.icon}</div>
              <div className="contact-card-label">{c.label}</div>
              <div className="contact-card-value">{c.value}</div>
            </a>
          ))}
        </div>
        <p className="footer-note">Designed & built by Akash Barman · {new Date().getFullYear()}</p>
      </div>
    </section>
  );
}

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["About", "Experience", "Skills", "Projects", "Education", "Contact"];
  const isDark = theme === "dark";
  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-logo">AB</div>
      <div className="nav-links">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
        ))}
      </div>
      <button className="theme-toggle" onClick={toggleTheme} title={isDark ? "Switch to Light" : "Switch to Dark"}>
        <span className="theme-toggle-icon">{isDark ? "🌙" : "☀️"}</span>
        <span className="theme-toggle-track">
          <span className={`theme-toggle-thumb ${isDark ? "" : "theme-toggle-thumb-light"}`} />
        </span>
      </button>
    </nav>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const isLight = theme === "light";

  const themeVars = isLight ? `
    --bg: #f4f6f8;
    --bg-2: #edf0f3;
    --bg-card: #ffffff;
    --bg-card-hover: #f0f4f8;
    --accent: #0a8f6a;
    --accent-dim: rgba(10,143,106,0.10);
    --accent-glow: rgba(10,143,106,0.22);
    --text: #0f1923;
    --text-muted: #4a5e72;
    --text-faint: #a0b0c0;
    --border: rgba(10,143,106,0.16);
    --border-strong: rgba(10,143,106,0.32);
  ` : `
    --bg: #080c10;
    --bg-2: #0d1117;
    --bg-card: #111820;
    --bg-card-hover: #151e28;
    --accent: #63dcb9;
    --accent-dim: rgba(99,220,185,0.12);
    --accent-glow: rgba(99,220,185,0.25);
    --text: #e8edf2;
    --text-muted: #7a8fa3;
    --text-faint: #3a4a5a;
    --border: rgba(99,220,185,0.14);
    --border-strong: rgba(99,220,185,0.28);
  `;

  return (
    <>
      <style>{CSS}</style>
      <style>{`:root { ${themeVars} }`}</style>
      <div className="portfolio-root">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </div>
    </>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

  :root {
    --bg: #080c10;
    --bg-2: #0d1117;
    --bg-card: #111820;
    --bg-card-hover: #151e28;
    --accent: #63dcb9;
    --accent-dim: rgba(99,220,185,0.12);
    --accent-glow: rgba(99,220,185,0.25);
    --text: #e8edf2;
    --text-muted: #7a8fa3;
    --text-faint: #3a4a5a;
    --border: rgba(99,220,185,0.14);
    --border-strong: rgba(99,220,185,0.28);
    --font-display: 'Syne', sans-serif;
    --font-mono: 'Space Mono', monospace;
    --radius: 16px;
    --radius-lg: 28px;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-display);
    overflow-x: hidden;
  }

  a { color: inherit; text-decoration: none; }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 48px;
    transition: all 0.35s ease;
  }
  .navbar-scrolled {
    background: rgba(8,12,16,0.85);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--border);
    padding: 14px 48px;
  }
  .nav-logo {
    font-family: var(--font-mono);
    font-size: 18px;
    font-weight: 700;
    color: var(--accent);
    width: 40px; height: 40px;
    border: 1.5px solid var(--border-strong);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
  }
  .nav-links { display: flex; gap: 32px; }
  .nav-link {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.08em;
    color: var(--text-muted);
    transition: color 0.2s;
    text-transform: uppercase;
  }
  .nav-link:hover { color: var(--accent); }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    position: relative;
    overflow: hidden;
    padding: 100px 48px 80px;
  }
  .hero-bg-grid {
    position: absolute; inset: -20%;
    background-image:
      linear-gradient(rgba(99,220,185,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,220,185,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    will-change: transform;
  }
  .hero-lines {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    pointer-events: none;
  }
  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    will-change: transform;
    transition: transform 0.15s ease-out;
  }
  .orb-1 {
    width: 480px; height: 480px;
    background: radial-gradient(circle, rgba(99,220,185,0.13) 0%, transparent 70%);
    top: -80px; right: -60px;
  }
  .orb-2 {
    width: 360px; height: 360px;
    background: radial-gradient(circle, rgba(56,120,220,0.10) 0%, transparent 70%);
    bottom: 40px; left: -80px;
  }
  .orb-3 {
    width: 240px; height: 240px;
    background: radial-gradient(circle, rgba(220,99,185,0.08) 0%, transparent 70%);
    top: 40%; right: 30%;
  }

  .hero-card {
    position: relative; z-index: 2;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 56px 64px;
    max-width: 860px; width: 100%;
    display: flex; align-items: center; gap: 56px;
    box-shadow: 0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px var(--border);
  }
  .hero-card-inner { flex: 1; }

  .hero-badge {
    display: inline-flex; align-items: center;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent);
    background: var(--accent-dim);
    border: 1px solid var(--border-strong);
    border-radius: 100px;
    padding: 6px 16px;
    margin-bottom: 24px;
  }
  .hero-badge::before { content: '●'; margin-right: 8px; font-size: 8px; animation: blink 1.4s infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .hero-name {
    font-size: clamp(2.8rem, 5.5vw, 4.8rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.03em;
    margin-bottom: 18px;
  }
  .hero-name-first { display: block; color: var(--text); }
  .hero-name-last { display: block; color: var(--accent); }

  .hero-tagline {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--text-muted);
    line-height: 1.7;
    margin-bottom: 28px;
    max-width: 380px;
  }

  .hero-skills-strip {
    display: flex; flex-wrap: wrap; gap: 8px;
    margin-bottom: 36px;
  }
  .skill-pill {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-muted);
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--text-faint);
    border-radius: 100px;
    padding: 5px 12px;
    transition: all 0.2s;
  }
  .skill-pill:hover { color: var(--accent); border-color: var(--border-strong); }

  .hero-cta { display: flex; gap: 14px; }
  .btn-primary, .btn-ghost { cursor: pointer; border: none; font-family: var(--font-mono); }
  .btn-primary {
    display: inline-flex; align-items: center;
    background: var(--accent);
    color: #080c10;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    padding: 13px 28px;
    border-radius: 100px;
    transition: all 0.25s;
    box-shadow: 0 0 0 0 var(--accent-glow);
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px var(--accent-glow);
  }
  .btn-ghost {
    display: inline-flex; align-items: center;
    color: var(--text-muted);
    font-size: 12px;
    letter-spacing: 0.06em;
    padding: 13px 28px;
    border-radius: 100px;
    border: 1px solid var(--border-strong);
    background: transparent;
    transition: all 0.25s;
  }
  .btn-ghost:hover { color: var(--accent); border-color: var(--accent); transform: translateY(-2px); }

  .hero-avatar {
    position: relative;
    width: 160px; height: 160px;
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
  }
  .avatar-ring {
    position: absolute; inset: 0;
    border-radius: 50%;
    border: 1.5px solid var(--border-strong);
    animation: spin-slow 12s linear infinite;
  }
  .avatar-ring-2 {
    inset: 14px;
    border-color: rgba(99,220,185,0.2);
    animation-direction: reverse;
    animation-duration: 8s;
  }
  @keyframes spin-slow { to { transform: rotate(360deg); } }
  .avatar-initials {
    width: 110px; height: 110px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--bg-2) 0%, #182030 100%);
    border: 2px solid var(--border-strong);
    display: flex; align-items: center; justify-content: center;
    font-size: 32px;
    font-weight: 800;
    color: var(--accent);
    letter-spacing: 2px;
    box-shadow: 0 0 40px var(--accent-glow);
  }

  .hero-scroll-hint {
    position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    font-family: var(--font-mono); font-size: 10px;
    letter-spacing: 0.15em; color: var(--text-faint);
    text-transform: uppercase;
    animation: fade-up 1s 1s both;
  }
  .scroll-line {
    width: 1px; height: 40px;
    background: linear-gradient(to bottom, var(--text-faint), transparent);
    animation: extend 1.5s ease-in-out infinite;
  }
  @keyframes extend { 0%,100%{height:40px;opacity:1} 50%{height:60px;opacity:0.5} }
  @keyframes fade-up { from{opacity:0;transform:translateX(-50%) translateY(12px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }

  /* ── REVEAL ANIMATION ── */
  .reveal-wrap { opacity: 0; transform: translateY(48px); transition: all 0.75s cubic-bezier(0.22,1,0.36,1); }
  .reveal-wrap.revealed { opacity: 1; transform: none; }

  /* ── SECTION SHARED ── */
  .section { padding: 110px 48px; position: relative; }
  .section-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.15em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 18px;
  }
  .section-heading {
    font-size: clamp(2.2rem, 4vw, 3.6rem);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.03em;
    margin-bottom: 56px;
  }
  .section-heading em { color: var(--accent); font-style: normal; }

  /* ── ABOUT ── */
  .about-section { max-width: 1200px; margin: 0 auto; }
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
  .about-body {
    font-size: 16px;
    line-height: 1.85;
    color: var(--text-muted);
    margin-bottom: 32px;
  }
  .contact-row { display: flex; flex-direction: column; gap: 10px; }
  .contact-chip {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--text-muted);
  }
  .about-stat-col {
    display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
  }
  .stat-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 28px 24px;
    transition: border-color 0.25s, transform 0.25s;
  }
  .stat-card:hover { border-color: var(--border-strong); transform: translateY(-4px); }
  .stat-num {
    font-size: 2.8rem;
    font-weight: 800;
    color: var(--accent);
    letter-spacing: -0.04em;
    line-height: 1;
    margin-bottom: 8px;
  }
  .stat-lbl {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-faint);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  /* ── EXPERIENCE ── */
  .exp-section { max-width: 1200px; margin: 0 auto; }
  .exp-section .section-heading { margin-bottom: 40px; }
  .timeline { position: relative; padding-left: 32px; }
  .timeline::before {
    content: '';
    position: absolute; left: 0; top: 8px; bottom: 8px;
    width: 1px;
    background: linear-gradient(to bottom, var(--border-strong), transparent);
  }
  .timeline-item {
    position: relative;
    padding: 0 0 48px 32px;
    opacity: 0;
    transform: translateX(-16px);
    transition: all 0.5s ease;
  }
  .revealed .timeline-item { opacity: 1; transform: none; }
  .timeline-dot {
    position: absolute; left: -5px; top: 8px;
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent-glow);
  }
  .exp-period {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-faint);
    letter-spacing: 0.08em;
    margin-bottom: 8px;
    text-transform: uppercase;
  }
  .exp-company {
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 6px;
  }
  .exp-role {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--text-muted);
  }

  /* ── SKILLS ── */
  .skills-section { position: relative; overflow: hidden; }
  .skills-parallax-bg {
    position: absolute; inset: -20%; z-index: 0;
    background:
      radial-gradient(circle at 80% 20%, rgba(99,220,185,0.06) 0%, transparent 50%),
      radial-gradient(circle at 20% 80%, rgba(56,120,220,0.05) 0%, transparent 50%);
    will-change: transform;
  }
  .skills-section .reveal-wrap { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; }
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
  }
  .skill-card {
    position: relative;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 28px 20px;
    cursor: default;
    overflow: hidden;
    transition: transform 0.3s ease, border-color 0.3s;
    opacity: 0; transform: scale(0.9);
    animation: none;
  }
  .revealed .skill-card { opacity: 1; transform: scale(1); transition: opacity 0.4s ease, transform 0.4s ease, border-color 0.3s; }
  .skill-card:hover { transform: translateY(-6px) scale(1.03); border-color: var(--border-strong); }
  .skill-card:hover .skill-glow { opacity: 1; }
  .skill-card-inner { position: relative; z-index: 1; text-align: center; }
  .skill-icon { font-size: 28px; margin-bottom: 10px; display: block; }
  .skill-name { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); letter-spacing: 0.04em; }
  .skill-glow {
    position: absolute; inset: 0;
    background: radial-gradient(circle at center, var(--accent-dim) 0%, transparent 70%);
    opacity: 0; transition: opacity 0.3s;
    pointer-events: none;
  }

  /* ── PROJECTS ── */
  .projects-section { max-width: 1200px; margin: 0 auto; }
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
  }
  .proj-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 36px 32px;
    position: relative;
    overflow: hidden;
    cursor: default;
    transition: all 0.3s ease;
    display: flex; flex-direction: column; gap: 12px;
  }
  .proj-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .proj-card:hover { transform: translateY(-6px); border-color: var(--border-strong); background: var(--bg-card-hover); }
  .proj-card:hover::before { opacity: 1; }
  .proj-number {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-faint);
    letter-spacing: 0.12em;
  }
  .proj-name { font-size: 20px; font-weight: 700; color: var(--text); }
  .proj-desc { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); line-height: 1.7; flex: 1; }
  .proj-arrow {
    font-size: 18px; color: var(--accent);
    transition: transform 0.2s;
  }
  .proj-card:hover .proj-arrow { transform: translateX(6px); }

  /* ── EDUCATION ── */
  .edu-section { max-width: 1200px; margin: 0 auto; }
  .edu-list { display: flex; flex-direction: column; gap: 24px; }
  .edu-item {
    display: flex; align-items: center; gap: 32px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px 32px;
    transition: border-color 0.25s, transform 0.25s;
  }
  .edu-item:hover { border-color: var(--border-strong); transform: translateX(6px); }
  .edu-year {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--accent);
    min-width: 120px;
    letter-spacing: 0.06em;
  }
  .edu-degree { font-size: 16px; font-weight: 600; color: var(--text); }

  /* ── CONTACT ── */
  .contact-section { position: relative; overflow: hidden; }
  .contact-parallax-bg {
    position: absolute; inset: -20%; z-index: 0;
    background: radial-gradient(circle at 50% 50%, rgba(99,220,185,0.07) 0%, transparent 55%);
    will-change: transform;
  }
  .contact-section .reveal-wrap { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; }
  .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-bottom: 56px; }
  .contact-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 36px 28px;
    display: flex; flex-direction: column; gap: 10px;
    transition: all 0.3s ease;
  }
  .contact-card:hover { transform: translateY(-6px); border-color: var(--border-strong); background: var(--bg-card-hover); }
  .contact-card-icon { font-size: 28px; }
  .contact-card-label {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--text-faint);
    text-transform: uppercase;
  }
  .contact-card-value { font-size: 14px; color: var(--text-muted); font-family: var(--font-mono); word-break: break-all; }
  .footer-note {
    text-align: center;
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-faint);
    letter-spacing: 0.06em;
    padding-top: 40px;
    border-top: 1px solid var(--border);
  }

  /* ── EXPERIENCE ACCORDION ── */
  .exp-header {
    display: flex; justify-content: space-between; align-items: flex-start;
    gap: 16px;
  }
  .exp-toggle {
    font-family: var(--font-mono);
    font-size: 20px;
    color: var(--accent);
    line-height: 1;
    min-width: 24px;
    text-align: center;
    margin-top: 20px;
    transition: transform 0.2s;
  }
  .exp-bullets {
    margin-top: 18px;
    padding-left: 18px;
    display: flex; flex-direction: column; gap: 10px;
    animation: fade-in-down 0.3s ease;
  }
  @keyframes fade-in-down { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:none} }
  .exp-bullets li {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--text-muted);
    line-height: 1.8;
    list-style: none;
    padding-left: 16px;
    position: relative;
  }
  .exp-bullets li::before {
    content: '▸';
    position: absolute; left: 0;
    color: var(--accent);
    font-size: 10px;
    top: 2px;
  }

  /* ── SKILL GROUPS ── */
  .skill-groups { display: flex; flex-direction: column; gap: 40px; }
  .skill-group-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.15em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 16px;
    display: flex; align-items: center; gap: 12px;
  }
  .skill-group-label::after {
    content: '';
    flex: 1; height: 1px;
    background: var(--border);
  }
  .skill-group-chips {
    display: flex; flex-wrap: wrap; gap: 12px;
  }
  .skill-group-chips .skill-card {
    width: auto; min-width: 120px;
    padding: 16px 20px;
  }
  .skill-group-chips .skill-card-inner {
    display: flex; align-items: center; gap: 10px;
    text-align: left;
  }
  .skill-group-chips .skill-icon { font-size: 18px; margin-bottom: 0; }
  .skill-group-chips .skill-name { font-size: 11px; }

  /* ── EDUCATION DETAIL ── */
  .edu-detail { display: flex; flex-direction: column; gap: 4px; }
  .edu-inst {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 4px;
  }
  .edu-note {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--accent);
    letter-spacing: 0.06em;
  }


  @media (max-width: 900px) {
    .hero-card { flex-direction: column; padding: 40px 28px; }
    .hero-avatar { order: -1; }
    .about-grid { grid-template-columns: 1fr; }
    .navbar { padding: 16px 20px; }
    .navbar-scrolled { padding: 12px 20px; }
    .nav-links { display: none; }
    .section { padding: 80px 20px; }
    .hero { padding: 100px 20px 70px; }
  }
`;
