import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.1, ...options });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const PROJECTS = [
  {
    id: 1,
    title: 'Prepwise',
    subtitle: 'AI Interview Platform',
    tech: ['Next.js', 'Firebase', 'Vapi AI', 'Google Gemini'],
    desc: 'An AI-powered mock interview platform with real-time voice interaction. Features voice-to-text conversion, transcript-based feedback, and Firebase authentication with personalized dashboards.',
    color: '#72a1de',
    emoji: '🎤',
    year: '2025',
  },
  {
    id: 2,
    title: 'AST Rule Engine',
    subtitle: 'Compiler Project',
    tech: ['React', 'Flask', 'MongoDB'],
    desc: 'A rule evaluation engine using Abstract Syntax Tree parsing for logic-based workflows. Drag-and-drop rule builder interface with backend validation and MongoDB persistence.',
    color: '#a572de',
    emoji: '🌳',
    year: '2025',
  },
  {
    id: 3,
    title: 'Smart Attendance',
    subtitle: 'Face Recognition System',
    tech: ['Python', 'OpenCV', 'MySQL'],
    desc: 'Facial recognition-based attendance system with real-time face detection and automatic student identification. Admin dashboard for managing students and tracking attendance records.',
    color: '#72dea5',
    emoji: '👁️',
    year: '2025',
  },
  {
    id: 4,
    title: 'CPU Scheduler',
    subtitle: 'OS Simulator',
    tech: ['Java', 'Multithreading'],
    desc: 'Simulates FCFS, SJF, Round Robin, and Priority Scheduling using Java multithreading. Implements synchronization and context switching to emulate real operating system behavior.',
    color: '#de9a72',
    emoji: '⚙️',
    year: '2025',
  },
];

