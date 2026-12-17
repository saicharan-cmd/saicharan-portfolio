import React, { useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import styles from './App.module.css';

// Works on both the custom domain (base '/') and GitHub Pages
// (base '/saicharan-portfolio/'), so public files resolve either way.
const resumeUrl = `${import.meta.env.BASE_URL}Saicharan_Resume.pdf`;
const certificateUrl = `${import.meta.env.BASE_URL}machine-learning-foundation-certificate.pdf`;

const profile = {
  name: 'Saicharan Peddapelli',
  initials: 'SP',
  role: 'Python Backend Engineer',
  email: 'saicharanpeddapelli@proton.me',
  phone: '8801705149',
  github: 'https://github.com/saicharan-cmd',
  linkedin: 'https://www.linkedin.com/in/saicharan-peddapelli-a98655229/'
};

const systems = [
  {
    id: 'evento',
    index: '01',
    name: 'Evento',
    tagline: 'Idempotent Event Processing Engine',
    accent: '#a78bfa',
    liveUrl: 'https://evento-kiw2.onrender.com',
    githubUrl: 'https://github.com/saicharan-cmd/evento',
    stack: ['FastAPI', 'Kafka', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Docker'],
    outcome: 'Send the same event twice and it is processed only once. The second time, you get the saved result back — no duplicate record is created.',
    proof: ['First time: 201, processed', 'Same event again: 200, saved result', 'Try it in the live demo'],
    problem:
      'Payment-style events get submitted twice — retries, double clicks, network hiccups. Process them twice and you get duplicate records and data nobody can trust.',
    architecture:
      'FastAPI accepts and validates events, Kafka carries them to a worker, PostgreSQL stores the result, and Redis rate-limits abuse. A React + TypeScript console lets you submit, filter, and inspect every event.',
    hardParts: [
      'Idempotency by design — first submission returns 201, a duplicate returns the stored result with 200. One business effect, verified live.',
      'Failure handling — retry, replay, and dead-letter handling instead of silently dropping events.',
      'Observability — health, readiness, and metrics exposed in the console and API.'
    ],
    flow: ['Client', 'FastAPI', 'Kafka', 'Worker', 'PostgreSQL'],
    flowNote: 'Duplicate submission → stored result · 200 · no reprocessing',
    flowSide: 'Redis · rate limiting'
  },
  {
    id: 'trafficlens',
    index: '02',
    name: 'TrafficLens AI',
    tagline: 'ANPR Traffic-Intelligence Platform',
    accent: '#38bdf8',
    liveUrl: 'https://buildathon-dashboard.onrender.com/',
    githubUrl: 'https://github.com/saicharan-cmd/buildathon',
    stack: ['FastAPI', 'PostgreSQL', 'YOLOv8', 'EasyOCR', 'OpenCV'],
    outcome: 'It reads number plates from camera video and saves them, so you can search by plate, camera, and time.',
    proof: ['Detects vehicles and plates', 'Reads the plate text', 'Search saved detections'],
    problem:
      'Traffic cameras produce video, not answers. The useful question — which plate, which camera, when — has to be extracted from frames and made searchable.',
    architecture:
      'YOLOv8 detects vehicles and plates, EasyOCR reads the plate text, and a FastAPI + PostgreSQL backend stores every detection. The dashboard surfaces camera status, analytics, vehicle search, and alerts.',
    hardParts: [
      'Detection + OCR pipeline that reads number plates from camera or video input.',
      'Camera-network monitoring across Hyderabad and Bhubaneswar, with online/offline status.',
      'Searchable detection records with filters, analytics, and alerts in one live dashboard.'
    ],
    flow: ['Camera / Video', 'YOLOv8', 'EasyOCR', 'FastAPI', 'Dashboard'],
    flowNote: 'Frames in → searchable plate records out',
    flowSide: 'PostgreSQL · detections'
  },
  {
    id: 'carebridge',
    index: '03',
    name: 'CareBridge',
    tagline: 'Healthcare Backend — Django + JWT',
    accent: '#6ee7cb',
    liveUrl: 'https://healthcare-backend-3r6q.onrender.com',
    githubUrl: 'https://github.com/saicharan-cmd/healthcare-django-backend',
    stack: ['Django', 'DRF', 'PostgreSQL', 'SimpleJWT', 'JavaScript'],
    outcome: 'Only logged-in users can manage patient and doctor records, and the same assignment cannot be created twice.',
    proof: ['Login required (JWT)', 'Duplicate assignment blocked', 'Demo data restores itself'],
    problem:
      'Healthcare records need strict access control: only authenticated users get in, and a patient–doctor assignment should never be created twice.',
    architecture:
      'A Django + DRF API with SimpleJWT authentication on PostgreSQL, plus a dashboard frontend served by Django — patients, doctors, assignments, and search in one deployed app.',
    hardParts: [
      'JWT register/login with a one-tap demo account, and unauthenticated requests rejected.',
      'Duplicate patient–doctor assignments blocked at the API, verified live end to end.',
      'Self-healing demo — sample data restores itself on demo login, so the public demo never stays emptied.'
    ],
    flow: ['Dashboard', 'Django / DRF', 'JWT Auth', 'PostgreSQL'],
    flowNote: 'Patient ⇄ Doctor · duplicates blocked',
    flowSide: 'Demo data · auto-restore'
  }
];


const skillGroups = [
  { label: 'Backend Engineering', items: ['Python', 'FastAPI', 'Django', 'DRF', 'REST APIs', 'JWT Auth', 'Idempotency', 'Retry / DLQ'] },
  { label: 'Data & Messaging', items: ['PostgreSQL', 'Kafka', 'Redis', 'MongoDB'] },
  { label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { label: 'Tools & Deployment', items: ['Docker', 'Git', 'GitHub', 'Render', 'Vercel'] }
];

const tickerItems = ['Python', 'FastAPI', 'Django', 'DRF', 'PostgreSQL', 'Kafka', 'Redis', 'JWT', 'Idempotency', 'Docker', 'React', 'TypeScript'];
const navItems = [['Work', 'work'], ['Skills', 'skills'], ['About', 'about'], ['Contact', 'contact']];

function Icon({ name, size = 18 }) {
  const icons = {
    arrow: <path d="M5 19 19 5M8 5h11v11" />,
    github: <path d="M12 2.8a9.2 9.2 0 0 0-2.9 17.93c.46.08.63-.2.63-.45v-1.77c-2.57.56-3.11-1.1-3.11-1.1-.42-1.07-1.03-1.36-1.03-1.36-.84-.58.07-.57.07-.57.94.07 1.43.96 1.43.96.83 1.43 2.18 1.02 2.72.78.08-.6.33-1.02.59-1.26-2.05-.23-4.21-1.02-4.21-4.57 0-1.01.36-1.84.96-2.49-.1-.23-.42-1.18.09-2.46 0 0 .78-.25 2.53.95a8.75 8.75 0 0 1 4.6 0c1.75-1.2 2.53-.95 2.53-.95.51 1.28.19 2.23.1 2.46.59.65.95 1.48.95 2.49 0 3.56-2.17 4.33-4.23 4.56.34.29.63.85.63 1.71v2.54c0 .25.17.54.63.45A9.2 9.2 0 0 0 12 2.8Z" />,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.6 10.4V17M7.6 7.1v.02M11.4 17v-3.6a2.1 2.1 0 0 1 4.2 0V17" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M7.5 3.5 5.62 4.38c-.88.42-1.31 1.42-1.03 2.35a19.2 19.2 0 0 0 12.3 12.3c.93.28 1.93-.15 2.35-1.03l.88-1.88-3.45-2.3-1.47 1.47a14.8 14.8 0 0 1-6.4-6.4l1.47-1.47-2.77-3.92Z" />,
    download: <><path d="M12 3v11M8 10l4 4 4-4M4 20h16" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    check: <path d="m4.5 12.5 5 5 10-11" />,
    spark: <path d="m12 2 1.76 6.24L20 10l-6.24 1.76L12 18l-1.76-6.24L4 10l6.24-1.76L12 2Z" />,
    sun: <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" /></>,
    moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

/* Reveal on scroll; content already scrolled past is revealed immediately
   so anchor jumps can never leave sections invisible. */
function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
        setVisible(true);
        observer.unobserve(node);
      }
    }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${styles.reveal} ${visible ? styles.revealed : ''} ${className}`} style={delay && !visible ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}

/* Pointer spotlight: sets --mx/--my for the radial glow in CSS. */
function spotlight(event) {
  const node = event.currentTarget;
  const rect = node.getBoundingClientRect();
  node.style.setProperty('--mx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
  node.style.setProperty('--my', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
}

function ArchitectureDiagram({ system }) {
  const isEvento = system.id === 'evento';
  return (
    <div className={`${styles.diagram} ${isEvento ? styles.diagramEvento : ''}`} aria-hidden="true">
      <div className={styles.diagramHead}>
        <span>{isEvento ? 'How Evento works' : 'Architecture'}</span>
        <span className={styles.diagramSide}>{system.flowSide}</span>
      </div>
      <div className={styles.flowRow}>
        {system.flow.map((step, i) => (
          <span key={step} className={styles.flowStepWrap}>
            {i > 0 && <span className={styles.flowArrow}><i /></span>}
            <span className={styles.flowNode}>{step}</span>
          </span>
        ))}
      </div>
      {isEvento ? (
        <div className={styles.eventoBranches}>
          <div className={styles.branchCard}>
            <span>New event</span>
            <strong>201 → processed once</strong>
            <small>Kafka worker stores the final result in PostgreSQL.</small>
          </div>
          <div className={styles.branchCard}>
            <span>Duplicate event</span>
            <strong>200 → stored result</strong>
            <small>Same idempotency key. No reprocessing. No second record.</small>
          </div>
          <div className={styles.branchCard}>
            <span>Processing failure</span>
            <strong>Retry → replay → DLQ</strong>
            <small>Failed events stay visible and recoverable.</small>
          </div>
        </div>
      ) : (
        <p className={styles.flowNote}>{system.flowNote}</p>
      )}
    </div>
  );
}

function SystemCase({ system, flip }) {
  const featured = system.index === '01';
  return (
    <Reveal as="article" className={`${styles.case} ${flip ? styles.caseFlip : ''} ${featured ? styles.caseFeatured : ''}`}>
      <div className={styles.caseGlow} style={{ '--accent': system.accent }} aria-hidden="true" />
      <div className={styles.caseInner} style={{ '--accent': system.accent }} onPointerMove={spotlight}>
        <header className={styles.caseHead}>
          <span className={styles.caseIndex}>{system.index}</span>
          <div className={styles.caseTitleBlock}>
            <p className={styles.caseTagline}>{featured ? `Lead system · ${system.tagline}` : system.tagline}</p>
            <h3>{system.name}</h3>
          </div>
          <span className={styles.liveBadge}><span className={styles.liveDot} aria-hidden="true" />Live</span>
        </header>

        <div className={styles.outcomeStrip}>
          <p><span>What it does</span>{system.outcome}</p>
          <ul aria-label={`${system.name} highlights`}>
            {system.proof.map((point) => <li key={point}><Icon name="check" size={14} />{point}</li>)}
          </ul>
        </div>

        <div className={styles.caseGrid}>
          <div className={styles.caseCopy}>
            <div className={styles.caseBlock}>
              <h4>The problem</h4>
              <p>{system.problem}</p>
            </div>
            <div className={styles.caseBlock}>
              <h4>Backend architecture</h4>
              <p>{system.architecture}</p>
            </div>
            <div className={styles.caseBlock}>
              <h4>The hard parts</h4>
              <ul className={styles.hardList}>
                {system.hardParts.map((part) => (
                  <li key={part}><Icon name="check" size={15} /><span>{part}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.caseVisual}>
            <ArchitectureDiagram system={system} />
            <div className={styles.stackChips} aria-label={`${system.name} stack`}>
              {system.stack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </div>
        </div>

        <footer className={styles.caseActions}>
          <a className={styles.liveLink} href={system.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open the live ${system.name} demo`}>
            Open live demo <Icon name="arrow" size={15} />
          </a>
          <a className={styles.ghostLink} href={system.githubUrl} target="_blank" rel="noreferrer" aria-label={`Open the ${system.name} GitHub repository`}>
            <Icon name="github" size={16} /> Source on GitHub
          </a>
        </footer>
      </div>
    </Reveal>
  );
}

