import { useState, useEffect, useRef } from "react";
import "./App.css";

const NAV_LINKS = ["Home", "About", "Projects", "Contact"];

const SKILLS = [
  { name: "React", level: 92, icon: "⚛" },
  { name: "JavaScript", level: 88, icon: "JS" },
  { name: "TypeScript", level: 80, icon: "TS" },
  { name: "Node.js", level: 75, icon: "⬡" },
  { name: "CSS / SCSS", level: 90, icon: "✦" },
  { name: "Figma", level: 78, icon: "◈" },
];

const PROJECTS = [
  {
    title: "HealthSync",
    tag: "Full Stack",
    year: "2025",
    description:
      "HealthSync simplifies healthcare access by allowing patients to find the right doctors, schedule appointments, consult online, and securely download e-prescriptions.",
    tech: [ "HTML", "CSS", "PHP", "MySql", "Java Script"],
    color: "teal",
  },
  {
    title: "CarPool",
    tag: "Full Stack",
    year: "2026",
    description:
      "Carpool is a smart ride-sharing app for discovering routes, checking seats and prices, and booking rides seamlessly.",
    tech: ["HTML", "CSS", "PHP", "MySql", "Java Script"],
    color: "amber",
  },

];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-logo">
        <span className="logo-dot" />
        <span>subratas<span className="logo-accent">space</span></span>
      </div>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((n) => (
          <li
            key={n}
            className={active === n.toLowerCase() ? "active" : ""}
            onClick={() => scrollTo(n)}
          >
            {n}
          </li>
        ))}
      </ul>
      {/* <button className="hire-btn" onClick={() => scrollTo("Contact")}>
        Hire Me
      </button> */}
      <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}

