import React, { useEffect, useRef, useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const DATA = {
  name: "Akash Barman",
  title: "Frontend Developer",
  tagline: "2+ years building pixel-perfect React interfaces & full-stack solutions",
  email: "1998akashbarman@gmail.com",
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
    {
      name: "makeColors",
      desc: "Agency website with an animated hero, services pages, dark / light theme and a working contact API",
      long:
        "makeColors is the website for my digital agency: a multi-page React app with a Python FastAPI backend. Visitors move between the Home, Services, How it works, About and Contact pages using client-side routing. The hero is a parallax 'digital studio' scene built with only React and CSS — a mock browser window, a typing code editor, an animated AI chat and a colour palette that tilt with the mouse. The Services page renders 11 services from a single data file that the footer reuses for its links, and the Contact page has a validated form that posts to the FastAPI backend, which checks the data with Pydantic and saves each message to a JSON file.",
      highlights: [
        "Multi-page React 19 site with React Router: Home, Services, How it works, About and Contact",
        "Hero 'digital studio' scene in pure React + CSS: mouse-parallax layers, typing code editor, animated chat and orbiting tech chips (no animation libraries)",
        "Dark / light theme toggle that remembers your choice (localStorage) and cross-fades smoothly",
        "Site-wide motion layer: scroll-reveal animations, scroll progress bar, back-to-top button, cursor glow and card spotlight",
        "Services page driven by one data file (11 services) that also builds the footer links",
        "Contact form with loading / success / error states, posting to a FastAPI endpoint with email and length validation",
      ],
      skills: [
        "React 19",
        "React Router",
        "JavaScript (ES6+)",
        "HTML5 & CSS3",
        "CSS animations",
        "Responsive design",
        "Python",
        "FastAPI",
        "Pydantic validation",
        "REST API",
      ],
      image: "/makecolors-home.png",
    },
    {
      name: "FriendRide",
      desc: "Full-stack two-wheeler lift-sharing app that matches riders and passengers by route, with map search, Stripe test payments and trip tracking",
      long:
        "FriendRide is a full-stack lift-sharing platform for two-wheeler commuters. Riders publish their commute on an interactive map, and lift takers search with a pickup, destination, date and time window. The FastAPI server then finds the riders whose route fits: the pickup and drop must lie along the rider's route in the right direction, a pillion seat must be free, and the time window and optional same-gender preference must match. Each match gets a route-overlap percentage and a fixed fuel-split fare (₹5 per km, minimum ₹60), so there is no surge pricing. Riders review incoming requests and accept them, the lift taker pays through Stripe Checkout in test mode (card and UPI), and both sides get in-app notifications and a trips page. Accounts use JWT login, a profile with photo and an 18+ date of birth check, and a government ID upload that is kept in a private folder.",
      highlights: [
        "Route-matching engine in Python: radius check, place-name matching and along-the-route geometry (haversine), with direction-of-travel, seat and time-window checks",
        "When nobody fits, the API explains why in plain language (for example 'your pickup is 2.3 km from this rider's route') instead of an empty list",
        "Interactive route maps with Leaflet and OpenStreetMap: place search (Nominatim) and road routing (OSRM)",
        "Two roles: riders publish commutes and accept requests; lift takers search, send requests and pay, with same-gender, two-wheeler-only, zero-detour and flexible-pickup filters",
        "Stripe Checkout in test mode (card + UPI) confirmed on the server and by webhook, with an automatic refund when a paid trip is cancelled",
        "Secure accounts: JWT auth, bcrypt password hashing, photo and ID uploads checked by file signature, ID documents stored outside the public uploads folder",
        "Trips page (upcoming / past), notification bell and payment-received alerts for riders",
      ],
      skills: [
        "React 19",
        "React Router 7",
        "Material UI",
        "JavaScript (ES6+)",
        "Leaflet / OpenStreetMap",
        "Python",
        "FastAPI",
        "MongoDB (Motor)",
        "JWT authentication",
        "Stripe payments",
        "REST API",
      ],
      image: "/FriendRide-home.png",
    },
    {
      name: "Khana",
      desc: "Responsive single-page restaurant website with smooth-scroll navigation, animated sections, menu cards and a testimonial slider",
      long:
        "Khana is a front-end restaurant website built as one scrolling page with a fresh green theme. The sticky navigation smooth-scrolls to each section (Home, About, Menu, Event and Visit us) and turns into a slide-out drawer on phones. The page covers a hero ('Food is Art'), an About section, a 'Try Our Specialities' menu of dish cards with round photos and prices, an event-planning section, a table-reservation form, an auto-rotating testimonial slider and an amenities section, ending with a footer that has contact details and a newsletter field. Every section fades and slides in on scroll, and cards, buttons and images react to hover with Motion animations.",
      highlights: [
        "Single-page layout with smooth-scroll navigation (react-scroll) and a drawer menu on mobile",
        "Scroll-reveal, hover and floating animations across every section using the Motion library",
        "Menu section with a category row (Starters, Dishes, Desserts, Drinks) and dish cards showing round photos, prices, a favourite icon and an Order Now button",
        "Testimonial slider that rotates every 5 seconds, with previous / next buttons and animated transitions",
        "Table-reservation section with name, phone, date, time and guest-count fields, plus event, amenities and footer sections",
        "Responsive Material UI layout with breakpoints for mobile, tablet and desktop",
      ],
      skills: [
        "React 19",
        "Material UI 7",
        "Motion (animations)",
        "react-scroll",
        "JavaScript (ES6+)",
        "Responsive design",
      ],
      image: "/Khana-resto-middile.png",
    },
    {
      name: "Meeting Scheduler",
      desc: "Full-stack MERN app for teachers to schedule Google Meet meetings, send email reminders, track attendance and export reports",
      long:
        "Meeting Scheduler is a full-stack MERN application written in TypeScript for teachers and organisers who run interviews, classes and training sessions online. People sign in with Google (OAuth 2.0). A teacher creates a meeting by choosing a type, a time and participants; the server then creates a Google Calendar event with a Google Meet link, emails invitations and queues reminders 24 hours, 1 hour and 15 minutes before the start using Bull and Redis. Meetings can be rescheduled or cancelled, which updates the calendar and notifies everyone. Attendance is recorded either by hand or automatically when candidates join and leave (present, late if more than 5 minutes after the start, or left early). A reports page shows attendance and meeting-type charts and exports the data to Excel and PDF, and an availability page stores working hours, days, holidays and blocked slots. Teacher and candidate roles decide what each person can see, and key actions are saved in an audit log.",
      highlights: [
        "Google OAuth 2.0 sign-in with JWT sessions and teacher / candidate roles with role-protected pages and organizer-only actions",
        "Google Calendar API creates the event and Google Meet link; rescheduling and cancelling update the calendar and email the participants",
        "Reminder emails 24 h, 1 h and 15 min before each meeting, scheduled with Bull + Redis and sent with Nodemailer",
        "Attendance tracking: candidates' join / leave marks them present, late or left early; teachers can also mark one or many manually",
        "Reports & Analytics: attendance rate, no-show rate, average duration, attendance and meeting-type charts (Recharts), Excel (ExcelJS) and PDF (PDFKit) export",
        "Availability settings (working hours, days, holidays, blocked slots) and an audit log of key actions",
        "Swagger API documentation, plus Dockerfiles and a Docker Compose file for MongoDB, Redis, backend and frontend",
      ],
      skills: [
        "React 18",
        "TypeScript",
        "Redux Toolkit",
        "Tailwind CSS",
        "Node.js & Express",
        "MongoDB (Mongoose)",
        "Google OAuth 2.0 & JWT",
        "Google Calendar API",
        "Bull + Redis",
        "Nodemailer",
        "Recharts",
        "Docker",
        "REST API & Swagger",
      ],
      images: [
        { src: "/saas1.png", caption: "Dashboard — meeting stats and attendance rate" },
        { src: "/saas2.png", caption: "Meetings — search, filters and quick actions" },
        { src: "/saas3.png", caption: "Reports & Analytics — charts with Excel / PDF export" },
        { src: "/saas4.png", caption: "Availability — working hours, holidays and blocked slots" },
      ],
    },
  ],
  skillGroups: [
    { label: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
    { label: "Frontend", items: ["React.js", "Next.js", "Redux Toolkit", "Material UI", "Tailwind CSS"] },
    { label: "Backend & DB", items: ["Node.js", "Express.js", "MongoDB", "Firebase", "Supabase"] },
    { label: "Tools & Platforms", items: ["WebSockets (Socket.io)", "RESTful APIs", "Git / GitLab", "Webpack", "Vite"] },
  ],
  // flat list for hero note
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

const STATS = [
  { value: "2+", label: "Years Experience" },
  { value: "4", label: "Products Shipped" },
  { value: "10+", label: "Skills Mastered" },
  { value: "3", label: "Companies" },
];

const SKILL_ICONS = {
  "JavaScript (ES6+)": "𝗝𝗦", "TypeScript": "𝗧𝗦", "HTML5": "🌐", "CSS3": "🎨",
  "React.js": "⚛️", "Next.js": "▲", "Redux Toolkit": "🔄", "Material UI": "◾", "Tailwind CSS": "💨",
  "Node.js": "🟢", "Express.js": "🚂", "MongoDB": "🍃", "Firebase": "🔥", "Supabase": "⚡",
  "WebSockets (Socket.io)": "🔌", "RESTful APIs": "🔗", "Git / GitLab": "🔀", "Webpack": "📦", "Vite": "⚡",
};

// words that get the yellow "highlighter pen" treatment, like important lines in study notes
const HIGHLIGHTS = ["React.js", "JavaScript", "TypeScript", "pixel-perfect", "full-stack", "web performance"];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Highlighted({ text, words }) {
  const re = new RegExp(`(${words.map(esc).join("|")})`, "gi");
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? <mark className="hl" key={i}>{part}</mark> : <React.Fragment key={i}>{part}</React.Fragment>
  );
}

// ─── NOTE BUILDING BLOCKS ────────────────────────────────────────────────────

// Title that "writes itself" once, then gets a red-pen squiggle underneath
function Write({ text, as: Tag = "h2", className = "" }) {
  return (
    <Tag className={`note-title ${className}`}>
      <span className="write" style={{ "--n": text.length }}>{text}</span>
      <span className="squig" />
    </Tag>
  );
}

// One sticky note: pinned at the top, swings down once when it scrolls into view
function Note({ color = "yellow", rot = 0, width = 460, tape = false, badge, onClick, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setShown(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className={`note note-${color} ${shown ? "in" : ""} ${onClick ? "note-click" : ""}`}
      {...(onClick
        ? {
            onClick,
            role: "button",
            tabIndex: 0,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            },
          }
        : {})}
      ref={ref}
      style={{ "--rot": `${rot}deg`, "--w": `${width}px` }}
    >
      <span className="pin" />
      {tape && <span className="tape" />}
      <div className="paper">
        {badge && <div className="badge">{badge}</div>}
        {children}
      </div>
    </div>
  );
}

function Row({ align = "left", id, hero = false, children }) {
  return (
    <div className={`stack-item note-row align-${align} ${hero ? "row-hero" : ""}`} id={id}>
      {children}
    </div>
  );
}

function Pair({ id, children }) {
  return <div className="stack-item note-pair" id={id}>{children}</div>;
}

// The pinboard: measures every pin and draws one red thread through all of them while you scroll
function Board({ children }) {
  const boardRef = useRef(null);
  const threadRef = useRef(null);
  const tipRef = useRef(null);
  const [geo, setGeo] = useState({ d: "", w: 0, h: 0 });

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const measure = () => {
      const br = board.getBoundingClientRect();
      const pts = Array.from(board.querySelectorAll(".pin")).map((p) => {
        const r = p.getBoundingClientRect();
        return { x: r.left + r.width / 2 - br.left, y: r.top + r.height / 2 - br.top };
      });
      let d = "";
      pts.forEach((p, i) => {
        if (i === 0) {
          d = `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
          return;
        }
        const q = pts[i - 1];
        const dy = p.y - q.y;
        d += ` C ${q.x.toFixed(1)} ${(q.y + dy * 0.5).toFixed(1)}, ${p.x.toFixed(1)} ${(p.y - dy * 0.5).toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      });
      setGeo((g) => (g.d === d && g.w === br.width && g.h === br.height ? g : { d, w: br.width, h: br.height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  useEffect(() => {
    const board = boardRef.current;
    const path = threadRef.current;
    const tip = tipRef.current;
    if (!board || !path || !tip || !geo.d) return;
    const L = path.getTotalLength();
    path.style.strokeDasharray = `${L}`;

    const update = () => {
      const top = board.getBoundingClientRect().top;
      const targetY = window.innerHeight * 0.7 - top;
      let lo = 0;
      let hi = L;
      for (let i = 0; i < 22; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).y < targetY) lo = mid;
        else hi = mid;
      }
      const len = targetY <= 0 ? 0 : lo;
      path.style.strokeDashoffset = `${L - len}`;
      const pt = path.getPointAtLength(len);
      tip.setAttribute("cx", pt.x);
      tip.setAttribute("cy", pt.y);
      tip.style.opacity = len > 1 ? 1 : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [geo]);

  return (
    <div className="board" ref={boardRef}>
      <svg
        className="thread-svg"
        width={geo.w}
        height={geo.h}
        viewBox={`0 0 ${geo.w || 1} ${geo.h || 1}`}
        aria-hidden="true"
      >
        <path className="thread-ghost" d={geo.d} />
        <path className="thread" d={geo.d} ref={threadRef} />
        <circle className="thread-tip" r="6" cx="0" cy="0" ref={tipRef} />
      </svg>
      {children}
    </div>
  );
}

// ─── PAGE PARTS ──────────────────────────────────────────────────────────────

function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = ["About", "Experience", "Skills", "Projects", "Education", "Contact"];
  const isDark = theme === "dark";
  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a className="nav-logo" href="#hero">AB</a>
      <div className="nav-links">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
        ))}
      </div>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        title={isDark ? "Switch to Light" : "Switch to Dark"}
      >
        {isDark ? "🌙" : "☀️"}
      </button>
    </nav>
  );
}

function ContactNote() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(DATA.email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  };
  return (
    <Note color="yellow" rot={-1.2} width={620} tape badge="say hi!">
      <Write text="Let's talk" />
      <p className="hand-text line" style={{ "--j": 1 }}>Have an idea or a role in mind? Write to me here:</p>
      <a className="mail-link line" style={{ "--j": 2 }} href={`mailto:${DATA.email}`}>
        <mark className="hl">{DATA.email}</mark>
      </a>
      <div className="meta line" style={{ "--j": 3 }}>📍 {DATA.location}</div>
      <div className="cta line" style={{ "--j": 4 }}>
        <a className="btn btn-primary" href={`mailto:${DATA.email}`}>Say hello →</a>
        <button className="btn btn-ghost" onClick={copy}>{copied ? "Copied ✓" : "Copy email"}</button>
      </div>
    </Note>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
// Screenshot slider used inside the project popup
function Carousel({ images, name }) {
  const [i, setI] = useState(0);
  const n = images.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  const base = process.env.PUBLIC_URL || "";
  return (
    <div className="carousel">
      <div className="car-frame">
        <div className="car-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {images.map((im, k) => (
            <img
              key={im.src}
              className="car-img"
              src={`${base}${im.src}`}
              alt={`${name} — ${im.caption || `screenshot ${k + 1}`}`}
            />
          ))}
        </div>
        {n > 1 && (
          <>
            <button className="car-btn car-prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous screenshot">‹</button>
            <button className="car-btn car-next" onClick={() => setI((i + 1) % n)} aria-label="Next screenshot">›</button>
          </>
        )}
      </div>
      <div className="car-caption">{images[i].caption}</div>
      {n > 1 && (
        <div className="car-dots">
          {images.map((im, k) => (
            <button
              key={im.src}
              className={`car-dot ${k === i ? "on" : ""}`}
              onClick={() => setI(k)}
              aria-label={`Show screenshot ${k + 1} of ${n}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Popup with the full project description + screenshot
function ProjectModal({ project, index, color, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  if (!project) return null;
  const src = project.image ? `${process.env.PUBLIC_URL || ""}${project.image}` : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`modal-card note-${color}`}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close project details">✕</button>
        <div className="proj-num">#0{index + 1}</div>
        <h3 className="note-title modal-title">{project.name}</h3>
        <span className="squig" />

        {project.images ? (
          <Carousel images={project.images} name={project.name} />
        ) : (
          src && <img className="modal-img" src={src} alt={`${project.name} screenshot`} />
        )}

        <p className="modal-desc">{project.long || project.desc}</p>

        {project.highlights && (
          <ul className="bullets modal-list">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}

        {project.skills ? (
          <div className="modal-skills">
            <div className="skills-label">Skills used</div>
            <div className="chips">
              {project.skills.map((s) => <span className="scribble" key={s}>{s}</span>)}
            </div>
          </div>
        ) : (
          project.tags && (
            <div className="chips">
              {project.tags.map((t) => <span className="scribble" key={t}>{t}</span>)}
            </div>
          )
        )}

        {project.link && (
          <div className="cta">
            <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">Visit site →</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [selected, setSelected] = useState(null); // index of the project shown in the popup
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const isLight = theme === "light";

  const themeVars = isLight
    ? `
    --bg: #f4efe3;
    --dot: #d6cdb8;
    --text: #2a2733;
    --text-muted: #6b6659;
    --nav-bg: rgba(244,239,227,0.86);
    --border: rgba(0,0,0,0.12);
    --ghost: rgba(0,0,0,0.22);
  `
    : `
    --bg: #181b20;
    --dot: #2d3239;
    --text: #ece7da;
    --text-muted: #a8a395;
    --nav-bg: rgba(24,27,32,0.86);
    --border: rgba(255,255,255,0.12);
    --ghost: rgba(255,255,255,0.22);
  `;

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const expColors = ["green", "blue", "orange"];
  const expRot = [1.3, -1.2, 1];
  const projColors = ["pink", "blue", "green", "orange", "lilac", "yellow", "blue", "pink", "green", "orange"];
  const projRot = [-1.6, 1.4, 1.2, -1.3, -0.8, 1.1, -1.0, 0.9, 1.2, -1.1];

  return (
    <>
      <style>{CSS}</style>
      <style>{`:root { ${themeVars} }`}</style>
      <div className="portfolio-root">
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <Board>
          {/* 1 — HERO */}
          <Row align="center" hero id="hero">
            <Note color="yellow" rot={-1.5} width={640} tape>
              <div className="stamp">AB</div>
              <div className="hand-label line" style={{ "--j": 0 }}>Hello, I'm</div>
              <Write as="h1" text={DATA.name} className="hero-title" />
              <div className="role-badge line" style={{ "--j": 1 }}>★ Frontend Engineer</div>
              <p className="hand-text line" style={{ "--j": 2 }}>{DATA.tagline}</p>
              <div className="pills line" style={{ "--j": 3 }}>
                {DATA.skills.slice(0, 5).map((s) => (
                  <span key={s} className="scribble">{s}</span>
                ))}
              </div>
              <div className="cta line" style={{ "--j": 4 }}>
                <button className="btn btn-primary" onClick={() => go("contact")}>Get in Touch</button>
                <button className="btn btn-ghost" onClick={() => go("projects")}>View Work</button>
              </div>
            </Note>
            <div className="scroll-hint" aria-hidden="true">
              <span>scroll down</span>
              <svg width="40" height="60" viewBox="0 0 40 60">
                <path d="M20 2 C 6 20, 34 30, 20 52 M10 42 L20 54 L31 41" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Row>

          {/* 2 — ABOUT */}
          <Row align="right" id="about">
            <Note color="pink" rot={1.2} width={580} badge="important!">
              <Write text="About me" />
              <p className="hand-text line" style={{ "--j": 1 }}>
                <Highlighted text={DATA.about} words={HIGHLIGHTS} />
              </p>
              <div className="meta line" style={{ "--j": 2 }}>📧 {DATA.email}</div>
              <div className="meta line" style={{ "--j": 3 }}>📍 {DATA.location}</div>
            </Note>
          </Row>

          {/* 3 — QUICK FACTS */}
          <Row align="left">
            <Note color="blue" rot={-1.4} width={400}>
              <Write text="Quick facts" />
              {STATS.map((s, i) => (
                <div className="fact line" style={{ "--j": i + 1 }} key={s.label}>
                  <span className="fact-num">{s.value}</span>
                  <span>{s.label}</span>
                </div>
              ))}
            </Note>
          </Row>

          {/* 4 — EXPERIENCE (one note per job) */}
          {DATA.experience.map((exp, i) => (
            <Row key={exp.company} align={i % 2 === 0 ? "right" : "left"} id={i === 0 ? "experience" : undefined}>
              <Note color={expColors[i]} rot={expRot[i]} width={580} tape={i === 1}>
                <div className="period">{exp.period}</div>
                <Write text={exp.company} />
                <div className="role line" style={{ "--j": 1 }}>{exp.role} · {exp.location}</div>
                <ul className="bullets">
                  {exp.bullets.map((b, j) => (
                    <li className="line" style={{ "--j": j + 2 }} key={j}>{b}</li>
                  ))}
                </ul>
              </Note>
            </Row>
          ))}

          {/* 5 — SKILLS (two notes per row) */}
          {[0, 2].map((start) => (
            <Pair key={start} id={start === 0 ? "skills" : undefined}>
              {DATA.skillGroups.slice(start, start + 2).map((group, k) => (
                <Note
                  key={group.label}
                  color={["yellow", "lilac", "pink", "green"][start + k]}
                  rot={[-1.5, 1.3, 1.2, -1.1][start + k]}
                  width={440}
                  badge={start + k === 0 ? "must know" : undefined}
                >
                  <Write text={group.label} />
                  <div className="chips">
                    {group.items.map((skill, n) => (
                      <span className="scribble line" style={{ "--j": n + 1 }} key={skill}>
                        <span className="chip-icon">{SKILL_ICONS[skill] || "⚡"}</span> {skill}
                      </span>
                    ))}
                  </div>
                </Note>
              ))}
            </Pair>
          ))}

          {/* 6 — PROJECTS (small notes, two per row) */}
          {Array.from({ length: Math.ceil(DATA.projects.length / 2) }, (_, n) => n * 2).map((start) => {
            const items = DATA.projects.slice(start, start + 2);
            const notes = items.map((proj, k) => {
              const i = start + k;
              return (
                <Note key={proj.name} color={projColors[i]} rot={projRot[i]} width={340} onClick={() => setSelected(i)}>
                  <div className="proj-num">#0{i + 1}</div>
                  <Write text={proj.name} />
                  <p className="hand-text line" style={{ "--j": 1 }}>{proj.desc}</p>
                  {(proj.images || proj.image) && (
                    <img
                      className="proj-thumb line"
                      style={{ "--j": 2 }}
                      src={`${process.env.PUBLIC_URL || ""}${proj.images ? proj.images[0].src : proj.image}`}
                      alt={`${proj.name} preview`}
                    />
                  )}
                  <div className="proj-more line" style={{ "--j": 3 }}>see details <span>→</span></div>
                </Note>
              );
            });
            return items.length === 2 ? (
              <Pair key={start} id={start === 0 ? "projects" : undefined}>{notes}</Pair>
            ) : (
              <Row key={start} align="center">{notes}</Row>
            );
          })}

          {/* 7 — EDUCATION */}
          <Row align="left" id="education">
            <Note color="lilac" rot={1.1} width={520}>
              <Write text="Education" />
              {DATA.education.map((e) => (
                <div key={e.degree}>
                  <div className="period line" style={{ "--j": 1 }}>{e.year}</div>
                  <div className="degree line" style={{ "--j": 2 }}>{e.degree}</div>
                  {e.institution && <div className="meta line" style={{ "--j": 3 }}>{e.institution}</div>}
                  {e.note && <span className="scribble line" style={{ "--j": 4 }}>{e.note}</span>}
                </div>
              ))}
            </Note>
          </Row>

          {/* 8 — CONTACT */}
          <Row align="center" id="contact">
            <ContactNote />
          </Row>
        </Board>

        <ProjectModal
          project={selected !== null ? DATA.projects[selected] : null}
          index={selected}
          color={selected !== null ? projColors[selected] : "yellow"}
          onClose={() => setSelected(null)}
        />

        <p className="footer-note">Designed &amp; built by Akash Barman · {new Date().getFullYear()}</p>
      </div>
    </>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Permanent+Marker&display=swap');

  :root {
    --bg: #181b20;
    --dot: #2d3239;
    --text: #ece7da;
    --text-muted: #a8a395;
    --nav-bg: rgba(24,27,32,0.86);
    --border: rgba(255,255,255,0.12);
    --ghost: rgba(255,255,255,0.22);
    --ink: #2a2733;
    --red: #d9372b;
    --blue-pen: #2457c5;
    --font-hand: 'Caveat', cursive;
    --font-marker: 'Permanent Marker', cursive;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-hand);
    overflow-x: hidden;
    transition: background-color 0.4s, color 0.4s;
  }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }

  .portfolio-root {
    min-height: 100vh;
    background-image: radial-gradient(var(--dot) 1.3px, transparent 1.4px);
    background-size: 30px 30px;
  }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 40px;
    transition: background-color 0.3s, padding 0.3s, border-color 0.3s;
    border-bottom: 1px solid transparent;
  }
  .navbar-scrolled {
    background: var(--nav-bg);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px dashed var(--border);
    padding: 10px 40px;
  }
  .nav-logo {
    font-family: var(--font-marker); font-size: 18px; color: var(--red);
    width: 44px; height: 44px; border: 2.5px solid var(--red);
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    transform: rotate(-8deg); transition: transform 0.4s var(--ease);
  }
  .nav-logo:hover { transform: rotate(8deg) scale(1.08); }
  .nav-links { display: flex; gap: 26px; }
  .nav-link {
    font-size: 24px; font-weight: 600; color: var(--text-muted);
    transition: color 0.2s;
  }
  .nav-link:hover {
    color: var(--text);
    text-decoration: underline wavy var(--red);
    text-underline-offset: 6px;
  }
  .theme-toggle {
    width: 42px; height: 42px; border-radius: 50%;
    border: 2px dashed var(--border); font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.4s var(--ease), border-color 0.2s;
  }
  .theme-toggle:hover { transform: rotate(25deg) scale(1.08); border-color: var(--red); }

  /* ── BOARD + THREAD ── */
  .board {
    position: relative;
    max-width: 1180px; margin: 0 auto;
    padding: 0 28px 60px;
  }
  .board > .stack-item + .stack-item { margin-top: 110px; }
  .thread-svg { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none; overflow: visible; }
  .thread-ghost { fill: none; stroke: var(--ghost); stroke-width: 2; stroke-dasharray: 3 10; stroke-linecap: round; }
  .thread {
    fill: none; stroke: var(--red); stroke-width: 3.2; stroke-linecap: round;
    filter: drop-shadow(0 2px 2px rgba(0,0,0,0.35));
  }
  .thread-tip { fill: var(--red); opacity: 0; filter: drop-shadow(0 0 8px var(--red)); }

  /* ── ROWS ── */
  .note-row { display: flex; position: relative; scroll-margin-top: 90px; }
  .align-left { justify-content: flex-start; }
  .align-right { justify-content: flex-end; }
  .align-center { justify-content: center; }
  .row-hero { min-height: 100vh; align-items: center; padding-top: 90px; padding-bottom: 60px; }
  .note-pair {
    display: flex; justify-content: space-between; align-items: flex-start; gap: 48px;
    scroll-margin-top: 90px;
  }
  .note-pair .note:nth-child(2) { margin-top: 90px; }

  .scroll-hint {
    position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 2px;
    font-size: 24px; color: var(--text-muted);
    animation: bob 1.8s ease-in-out infinite;
  }
  @keyframes bob { 0%, 100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, 8px); } }

  /* ── STICKY NOTE ── */
  .note {
    position: relative; z-index: 2;
    width: min(var(--w, 460px), 100%);
    transform: rotate(var(--rot, 0deg));
    --hl: #ffe34d;
  }
  .note-yellow { --paper: #fff3a0; --hl: #8fdcff; }
  .note-pink   { --paper: #ffc8da; }
  .note-blue   { --paper: #bfe2ff; }
  .note-green  { --paper: #c8f0bd; }
  .note-orange { --paper: #ffd7a6; --hl: #fff176; }
  .note-lilac  { --paper: #e2d1ff; }

  .paper {
    position: relative;
    padding: 40px 32px 34px;
    background:
      linear-gradient(180deg, rgba(255,255,255,0.38), rgba(255,255,255,0) 22%),
      var(--paper);
    color: var(--ink);
    font-size: 24px; line-height: 1.35;
    border-radius: 2px 2px 8px 2px;
    box-shadow: 0 2px 2px rgba(0,0,0,0.12), 0 18px 28px -6px rgba(0,0,0,0.38);
    transform-origin: 50% 0;
    opacity: 0;
    transition: transform 0.35s var(--ease), box-shadow 0.35s;
  }
  .paper::after {
    content: ''; position: absolute; right: 0; bottom: 0; width: 40px; height: 40px;
    background: linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.14) 50%);
    border-radius: 0 0 8px 0;
  }
  .paper:hover {
    transform: translateY(-5px) rotate(0.8deg);
    box-shadow: 0 3px 3px rgba(0,0,0,0.12), 0 28px 36px -8px rgba(0,0,0,0.45);
  }
  .note.in .paper { opacity: 1; animation: swing 1.3s var(--ease) backwards; }
  @keyframes swing {
    0%   { transform: rotate(-10deg) translateY(-34px); opacity: 0; }
    35%  { opacity: 1; }
    55%  { transform: rotate(5deg); }
    75%  { transform: rotate(-2.5deg); }
    100% { transform: rotate(0deg); }
  }

  .pin {
    position: absolute; top: -10px; left: 50%; z-index: 3;
    width: 22px; height: 22px; margin-left: -11px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #ff9a90, #d32f2f 55%, #8e1b1b);
    box-shadow: 0 5px 7px rgba(0,0,0,0.45);
  }
  .note.in .pin { animation: pin-in 0.45s ease backwards; }
  @keyframes pin-in { from { transform: scale(1.9); opacity: 0; } }

  .tape {
    position: absolute; top: -10px; left: -26px; z-index: 3;
    width: 96px; height: 28px; transform: rotate(-34deg);
    background: rgba(255,255,255,0.55);
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }

  .badge {
    position: absolute; top: 14px; right: 18px;
    font-family: var(--font-marker); font-size: 15px; letter-spacing: 0.04em;
    color: var(--red); border: 2px solid var(--red); border-radius: 6px;
    padding: 1px 9px; transform: rotate(6deg); opacity: 0.9;
  }
  .note.in .badge { animation: stamp 0.5s var(--ease) 1.5s backwards; }
  @keyframes stamp { from { transform: rotate(6deg) scale(2.4); opacity: 0; } }

  /* ── TEXT ON NOTES ── */
  .note-title {
    position: relative; width: fit-content; max-width: 100%;
    font-family: var(--font-marker); font-weight: 400;
    font-size: 34px; line-height: 1.15; color: var(--ink);
    margin-bottom: 14px;
  }
  .hero-title { font-size: clamp(2.8rem, 8vw, 5rem); line-height: 1.02; }
  .write { display: inline-block; }
  .note.in .write { animation: write 1.1s steps(var(--n)) 0.6s backwards; }
  @keyframes write {
    from { clip-path: inset(-8px 100% -8px -8px); }
    to   { clip-path: inset(-8px -8px -8px -8px); }
  }
  .squig {
    display: block; width: 100%; height: 8px; margin-top: 4px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='8'%3E%3Cpath d='M0 4 Q6 0 12 4 T24 4' fill='none' stroke='%23d9372b' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") repeat-x left center;
    background-size: 24px 8px;
  }
  .note.in .squig { animation: grow 0.8s ease 1.5s backwards; }
  @keyframes grow { from { width: 0; } }

  .line { display: block; }
  .note.in .line { animation: ink 0.7s var(--ease) backwards; animation-delay: calc(var(--j, 0) * 130ms + 900ms); }
  @keyframes ink { from { opacity: 0; transform: translateX(-10px); } }

  .hand-label { font-size: 28px; color: var(--blue-pen); transform: rotate(-2deg); margin-bottom: -4px; }
  .role-badge {
    font-family: var(--font-marker); font-size: 15px; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--red); margin: 8px 0 12px;
  }
  .hand-text { margin-bottom: 14px; }
  .meta { font-size: 22px; color: #4a4658; margin-top: 4px; }
  .period { font-family: var(--font-marker); font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--red); margin-bottom: 6px; }
  .role { color: var(--blue-pen); font-size: 25px; margin-bottom: 12px; font-weight: 600; }
  .degree { font-size: 27px; font-weight: 600; margin-bottom: 6px; }

  .stamp {
    position: absolute; top: 26px; right: 28px; width: 76px; height: 76px;
    border: 3px solid var(--red); color: var(--red); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-marker); font-size: 26px;
    transform: rotate(14deg); opacity: 0.85;
  }
  .note.in .stamp { animation: stamp-big 0.55s var(--ease) 1.7s backwards; }
  @keyframes stamp-big { from { transform: rotate(14deg) scale(2.4); opacity: 0; } }

  /* highlighter pen */
  .hl {
    color: inherit; background-color: transparent;
    background-image: linear-gradient(transparent 52%, var(--hl) 52%, var(--hl) 92%, transparent 92%);
    background-repeat: no-repeat; background-size: 0% 100%;
    padding: 0 3px;
    transition: background-size 0.9s ease 1.3s;
  }
  .note.in .hl { background-size: 100% 100%; }

  /* hand-drawn circles around words */
  .scribble {
    display: inline-block; padding: 1px 14px;
    border: 2px solid var(--blue-pen); color: var(--blue-pen);
    border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px;
    font-size: 22px; font-weight: 600;
    transition: transform 0.25s var(--ease), background-color 0.25s;
  }
  .scribble:hover { transform: rotate(-3deg) scale(1.08); background: rgba(36,87,197,0.1); }
  .pills, .chips { display: flex; flex-wrap: wrap; gap: 10px 12px; margin-bottom: 22px; }
  .chips { margin-bottom: 4px; }
  .chip-icon { font-size: 17px; }

  .bullets { list-style: none; display: flex; flex-direction: column; gap: 6px; }
  .bullets li { position: relative; padding-left: 28px; }
  .bullets li::before { content: '→'; position: absolute; left: 0; color: var(--red); font-weight: 700; }

  .fact { display: flex; align-items: baseline; gap: 14px; }
  .fact-num { font-family: var(--font-marker); font-size: 34px; color: var(--red); min-width: 74px; }

  .proj-num { font-family: var(--font-marker); font-size: 20px; color: var(--red); margin-bottom: 2px; }
  .doodle-arrow { font-size: 34px; color: var(--red); font-weight: 700; width: fit-content; transition: transform 0.3s var(--ease); }
  .paper:hover .doodle-arrow { transform: translateX(10px); }

  .mail-link { font-size: clamp(1.4rem, 3.6vw, 2.2rem); font-weight: 700; word-break: break-all; margin: 4px 0 8px; width: fit-content; }
  .mail-link:hover { color: var(--blue-pen); }

  /* clickable project notes */
  .note-click { cursor: pointer; }
  .note-click:focus-visible { outline: 3px dashed var(--red); outline-offset: 6px; }
  .proj-thumb {
    width: 100%; height: 150px; object-fit: cover; object-position: top;
    border: 2px solid var(--ink); border-radius: 4px; margin: 4px 0 12px;
    box-shadow: 3px 3px 0 rgba(0,0,0,0.18);
  }
  .proj-more {
    font-family: var(--font-marker); font-size: 15px; letter-spacing: 0.04em;
    color: var(--red); width: fit-content;
  }
  .proj-more span { display: inline-block; font-size: 22px; transition: transform 0.3s var(--ease); }
  .paper:hover .proj-more span { transform: translateX(10px); }

  /* project popup */
  .modal-backdrop {
    position: fixed; inset: 0; z-index: 200;
    display: flex; align-items: center; justify-content: center;
    padding: 24px; background: rgba(8,10,14,0.72);
    backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
    animation: fade-in 0.25s ease;
  }
  @keyframes fade-in { from { opacity: 0; } }
  .modal-card {
    position: relative; width: min(760px, 100%); max-height: 90vh; overflow-y: auto;
    padding: 40px 36px 34px; background: var(--paper); color: var(--ink);
    font-size: 24px; line-height: 1.35; border-radius: 4px;
    box-shadow: 0 30px 60px -10px rgba(0,0,0,0.6);
    animation: pop-in 0.45s var(--ease);
  }
  @keyframes pop-in { from { opacity: 0; transform: translateY(24px) rotate(-1.5deg) scale(0.96); } }
  .modal-close {
    position: absolute; top: 14px; right: 16px; width: 40px; height: 40px;
    border: 2.5px solid var(--red); border-radius: 50%; color: var(--red);
    font-family: var(--font-marker); font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.3s var(--ease);
  }
  .modal-close:hover { transform: rotate(90deg) scale(1.08); }
  .modal-title { font-size: 40px; margin-bottom: 14px; }
  .modal-img {
    display: block; width: 100%; height: auto; margin: 18px 0 20px;
    border: 3px solid var(--ink); border-radius: 4px;
    box-shadow: 5px 5px 0 rgba(0,0,0,0.2);
  }
  .modal-desc { margin-bottom: 16px; }
  .modal-list { margin-bottom: 20px; font-size: 22px; }

  .modal-skills { margin-top: 6px; }
  .skills-label {
    font-family: var(--font-marker); font-size: 15px; letter-spacing: 0.06em;
    text-transform: uppercase; color: var(--red); margin-bottom: 10px;
  }

  /* screenshot carousel */
  .carousel { margin: 18px 0 20px; }
  .car-frame {
    position: relative; overflow: hidden; aspect-ratio: 2.2 / 1;
    border: 3px solid var(--ink); border-radius: 4px; background: #fff;
    box-shadow: 5px 5px 0 rgba(0,0,0,0.2);
  }
  .car-track { display: flex; height: 100%; transition: transform 0.5s var(--ease); }
  .car-img { flex: 0 0 100%; width: 100%; height: 100%; object-fit: cover; object-position: top left; }
  .car-btn {
    position: absolute; top: 50%; width: 42px; height: 42px; margin-top: -21px;
    border: 2.5px solid var(--ink); border-radius: 50%;
    background: var(--paper); color: var(--ink);
    font-family: var(--font-marker); font-size: 26px; line-height: 1;
    display: flex; align-items: center; justify-content: center; padding-bottom: 4px;
    box-shadow: 3px 3px 0 rgba(0,0,0,0.25);
    transition: transform 0.2s var(--ease), background-color 0.2s;
  }
  .car-btn:hover { background: #fff; transform: scale(1.1); }
  .car-prev { left: 12px; }
  .car-next { right: 12px; }
  .car-caption { margin-top: 12px; text-align: center; font-size: 22px; color: #4a4658; }
  .car-dots { display: flex; justify-content: center; gap: 10px; margin-top: 8px; }
  .car-dot {
    width: 14px; height: 14px; border-radius: 50%;
    border: 2px solid var(--red); background: transparent;
    transition: transform 0.2s var(--ease), background-color 0.2s;
  }
  .car-dot.on { background: var(--red); transform: scale(1.25); }

  /* buttons */
  .cta { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 18px; }
  .btn {
    display: inline-block; cursor: pointer;
    font-family: var(--font-marker); font-size: 16px; letter-spacing: 0.03em;
    padding: 10px 22px; border: 2.5px solid var(--ink);
    border-radius: 255px 14px 225px 14px / 14px 225px 14px 255px;
    transition: transform 0.2s var(--ease), box-shadow 0.2s;
  }
  .btn-primary { background: var(--ink); color: #fff3a0; box-shadow: 4px 4px 0 var(--red); }
  .btn-primary:hover { transform: translate(-2px, -2px) rotate(-1.5deg); box-shadow: 7px 7px 0 var(--red); }
  .btn-ghost { background: transparent; color: var(--ink); box-shadow: 4px 4px 0 rgba(0,0,0,0.18); }
  .btn-ghost:hover { transform: translate(-2px, -2px) rotate(1.5deg); box-shadow: 7px 7px 0 rgba(0,0,0,0.25); }

  .footer-note {
    text-align: center; color: var(--text-muted);
    font-size: 24px; padding: 50px 20px 50px;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 800px) {
    .navbar, .navbar-scrolled { padding: 10px 18px; }
    .nav-links { display: none; }
    .board { padding: 0 16px 40px; }
    .board > .stack-item + .stack-item { margin-top: 84px; }
    .note-pair { flex-direction: column; align-items: stretch; gap: 84px; }
    .note-pair .note:nth-child(2) { margin-top: 0; }
    .note-pair .note { width: 100%; }
    .paper { padding: 36px 22px 30px; font-size: 22px; }
    .note-title { font-size: 30px; }
    .stamp { width: 60px; height: 60px; font-size: 20px; top: 20px; right: 18px; }
    .row-hero { padding-top: 80px; }
    .modal-backdrop { padding: 12px; }
    .modal-card { padding: 34px 20px 26px; font-size: 22px; }
    .modal-title { font-size: 32px; padding-right: 40px; }
    .car-btn { width: 34px; height: 34px; margin-top: -17px; font-size: 22px; }
    .car-caption { font-size: 19px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