function SectionHead({ index, eyebrow, title, copy }) {
  return (
    <Reveal className={styles.sectionHead}>
      <span className={styles.sectionIndex} aria-hidden="true">{index}</span>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2>{title}</h2>
        {copy && <p className={styles.sectionCopy}>{copy}</p>}
      </div>
    </Reveal>
  );
}

function App() {
  // Dark is the default; index.html applies any saved choice before paint.
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { window.localStorage.setItem('sp-theme', next); } catch { /* private mode */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f3f5fb' : '#05070d');
  };
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef(null);
  const navLinksRef = useRef(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let frameId;
    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const next = window.scrollY > 12;
        if (next !== scrolledRef.current) { scrolledRef.current = next; setScrolled(next); }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: '-25% 0px -60%', threshold: [0.05, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 861px)');
    const onBreakpoint = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener('change', onBreakpoint);
    return () => desktop.removeEventListener('change', onBreakpoint);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    navLinksRef.current?.querySelector('a')?.focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };
    const onPointerDown = (event) => {
      if (!event.target.closest(`.${styles.navbar}`)) setMenuOpen(false);
    };
    const onScroll = () => setMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.page} id="top">
      <a className={styles.skipLink} href="#work">Skip to content</a>
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.auroraOne} />
        <span className={styles.auroraTwo} />
        <span className={styles.noise} />
      </div>

      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <nav className={styles.navbar} aria-label="Primary navigation">
          <a className={styles.brand} href="#top" onClick={closeMenu} aria-label="Saicharan Peddapelli — top of page">
            <span className={styles.brandMark}>{profile.initials}</span>
            <span className={styles.brandName}>Saicharan<span>.</span></span>
          </a>
          <div ref={navLinksRef} id="primary-navigation" className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => { setActiveSection(id); closeMenu(); }}
                className={activeSection === id ? styles.navLinkActive : undefined}
                aria-current={activeSection === id ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
            <a className={styles.mobileResume} href={resumeUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
              View Resume <Icon name="arrow" size={15} />
            </a>
          </div>
          <div className={styles.navActions}>
            <button
              type="button"
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'light'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
            </button>
            <a className={styles.resumeNav} href={resumeUrl} target="_blank" rel="noreferrer">
              View Resume <Icon name="arrow" size={14} />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* ---------- HERO ---------- */}
        <section className={styles.hero} aria-labelledby="hero-heading">
          <span className={styles.heroWatermark} aria-hidden="true">SYSTEMS·LIVE</span>
          <div className={styles.heroInner}>
            <Reveal className={styles.heroKicker}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{profile.name}</span>
              <span className={styles.kickerRule} aria-hidden="true" />
              <span>{profile.role}</span>
              <span className={styles.kickerRule} aria-hidden="true" />
              <span className={styles.openToWork}>Open to Python backend developer roles</span>
            </Reveal>

            <div className={styles.heroMain}>
              <Reveal className={styles.heroCopy}>
                <p className={styles.heroStack}>Python · FastAPI · Django/DRF · PostgreSQL · Kafka · Redis · JWT</p>
                <h1 id="hero-heading">
                  I design, build, and deploy <span className={styles.gradText}>backend systems.</span>
                </h1>
                <p className={styles.heroLead}>
                  I’m <strong>Saicharan Peddapelli</strong>, a Python backend engineer. I build APIs and
                  data systems with <strong>FastAPI, Django/DRF, PostgreSQL, Kafka, and Redis</strong>. Open and try{' '}
                  <strong>Evento</strong>, <strong>TrafficLens AI</strong>, and <strong>CareBridge</strong> below.
                </p>
                <div className={styles.heroButtons}>
                  <a className={`${styles.button} ${styles.primary}`} href="#work">
                    <span>View live work</span><Icon name="arrow" size={16} />
                  </a>
                  <a className={`${styles.button} ${styles.secondary}`} href={resumeUrl} target="_blank" rel="noreferrer">
                    <span>View Resume</span><Icon name="arrow" size={16} />
                  </a>
                  <a className={`${styles.button} ${styles.ghost}`} href="#contact">
                    <Icon name="mail" size={17} /><span>Contact me</span>
                  </a>
                </div>
              </Reveal>

              <Reveal className={styles.consoleWrap} delay={140}>
                <aside className={styles.console} aria-label="Live systems" onPointerMove={spotlight}>
                  <div className={styles.consoleHead}>
                    <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
                    <span>Live systems</span>
                    <span className={styles.consoleLive}><span className={styles.liveDot} aria-hidden="true" />All deployed</span>
                  </div>
                  <ul className={styles.consoleList}>
                    {systems.map((system) => (
                      <li key={system.id}>
                        <a href={system.liveUrl} target="_blank" rel="noreferrer" style={{ '--accent': system.accent }} aria-label={`Open the live ${system.name} demo`}>
                          <span className={styles.consoleIndex}>{system.index}</span>
                          <span className={styles.consoleMeta}>
                            <strong>{system.name}</strong>
                            <small>{system.outcome}</small>
                          </span>
                          <span className={styles.consoleStack}>{system.stack.slice(0, 3).join(' · ')}</span>
                          <Icon name="arrow" size={15} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        <div className={styles.ticker} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {[0, 1].map((copy) => (
              <span key={copy} className={styles.tickerGroup}>
                {tickerItems.map((item) => <span key={`${copy}-${item}`}>{item}<i /></span>)}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- WORK ---------- */}
        <section className={styles.section} id="work" tabIndex={-1} aria-labelledby="work-title">
          <SectionHead
            index="01"
            eyebrow="Selected work"
            title="Three live systems you can open now."
            copy="Start with Evento, the lead system. Every project below has a live demo, source code, architecture, and the engineering decisions behind it."
          />
          <div className={styles.caseList}>
            {systems.map((system, i) => (
              <SystemCase key={system.id} system={system} flip={i % 2 === 1} />
            ))}
          </div>
          <Reveal>
            <p className={styles.moreLine}>
              Smaller builds —{' '}
              <a href="https://github.com/saicharan-cmd/BudgetApp" target="_blank" rel="noreferrer">BudgetApp</a>
              {' '}and{' '}
              <a href="https://github.com/saicharan-cmd/Noteapp" target="_blank" rel="noreferrer">NoteAPI</a>
              {' '}— live on my{' '}
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.
            </p>
          </Reveal>
        </section>


        {/* ---------- SKILLS ---------- */}
        <section className={styles.section} id="skills" aria-labelledby="skills-title">
          <SectionHead
            index="02"
            eyebrow="Technical toolkit"
            title="The stack behind the systems."
            copy="APIs, data, messaging, and failure handling — with React and TypeScript frontends so each system ships as a complete product."
          />
          <div className={styles.skillGrid}>
            {skillGroups.map((group, i) => (
              <Reveal key={group.label} delay={(i % 2) * 90}>
                <article className={styles.skillCard} onPointerMove={spotlight}>
                  <div className={styles.skillHead}>
                    <h3>{group.label}</h3>
                    <span>0{i + 1}</span>
                  </div>
                  <div className={styles.tags}>
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- ABOUT ---------- */}
        <section className={styles.section} id="about" aria-labelledby="about-title">
          <SectionHead index="03" eyebrow="About" title="Complete systems, from API to deployment." />
          <div className={styles.aboutGrid}>
            <Reveal className={styles.aboutCopy}>
              <p className={styles.aboutLead}>
                I’m Saicharan Peddapelli, a Python backend engineer. My strongest work is in APIs,
                databases, messaging, auth, and failure handling with FastAPI, Django/DRF, PostgreSQL,
                Kafka, and Redis. I also build the React and TypeScript frontends for these systems.
              </p>
              <p>
                I’m looking for a Python backend developer role first, or a backend-focused
                full-stack role, where I can build reliable APIs and data systems and keep
                learning from experienced engineers.
              </p>
              <div className={styles.aboutActions}>
                <a className={`${styles.button} ${styles.primary}`} href={resumeUrl} target="_blank" rel="noreferrer">
                  <span>View Resume</span><Icon name="arrow" size={16} />
                </a>
                <a className={`${styles.button} ${styles.secondary}`} href={resumeUrl} download="Saicharan_Resume.pdf">
                  <span>Download PDF</span><Icon name="download" size={16} />
                </a>
              </div>
            </Reveal>
            <Reveal className={styles.aboutSide} delay={110}>
              <div className={styles.credCard}>
                <p className={styles.credLabel}>Education</p>
                <h3>Vaageswari, Karimnagar</h3>
                <p>B.Tech in Computer Science · 2021 — 2025</p>
                <p className={styles.credSub}>Kendriya Vidyalaya, Karimnagar · XII with Python</p>
              </div>
              <div className={styles.credCard}>
                <p className={styles.credLabel}>Certification · Gold</p>
                <h3>Machine Learning Foundation</h3>
                <p>Score 76 / 100 · Issued 03/02/2023</p>
                <p className={styles.credSub}>Certificate ID FSP/2023/2/9634940</p>
                <div className={styles.credActions}>
                  <a href={certificateUrl} target="_blank" rel="noreferrer">View certificate <Icon name="arrow" size={14} /></a>
                  <a href={certificateUrl} download="Saicharan-Peddapelli-Machine-Learning-Foundation-Certificate.pdf">
                    Download <Icon name="download" size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
          <Reveal className={styles.contactHead}>
            <p className={styles.eyebrow}>04 · Contact</p>
            <h2 id="contact-title">Hiring a Python backend developer?<br /><span className={styles.gradText}>Let’s talk.</span></h2>
            <p>Looking for a Python backend developer who ships complete, deployed systems? Let’s talk.</p>
            <a className={styles.contactEmail} href={`mailto:${profile.email}`}>
              {profile.email}<Icon name="arrow" size={18} />
            </a>
          </Reveal>
          <div className={styles.contactGrid}>
            {[
              { label: 'Email', icon: 'mail', value: profile.email, href: `mailto:${profile.email}` },
              { label: 'Phone', icon: 'phone', value: profile.phone, href: `tel:${profile.phone}` },
              { label: 'GitHub', icon: 'github', value: 'saicharan-cmd', href: profile.github, external: true },
              { label: 'LinkedIn', icon: 'linkedin', value: 'saicharan-peddapelli', href: profile.linkedin, external: true }
            ].map((item, i) => (
              <Reveal key={item.label} delay={(i % 2) * 80}>
                <a
                  href={item.href}
                  className={styles.contactCard}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  aria-label={`${item.label}: ${item.value}`}
                  onPointerMove={spotlight}
                >
                  <span><Icon name={item.icon} size={18} /> {item.label}</span>
                  <strong>{item.value.includes('@') ? <>{item.value.split('@')[0]}@<wbr />{item.value.split('@')[1]}</> : item.value}</strong>
                  <Icon name="arrow" size={17} />
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#top" aria-label="Back to the top">
          <span className={styles.brandMark}>{profile.initials}</span>
          <span className={styles.brandName}>Saicharan<span>.</span></span>
        </a>
        <p>Made with ❤️ by Saicharan Peddapelli</p>
        <a href="#top" className={styles.toTop}>Back to top <Icon name="arrow" size={15} /></a>
      </footer>

      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
