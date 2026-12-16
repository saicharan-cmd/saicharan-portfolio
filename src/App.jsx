import React, { useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import styles from './App.module.css';

// Works on both the custom domain (base '/') and GitHub Pages
// (base '/saicharan-portfolio/'), so public files resolve either way.
const resumeUrl = `${import.meta.env.BASE_URL}Saicharan_Peddapelli_Resume.pdf`;

const portfolio = {
  name: 'Saicharan Peddapelli',
  initials: 'SP',
  title: 'Software / Full-Stack Developer',
  phone: '8801705149',
  email: 'saicharanpeddapelli@proton.me',
  github: 'https://github.com/saicharan-cmd',
  linkedin: 'https://www.linkedin.com/in/saicharan-peddapelli-a98655229/',
  website: 'https://saicharanpeddapelli.in',
  summary:
    'Computer Science graduate with hands-on experience building responsive web applications and backend APIs using React, Python, FastAPI, Django, and PostgreSQL. Developed practical projects focused on clean code, usability, CRUD operations, and efficient data handling. Seeking a fresher software development opportunity.',
  focus:
    'Interested in entry-level software development roles focused on building practical web applications, backend services, REST APIs, and database-driven solutions. Comfortable working across frontend and backend components using Python, JavaScript, TypeScript, React, FastAPI, Django, DRF, and PostgreSQL. Focused on clean code, maintainable project structure, CRUD-based data handling, and usable interfaces. Interested in continuous learning and applying machine learning foundations alongside hands-on software projects.',
  strengths: ['Responsive web applications', 'Backend APIs & CRUD operations', 'Clean, maintainable code'],
  skills: [
    { label: 'Languages', icon: 'code', items: ['Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'Java'] },
    { label: 'Frameworks & Libraries', icon: 'layers', items: ['React', 'FastAPI', 'Django', 'DRF', 'Flask', 'Streamlit'] },
    { label: 'Databases', icon: 'database', items: ['MongoDB', 'PostgreSQL', 'Redis'] },
    { label: 'Tools & Version Control', icon: 'tools', items: ['Git', 'GitHub', 'Docker', 'Kafka'] }
  ],
  developmentAreas: [
    { label: 'Frontend', detail: 'Responsive web interfaces using HTML, CSS, JavaScript, TypeScript, and React.' },
    { label: 'Backend & APIs', detail: 'Application and REST API development using Python, FastAPI, Django, DRF, and Flask.' },
    { label: 'Databases', detail: 'Database-backed applications using MongoDB and PostgreSQL, including CRUD-based data handling.' },
    { label: 'Development tools', detail: 'Git, GitHub, Docker, and Streamlit for development, version control, and application interfaces.' }
  ],
  education: [
    { institution: 'Vaageswari, Karimnagar', detail: 'B.Tech in Computer Science', dates: '2021 — 2025' },
    { institution: 'Kendriya Vidyalaya, Karimnagar', detail: 'XII with Python' }
  ],
  projects: [
    {
      name: 'Evento',
      tagline: 'Idempotent Event Processing Engine',
      description: 'Directly connected to events. Built and deployed an event-processing engine where duplicate submissions return the stored result instead of reprocessing, so a repeated payment event never creates a second business record.',
      technologies: ['FastAPI', 'React', 'TypeScript', 'Kafka', 'PostgreSQL', 'Redis', 'Docker'],
      highlights: ['Idempotent submission with duplicate detection (201 first, 200 duplicate)', 'Kafka-backed processing with retry, replay, and dead-letter handling', 'React/TypeScript dashboard with filters, event detail/result, health, and metrics'],
      url: 'https://github.com/saicharan-cmd/evento',
      liveUrl: 'https://evento-kiw2.onrender.com',
      accent: '#a78bfa'
    },
    {
      name: 'TrafficLens AI',
      tagline: 'Traffic-intelligence platform',
      description: 'Built an AI-powered traffic-intelligence platform with an ANPR detection pipeline and a dashboard for detection records, camera-network monitoring, traffic analytics, vehicle search, and alerts.',
      technologies: ['FastAPI', 'PostgreSQL', 'YOLOv8', 'EasyOCR', 'OpenCV'],
      highlights: ['Number-plate detection and OCR from camera or video input', 'Camera monitoring across Hyderabad and Bhubaneswar', 'Dashboard and backend deployed on Render'],
      url: 'https://github.com/saicharan-cmd/buildathon',
      liveUrl: 'https://buildathon-dashboard.onrender.com/',
      accent: '#38bdf8'
    },
    {
      name: 'CareBridge — Healthcare Backend',
      tagline: 'Healthcare application',
      description: 'Built and deployed a healthcare application with JWT authentication, patient and doctor management, and patient–doctor assignments, plus a dashboard frontend served by Django.',
      technologies: ['Django', 'DRF', 'PostgreSQL', 'JWT', 'JavaScript'],
      highlights: ['Login/register with JWT and one-tap demo login', 'Patient and doctor CRUD with search', 'Doctor assignments with duplicate assignments blocked'],
      url: 'https://github.com/saicharan-cmd/healthcare-django-backend',
      liveUrl: 'https://healthcare-backend-3r6q.onrender.com',
      accent: '#6ee7cb'
    },
    {
      name: 'BudgetApp',
      tagline: 'Responsive budgeting application',
      description: 'Designed a responsive budgeting application for managing budgets and transactions, with a focus on clarity and everyday usability.',
      highlights: ['Customizable categories', 'Spending insights for better tracking and visibility', 'Clear tracking and a simple budgeting workflow'],
      url: 'https://github.com/saicharan-cmd/BudgetApp',
      accent: '#f0b35e'
    },
    {
      name: 'NoteAPI',
      tagline: 'Notes application with CRUD APIs',
      description: 'Built a notes application with CRUD operations using FastAPI and MongoDB, with Streamlit for the user interface.',
      technologies: ['FastAPI', 'MongoDB', 'Streamlit'],
      highlights: ['CRUD operations with FastAPI and MongoDB', 'Streamlit-powered user interface', 'Practical full-stack application'],
      url: 'https://github.com/saicharan-cmd/Noteapp',
      accent: '#f08bb4'
    }
  ],
  certifications: [
    {
      name: 'Machine Learning Foundation',
      issued: '03/02/2023',
      certificateId: 'FSP/2023/2/9634940',
      category: 'Gold',
      score: '76 / 100 (76%)',
      file: `${import.meta.env.BASE_URL}machine-learning-foundation-certificate.pdf`
    }
  ]
};

const navItems = [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Work', 'experience'], ['Education', 'education'], ['Certifications', 'achievements'], ['Contact', 'contact']];
const tickerItems = ['React', 'TypeScript', 'Python', 'FastAPI', 'Django', 'DRF', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'Docker', 'JavaScript'];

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
    spark: <path d="m12 2 1.76 6.24L20 10l-6.24 1.76L12 18l-1.76-6.24L4 10l6.24-1.76L12 2Z" />,
    code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
    database: <><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" /><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13" /><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" /></>,
    tools: <path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6l-3 3-2.5-.5-.5-2.5 3-3Z" />,
    check: <path d="m4.5 12.5 5 5 10-11" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9Z" /></>
  };

  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

/* Reveal-on-scroll wrapper. Keeps its transform on this outer element so
   tilt/hover transforms on inner cards never conflict with it. */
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
      // Also reveal elements the user has already scrolled past (anchor jump,
      // scrollbar drag, find-in-page) so content can never stay invisible.
      if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
        setVisible(true);
        observer.unobserve(node);
      }
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`${styles.reveal} ${visible ? styles.revealed : ''} ${className}`} style={delay && !visible ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}

/*
 * Pointer tilt with a soft spotlight.
 * - Only on devices with a fine pointer + hover, and never with reduced motion.
 * - Rotation is capped (max 7deg) and driven through CSS custom properties,
 *   throttled with requestAnimationFrame; reset is a smooth CSS transition.
 * - The perspective lives on this wrapper, the rotation on the inner element,
 *   so it composes cleanly with the Reveal transform outside it.
 */
function Tilt({ children, className = '', max = 7 }) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);
  const frameRef = useRef(0);

  const enabled = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reset = () => {
    const node = innerRef.current;
    if (!node) return;
    cancelAnimationFrame(frameRef.current);
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    node.dataset.tilting = 'false';
  };

  const onPointerMove = (event) => {
    const node = innerRef.current;
    const wrap = wrapRef.current;
    if (!node || !wrap || !enabled()) return;
    // Don't tilt while selecting text or dragging.
    if (event.buttons > 0) { reset(); return; }
    // Measure the unrotated wrapper (the inner rect changes as it rotates,
    // which would feed back into the tracking) and clamp to the card bounds
    // so rotation can never exceed the cap at corners/edges.
    const rect = wrap.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      node.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
      node.style.setProperty('--rx', `${((0.5 - py) * 2 * max).toFixed(2)}deg`);
      node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      node.dataset.tilting = 'true';
    });
  };

  useEffect(() => {
    // A stationary pointer + page scroll would leave a stale tilt/spotlight.
    const onScroll = () => { if (innerRef.current?.dataset.tilting === 'true') reset(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={wrapRef} className={`${styles.tiltWrap} ${className}`} onPointerMove={onPointerMove} onPointerLeave={reset} onPointerCancel={reset}>
      <div ref={innerRef} className={styles.tiltInner}>{children}</div>
    </div>
  );
}

function SectionHeader({ number, eyebrow, title, copy, id }) {
  return (
    <Reveal className={styles.sectionHeader}>
      <span className={styles.sectionNumber} aria-hidden="true">{number}</span>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {copy && <p className={styles.sectionIntro}>{copy}</p>}
    </Reveal>
  );
}

function ButtonLink({ href, children, variant = 'primary', download, target }) {
  return (
    <a className={`${styles.button} ${styles[variant]}`} href={href} download={download} target={target} rel={target === '_blank' ? 'noreferrer' : undefined}>
      <span>{children}</span>
      <Icon name={variant === 'resume' ? 'download' : 'arrow'} size={16} />
    </a>
  );
}

function ProjectCard({ project, index }) {
  const featured = index === 0;
  return (
    <Reveal className={featured ? styles.projectCellFeatured : styles.projectCell} delay={(index % 2) * 80}>
      <Tilt className={styles.projectTilt} max={featured ? 4.5 : 6}>
        <article className={`${styles.projectCard} ${featured ? styles.projectFeatured : ''}`} style={{ '--accent': project.accent }}>
          <div className={styles.projectTopline}>
            <span>Project / 0{index + 1}</span>
            {project.liveUrl && <span className={styles.liveBadge}><span className={styles.liveDot} aria-hidden="true" />Live</span>}
          </div>
          <div className={styles.projectContent}>
            <p className={styles.projectTagline}>{project.tagline}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
          {project.technologies && (
            <div className={styles.projectTech} aria-label={`${project.name} technologies`}>
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          )}
          <ul className={styles.projectHighlights}>
            {project.highlights.map((highlight) => (
              <li key={highlight}><Icon name="check" size={14} /><span>{highlight}</span></li>
            ))}
          </ul>
          <div className={styles.projectActions}>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.projectLiveLink} aria-label={`View live demo of ${project.name}`}>
                View Live Demo <Icon name="arrow" size={15} />
              </a>
            )}
            <a href={project.url} target="_blank" rel="noreferrer" className={styles.projectLink} aria-label={`Open ${project.name} GitHub repository`}>
              <Icon name="github" size={16} /> GitHub
            </a>
          </div>
        </article>
      </Tilt>
    </Reveal>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const progressRef = useRef(null);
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
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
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
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: '-25% 0px -60%', threshold: [0.05, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    const onBreakpoint = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener('change', onBreakpoint);
    return () => desktop.removeEventListener('change', onBreakpoint);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    // Move focus into the menu (its links precede the button in the DOM,
    // so tabbing forward from the button would otherwise skip them).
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
  const liveProjects = portfolio.projects.filter((project) => project.liveUrl);

  return (
    <div className={styles.page} id="top">
      <a className={styles.skipLink} href="#about">Skip to content</a>
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.orbOne} /><span className={styles.orbTwo} /><span className={styles.gridGlow} />
      </div>

      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <div ref={progressRef} className={styles.scrollProgress} aria-hidden="true" />
        <nav className={styles.navbar} aria-label="Primary navigation">
          <a className={styles.brand} href="#top" onClick={closeMenu} aria-label="Saicharan Peddapelli — top of page">
            <span className={styles.brandMark}>{portfolio.initials}</span>
            <span className={styles.brandName}>Saicharan<span>.</span></span>
          </a>
          <div ref={navLinksRef} id="primary-navigation" className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => { setActiveSection(id); closeMenu(); }} className={activeSection === id ? styles.navLinkActive : undefined} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>
            ))}
            <a className={styles.mobileResume} href={resumeUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>View Resume <Icon name="arrow" size={15} /></a>
          </div>
          <div className={styles.navActions}>
            <a className={styles.resumeNav} href={resumeUrl} target="_blank" rel="noreferrer">View Resume <Icon name="arrow" size={14} /></a>
            <button ref={menuButtonRef} type="button" className={styles.menuButton} onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation">
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </nav>
      </header>

      <main>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroInner}>
          <Reveal className={styles.heroKicker}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Portfolio</span>
            <span className={styles.kickerRule} aria-hidden="true" />
            <span>{portfolio.title}</span>
          </Reveal>

          <div className={styles.heroMain}>
            <Reveal className={styles.heroCopy}>
              <p className={styles.eyebrow}>Hello, I&apos;m</p>
              <h1 id="hero-heading">Saicharan<br /><span>Peddapelli.</span></h1>
              <p className={styles.heroLead}>
                Computer Science graduate building responsive web applications and backend APIs with
                {' '}<strong>React</strong>, <strong>FastAPI</strong>, <strong>Django</strong>, and <strong>PostgreSQL</strong> —
                deployed, live, and ready to explore.
              </p>
              <div className={styles.heroButtons}>
                <ButtonLink href={resumeUrl} target="_blank">View Resume</ButtonLink>
                <ButtonLink href="#projects" variant="secondary">View projects</ButtonLink>
                <ButtonLink href={`mailto:${portfolio.email}`} variant="ghost">Let&apos;s connect</ButtonLink>
              </div>
              <dl className={styles.heroStats}>
                <div><dt>Projects</dt><dd>{String(portfolio.projects.length).padStart(2, '0')}</dd></div>
                <div><dt>Live demos</dt><dd>{String(liveProjects.length).padStart(2, '0')}</dd></div>
                <div><dt>Skill areas</dt><dd>{String(portfolio.skills.length).padStart(2, '0')}</dd></div>
              </dl>
            </Reveal>

            <Reveal className={styles.heroVisual} delay={120}>
              <Tilt max={6}>
                <aside className={styles.heroCard} aria-label="Live projects and focus">
                  <div className={styles.cardTopline}>
                    <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
                    <span>Live now</span>
                    <Icon name="spark" size={16} />
                  </div>
                  <div className={styles.monogram} aria-hidden="true">
                    <span className={styles.monogramRing} />
                    <span className={styles.monogramLetters}>{portfolio.initials}</span>
                  </div>
                  <p className={styles.heroCardText}>Responsive experiences, built with attention to the details that matter.</p>
                  <ul className={styles.liveList}>
                    {liveProjects.map((project) => (
                      <li key={project.name}>
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open live demo of ${project.name}`}>
                          <span className={styles.liveDot} aria-hidden="true" />
                          <span>{project.name}</span>
                          <Icon name="arrow" size={14} />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.cardFooter}>
                    <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="Open Saicharan's GitHub"><Icon name="github" size={18} />GitHub</a>
                    <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="Open Saicharan's LinkedIn"><Icon name="linkedin" size={18} />LinkedIn</a>
                  </div>
                </aside>
              </Tilt>
            </Reveal>
          </div>

          <Reveal className={styles.heroBottom}>
            <a href="#about" className={styles.scrollCue}>Scroll to explore <span className={styles.scrollLine} aria-hidden="true" /></a>
            <p>Building for clarity, utility, and a polished user experience.</p>
          </Reveal>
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

      <section className={styles.section} id="about" tabIndex={-1} aria-labelledby="about-title">
        <SectionHeader id="about-title" number="01" eyebrow="About me" title="Thoughtful development, built to feel effortless." />
        <div className={styles.aboutLayout}>
          <Reveal><p className={styles.summary}>{portfolio.summary}</p></Reveal>
          <Reveal className={styles.strengths} delay={100}>
            <p className={styles.miniLabel}>Key strengths</p>
            {portfolio.strengths.map((strength, index) => (
              <div className={styles.strength} key={strength}><span>0{index + 1}</span><p>{strength}</p></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className={styles.section} id="skills" aria-labelledby="skills-title">
        <SectionHeader id="skills-title" number="02" eyebrow="Technical toolkit" title="Tools I use to turn ideas into working products." copy="A focused foundation across programming languages, development tools, and APIs." />
        <div className={styles.skillGrid}>
          {portfolio.skills.map((group, index) => (
            <Reveal key={group.label} delay={(index % 2) * 80}>
              <Tilt max={5} className={styles.skillTilt}>
                <article className={styles.skillCard}>
                  <div className={styles.skillCardHead}>
                    <span className={styles.skillIcon}><Icon name={group.icon} size={20} /></span>
                    <span className={styles.skillIndex}>0{index + 1}</span>
                  </div>
                  <h3>{group.label}</h3>
                  <div className={styles.tags}>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.areasBlock}>
          <p className={styles.areasLabel}>Relevant development areas</p>
          <div className={styles.areaGrid}>
            {portfolio.developmentAreas.map((area) => (
              <article className={styles.areaCard} key={area.label}>
                <h3>{area.label}</h3>
                <p>{area.detail}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className={styles.section} id="projects" aria-labelledby="projects-title">
        <SectionHeader id="projects-title" number="03" eyebrow="Selected projects" title="Work shaped around everyday utility." copy="Five practical applications, from event processing to healthcare and traffic intelligence." />
        <div className={styles.projectGrid}>
          {portfolio.projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className={styles.section} id="experience" aria-labelledby="experience-title">
        <SectionHeader id="experience-title" number="04" eyebrow="Hands-on experience" title="Practical work, built around useful interactions." />
        <Reveal className={styles.sourceNote}>
          <Icon name="spark" size={20} />
          <div>
            <h3>Project experience</h3>
            <p>Built practical web applications and backend APIs focused on responsive design, budgeting, CRUD operations, and clean user interaction.</p>
          </div>
          <a href="#projects" aria-label="Explore selected projects"><Icon name="arrow" size={18} /></a>
        </Reveal>
        <Reveal className={`${styles.sourceNote} ${styles.sourceNoteSpaced}`} delay={80}>
          <Icon name="globe" size={20} />
          <div>
            <h3>Professional focus</h3>
            <p>{portfolio.focus}</p>
          </div>
          <a href="#contact" aria-label="Start a conversation about a role"><Icon name="arrow" size={18} /></a>
        </Reveal>
      </section>

      <section className={styles.section} id="education" aria-labelledby="education-title">
        <SectionHeader id="education-title" number="05" eyebrow="Education" title="Academic foundations." />
        <Reveal className={styles.timeline}>
          {portfolio.education.map((item) => (
            <article className={styles.timelineItem} key={item.institution}>
              <span className={styles.timelineDot} aria-hidden="true" />
              <div><h3>{item.institution}</h3><p>{item.detail}</p></div>
              {item.dates && <span className={styles.dates}>{item.dates}</span>}
            </article>
          ))}
        </Reveal>
      </section>

      <section className={styles.section} id="achievements" aria-labelledby="achievements-title">
        <SectionHeader id="achievements-title" number="06" eyebrow="Certifications & achievements" title="Credentials earned." />
        <Reveal className={styles.certificateGrid}>
          {portfolio.certifications.map((certificate) => (
            <article className={styles.certificateCard} key={certificate.certificateId}>
              <div className={styles.certificateTopline}>
                <span><Icon name="spark" size={16} /> Certification</span>
                <strong>{certificate.category}</strong>
              </div>
              <h3>{certificate.name}</h3>
              <dl className={styles.certificateDetails}>
                <div><dt>Issued</dt><dd>{certificate.issued}</dd></div>
                <div><dt>Score</dt><dd>{certificate.score}</dd></div>
                <div><dt>Certificate ID</dt><dd>{certificate.certificateId}</dd></div>
              </dl>
              <div className={styles.certificateActions}>
                <ButtonLink href={certificate.file} variant="secondary" target="_blank">View certificate</ButtonLink>
                <ButtonLink href={certificate.file} variant="resume" download="Saicharan-Peddapelli-Machine-Learning-Foundation-Certificate.pdf">Download PDF</ButtonLink>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <section className={styles.resumeSection} id="resume" aria-labelledby="resume-title">
        <Reveal className={styles.resumePanel}>
          <div>
            <p className={styles.eyebrow}>Résumé</p>
            <h2 id="resume-title">A closer look at my background.</h2>
            <p>View the résumé or save a copy for later.</p>
          </div>
          <div className={styles.resumeActions}>
            <ButtonLink href={resumeUrl} variant="secondary" target="_blank">View Resume</ButtonLink>
            <ButtonLink href={resumeUrl} variant="resume" download="Saicharan_Peddapelli_Resume.pdf">Download PDF</ButtonLink>
          </div>
        </Reveal>
      </section>

      <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
        <Reveal className={styles.contactHeading}>
          <p className={styles.eyebrow}>07 · Contact</p>
          <h2 id="contact-title">Let&apos;s start a conversation<span>.</span></h2>
          <p>Have an opportunity or idea in mind? I&apos;d be glad to hear from you.</p>
          <a className={styles.contactEmail} href={`mailto:${portfolio.email}`}>{portfolio.email}<Icon name="arrow" size={18} /></a>
        </Reveal>
        <div className={styles.contactGrid}>
          {[
            { label: 'Email', icon: 'mail', value: portfolio.email, href: `mailto:${portfolio.email}` },
            { label: 'Phone', icon: 'phone', value: portfolio.phone, href: `tel:${portfolio.phone}` },
            { label: 'GitHub', icon: 'github', value: 'saicharan-cmd', href: portfolio.github, external: true },
            { label: 'LinkedIn', icon: 'linkedin', value: 'saicharan-peddapelli', href: portfolio.linkedin, external: true }
          ].map((item, index) => (
            <Reveal key={item.label} delay={(index % 2) * 80}>
              <a
                href={item.href}
                className={styles.contactCard}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={`${item.label}: ${item.value}`}
              >
                <span><Icon name={item.icon} size={19} /> {item.label}</span>
                <strong>{item.value.includes('@') ? <>{item.value.split('@')[0]}@<wbr />{item.value.split('@')[1]}</> : item.value}</strong>
                <Icon name="arrow" size={18} />
              </a>
            </Reveal>
          ))}
        </div>
      </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#top" aria-label="Back to the top">
          <span className={styles.brandMark}>{portfolio.initials}</span>
          <span className={styles.brandName}>Saicharan<span>.</span></span>
        </a>
        <p>Designed around the details in Saicharan Peddapelli&apos;s résumé.</p>
        <a href="#top" className={styles.toTop}>Back to top <Icon name="arrow" size={15} /></a>
      </footer>

      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