function Hero() {
  const [ref, inView] = useInView(0.1);
  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero-bg-shapes">
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
        <div className="grid-overlay" />
      </div>
      <div className={`hero-content ${inView ? "visible" : ""}`}>
        <div className="hero-badge">
          <span className="pulse-dot" />
          Available for freelance
        </div>
        <h1>
          Hi, I am Subrata<br />
          <span className="gradient-text">Web Devoloper</span><br />
          
        </h1>
        <p className="hero-sub">
         I’m a web development and UX design learner, passionate about transforming complex ideas into intuitive and elegant digital experiences.
        </p>
        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View My Work
          </button>
          <button
            className="btn-ghost"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Let's Talk →
          </button>
        </div>
      </div>


      <div className={`hero-photo ${inView ? "visible" : ""}`}>
        <div className="photo-bg"></div>
        <div className="photo-frame">
        <img src="/src/assets/photo1.jpeg" alt="Profile"className="profile-photo"/>
     </div>
</div>


    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section id="about" className="about" ref={ref}>
      <div className={`about-grid ${inView ? "visible" : ""}`}>
        <div className="about-visual">
          <div className="about-img-wrap">
            <div className="about-img-placeholder">
              <div className="code-snippet">
                <span className="cs-line"><span className="kw">const</span> <span className="fn">developer</span> = {"{"}</span>
                <span className="cs-line cs-indent"><span className="prop">name</span>: <span className="str">"Subrata De"</span>,</span>
                <span className="cs-line cs-indent"><span className="prop">role</span>: <span className="str">"Full Stack Dev"</span>,</span>
                <span className="cs-line cs-indent"><span className="prop">passion</span>: <span className="str">"Great UX"</span>,</span>
                <span className="cs-line cs-indent"><span className="prop">coffee</span>: <span className="num">Infinity</span></span>
                <span className="cs-line">{"}"}</span>
              </div>
            </div>
            <div className="about-badge-float ab1">React Expert</div>
            <div className="about-badge-float ab2">Open Source</div>
          </div>
        </div>
        <div className="about-text">
          <p className="section-eyebrow">Who I Am</p>
          <h2>Passionate about building things that live on the internet</h2>
          <p className="about-desc">
            I’m a web development and UX design learner with a growing eye for clean and thoughtful design. I enjoy building fast, accessible, and visually engaging web experiences while improving both my front-end and back-end skills.
          </p>
          <p className="about-desc">
            Currently, I’m working on projects to turn complex ideas into simple, user-friendly interfaces, and continuously exploring new tools and technologies.
          </p>
          <div className="about-tags">
            {["Problem Solver", "Clean Code", "UI Obsessed",  "Team Player"].map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <a href="#" className="resume-link">Download Resume ↓</a>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [ref, inView] = useInView();
  return (
    
    <section id="skills" className="skills" ref={ref}>
      {/* <div className="section-header">
        <p className="section-eyebrow">Expertise</p>
        <h2>Selected Projects</h2>
      </div> */}
      <div className={`skills-grid ${inView ? "visible" : ""}`}>
        {SKILLS.map((s, i) => (
          <div key={s.name} className="skill-card" style={{ animationDelay: `${i * 0.08}s` }}>
            {/* <div className="skill-icon"></div> */}
            {/* <div className="skill-info">
              <div className="skill-top">
                <span className="skill-name">{s.name}</span>
                <span className="skill-pct">{s.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: inView ? `${s.level}%` : "0%", transitionDelay: `${i * 0.1}s` }}
                />
              </div>
            </div> */}
          </div>
        ))}
      </div>
      {/* <div className={`tech-cloud ${inView ? "visible" : ""}`}>
        {["Next.js", "GraphQL", "Docker", "AWS", "PostgreSQL", "TailwindCSS", "Prisma", "Redis", "Three.js", "Storybook"].map((t, i) => (
          <span key={t} className="tech-pill" style={{ animationDelay: `${0.4 + i * 0.05}s` }}>{t}</span>
        ))}
      </div> */}
    </section>
  );
}

function Projects() {
  const [ref, inView] = useInView();
  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="section-header">
        <p className="section-eyebrow">Portfolio</p>
        <h2>Selected Projects</h2>
      </div>
      <div className={`projects-grid ${inView ? "visible" : ""}`}>
        {PROJECTS.map((p, i) => (
          <div key={p.title} className={`project-card pc-${p.color}`} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="pc-top">
              <span className="pc-tag">{p.tag}</span>
              <span className="pc-year">{p.year}</span>
            </div>
            <h3 className="pc-title">{p.title}</h3>
            <p className="pc-desc">{p.description}</p>
            <div className="pc-tech">
              {p.tech.map((t) => <span key={t} className="pc-tech-pill">{t}</span>)}
            </div>
            <div className="pc-footer">
              <a href="#" className="pc-link">View Project →</a>
              <a href="#" className="pc-github">GitHub ↗</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className={`contact-inner ${inView ? "visible" : ""}`}>
        <div className="contact-left">
          <p className="section-eyebrow">Contact</p>
          <h2>Let's build something remarkable together</h2>
          <p className="contact-desc">
            Have a project in mind? Looking for a collaborator? I'm always open to discussing new ideas and opportunities.
          </p>
          <div className="contact-info">
            <div className="ci-item"><span className="ci-icon">✉</span> hellosubratade@gmail.com</div>
            <div className="ci-item"><span className="ci-icon">📍</span> Sabang, Paschim Medinipur</div>
            <div className="ci-item"><span className="ci-icon">⏱</span> Responds within 24hrs</div>
          </div>
          <div className="social-links">
            {["GitHub", "LinkedIn", "Twitter"].map((s) => (
              <a key={s} href="#" className="social-chip">{s}</a>
            ))}
          </div>
        </div>
        <div className="contact-right">
          {sent ? (
            <div className="sent-msg">
              <div className="sent-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. I'll get back to you shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <div className="form-group">
                <label>Your Name</label>
                <input name="name" value={form.name} onChange={handle} placeholder="Alex Johnson" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="hello@example.com" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={form.message} onChange={handle} placeholder="Tell me about your project..." rows={5} required />
              </div>
              <button type="submit" className="btn-primary full-w">Send Message →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
        <div className="nav-logo">
        <span className="logo-dot" />
        <span>subratas<span className="logo-accent">space</span></span>
      </div>
        </div>
        <p className="footer-copy">© 2026 Subrata De. Designed & Built with care.</p>
        <a href="#home" className="back-top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          ↑ Top
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    NAV_LINKS.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar active={active} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}