const SKILLS = [
  { name: 'Python', icon: '🐍' }, { name: 'C++', icon: '⚡' }, { name: 'Java', icon: '☕' },
  { name: 'TensorFlow', icon: '🧠' }, { name: 'PyTorch', icon: '🔥' }, { name: 'Scikit-learn', icon: '📊' },
  { name: 'OpenCV', icon: '👁️' }, { name: 'NLTK', icon: '💬' }, { name: 'Pandas', icon: '🐼' },
  { name: 'NumPy', icon: '🔢' }, { name: 'React', icon: '⚛️' }, { name: 'Next.js', icon: '▲' },
  { name: 'Flask', icon: '🌶️' }, { name: 'MongoDB', icon: '🍃' }, { name: 'MySQL', icon: '🗄️' },
  { name: 'OpenAI API', icon: '🤖' }, { name: 'Git', icon: '🔗' }, { name: 'Matplotlib', icon: '📈' },
];

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
  </svg>
);
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ setSidebarOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer' }}>ST</div>
        <h2 className="nav-name" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer' }}>
          <span className="blue">Sarthak</span>Thapliyal
        </h2>
      </div>
      <ul className="nav-links">
        {['about', 'skills', 'projects', 'contact'].map(s => (
          <li key={s}><a href={`#${s}`}>{s[0].toUpperCase() + s.slice(1)}</a></li>
        ))}
      </ul>
      <div className="nav-icons">
        <a href="mailto:sarthakthapliyal007@gmail.com" aria-label="Email" className="icon-btn"><MailIcon /></a>
        <a href="https://github.com/sarthakthapliyal01" target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn"><GithubIcon /></a>
        <a href="https://www.linkedin.com/in/sarthak-thapliyal-2382b9344/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn"><LinkedinIcon /></a>
      </div>
      <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
        <span /><span /><span />
      </button>
    </header>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`overlay ${open ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <ul>
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map(s => (
            <li key={s}><a href={s === 'Home' ? '#' : `#${s.toLowerCase()}`} onClick={onClose}>{s}</a></li>
          ))}
        </ul>
        <div className="sb-icons">
          <a href="mailto:sarthakthapliyal007@gmail.com" className="icon-btn"><MailIcon /></a>
          <a href="https://github.com/sarthakthapliyal01" target="_blank" rel="noreferrer" className="icon-btn"><GithubIcon /></a>
          <a href="https://www.linkedin.com/in/sarthak-thapliyal-2382b9344/" target="_blank" rel="noreferrer" className="icon-btn"><LinkedinIcon /></a>
        </div>
      </aside>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 80); }, []);
  return (
    <section className="hero">
      <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />
      <div className={`hero-text ${show ? 'hero-in' : ''}`}>
        <div className="badge"><span className="badge-dot" />Software Developer · AI/ML Specialist</div>
        <h1>Providing <span className="gradient">the best</span><br />Project <span className="gradient">Experience</span></h1>
        <p>I'm a Software Developer specialized in AI/ML, with hands-on experience building intelligent systems and tools. I also craft web applications to bring ideas to life.</p>
        <div className="hero-btns">
          <a href="/Sarthak's Resume.pdf" target="_blank" rel="noreferrer" className="btn-primary">📄 My Resume</a>
          <a href="#projects" className="btn-ghost">View Projects →</a>
        </div>
        <div className="hero-stats">
          <div className="stat"><b>300+</b><span>LeetCode Problems</span></div>
          <div className="stat-div" />
          <div className="stat"><b>4+</b><span>Projects Built</span></div>
          <div className="stat-div" />
          <div className="stat"><b>AI/ML</b><span>Specialization</span></div>
        </div>
      </div>
      <div className={`hero-vis ${show ? 'hero-in' : ''}`}>
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '24px',
            mixBlendMode: 'lighten',
          }}
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="scroll-hint">
        <div className="scroll-mouse"><div className="scroll-wheel" /></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const [ref, inView] = useInView();
  const cards = [
    { t: "Hi, I'm Sarthak", b: "Computer Science student specializing in AI/ML with a strong foundation in C++. I enjoy building intelligent systems and exploring full-stack development.", i: '🧑‍🎓' },
    { t: 'Future Goals', b: 'I aim to become a skilled AI/ML software engineer, contributing to cutting-edge research and impactful technologies while using tech to solve meaningful problems.', i: '🚀' },
    { t: 'Always Learning', b: 'I thrive on continuous growth — whether it\'s diving into new ML papers, solving DSA problems on LeetCode, or picking up a new framework. Curiosity is my superpower.', i: '📚' },
    { t: 'Passion for Coding', b: 'Active on LeetCode (300+ problems in C++) and competitive programming on CodeForces. I love breaking down complex problems and finding elegant solutions.', i: '💻' },
  ];
  return (
    <section id="about" className="section" ref={ref}>
      <h2 className={`sec-title ${inView ? 'fade-up' : ''}`}>Hello, There 👋</h2>
      <div className="cards-grid">
        {cards.map((c, i) => (
          <div key={i} className={`acard acard-${i} ${inView ? 'card-up' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="acard-icon">{c.i}</div>
            <h3>{c.t}</h3>
            <p>{c.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
function Skills() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" className="section" ref={ref}>
      <h2 className={`sec-title ${inView ? 'fade-up' : ''}`}>My Skills 🛠️</h2>
      <div className="skills-wrap">
        <div className={`skill-side ${inView ? 'fade-up' : ''}`} style={{ animationDelay: '0.1s' }}>
          <h3 className="gradient">Designer 🖥️</h3>
          <p>Expertise in HTML, CSS, JavaScript, and React Js. I blend aesthetics with functionality for seamless user experiences.</p>
        </div>
        <div className="chips-grid">
          {SKILLS.map((s, i) => (
            <div key={s.name} className={`chip ${inView ? 'chip-up' : ''}`} style={{ animationDelay: `${i * 0.04}s` }}>
              <span>{s.icon}</span><span>{s.name}</span>
            </div>
          ))}
        </div>
        <div className={`skill-side ${inView ? 'fade-up' : ''}`} style={{ animationDelay: '0.2s' }}>
          <h3 className="gradient">Coder ⟨/⟩</h3>
          <p>Python, C++, Java with TensorFlow, PyTorch, React, Next.js. Database experience with MongoDB and MySQL.</p>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function Projects() {
  const [ref, inView] = useInView();
  return (
    <section id="projects" className="section" ref={ref}>
      <h2 className={`sec-title ${inView ? 'fade-up' : ''}`}>My Projects 👨‍💻</h2>
      <div className="proj-list">
        {PROJECTS.map((p, i) => <PCard key={p.id} p={p} i={i} inView={inView} />)}
      </div>
    </section>
  );
}

function PCard({ p, i, inView }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className={`pcard ${inView ? 'proj-up' : ''} ${i % 2 ? 'pcard-r' : ''}`}
      style={{ animationDelay: `${i * 0.13}s` }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={`pvisual ${hov ? 'phov' : ''}`} style={{ '--ac': p.color }}>
        <div className="pnum">0{p.id}</div>
        <div className="pemoji">{p.emoji}</div>
        <div className="pglow" style={{ background: p.color }} />
      </div>
      <div className="pinfo">
        <div className="ptags">{p.tech.map(t => <span key={t} className="ptag">{t}</span>)}</div>
        <h3>{p.title} <span className="gradient">{p.subtitle}</span></h3>
        <p>{p.desc}</p>
        <button className="btn-primary btn-sm">View Project →</button>
      </div>
    </div>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const handle = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };
  return (
    <section id="contact" className="section" ref={ref}>
      <h2 className={`sec-title ${inView ? 'fade-up' : ''}`}>Let's Talk 😊</h2>
      <div className="contact-wrap">
        <div className={`cinfo ${inView ? 'fade-up' : ''}`}>
          <h3>Get In Touch</h3>
          <p>Whether collaborating on AI/ML research, building a web app, or just chatting about tech — I'm here.</p>
          <div className="clinks">
            <a href="tel:+917895364210" className="clink">📞 +91-7895364210</a>
            <a href="mailto:sarthakthapliyal007@gmail.com" className="clink">✉️ sarthakthapliyal007@gmail.com</a>
            <a href="https://www.linkedin.com/in/sarthak-thapliyal-2382b9344/" target="_blank" rel="noreferrer" className="clink">💼 linkedin.com/in/sarthakthapliyal</a>
            <a href="https://github.com/sarthakthapliyal01" target="_blank" rel="noreferrer" className="clink">🐙 github.com/sarthakthapliyal01</a>
          </div>
        </div>
        <form className={`cform ${inView ? 'fade-up' : ''}`} onSubmit={handle} style={{ animationDelay: '0.15s' }}>
          <div className="fg"><label>Full Name</label><input placeholder="Your full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
          <div className="fg"><label>Email Address</label><input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
          <div className="fg"><label>Message</label><textarea placeholder="Share your thoughts..." rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required /></div>
          <button type="submit" className={`btn-primary ${sent ? 'sent' : ''}`}>{sent ? '✅ Sent!' : '📨 Send Message'}</button>
        </form>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <p>©️ 2025 Made by <span className="gradient">Sarthak Thapliyal</span></p>
      <div className="foot-icons">
        <a href="mailto:sarthakthapliyal007@gmail.com" className="icon-btn"><MailIcon /></a>
        <a href="https://github.com/sarthakthapliyal01" target="_blank" rel="noreferrer" className="icon-btn"><GithubIcon /></a>
        <a href="https://www.linkedin.com/in/sarthak-thapliyal-2382b9344/" target="_blank" rel="noreferrer" className="icon-btn"><LinkedinIcon /></a>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <div className="bg-stars" />
      <div className="bg-nebula" />
      <Navbar setSidebarOpen={setSidebarOpen} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
