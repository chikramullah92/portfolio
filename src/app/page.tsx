'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Globe,
  ExternalLink,
  Code,
  Layers,
  Smartphone,
  ArrowRight,
  MessageCircle,
  X,
  Send,
  CheckCircle,
  Calendar,
  User,
  Sparkles,
  Loader2,
  Menu,
  Award,
  Briefcase,
  GraduationCap,
  ChevronRight,
  ChevronLeft,
  Copy,
  Check,
  Cpu,
  ShieldCheck,
  ArrowUpRight,
  MapPin,
  Phone,
  ArrowUp,
} from 'lucide-react';
import {
  PROJECTS,
  EXPERIENCE_HISTORY,
  SKILL_CATEGORIES,
  FOCUS_SPECIALTIES,
  HERO_METRICS,
  GLOBAL_MARKETS,
  ENGINEERING_PRINCIPLES,
  type Project,
  type ProjectLiveLink,
  type SkillCategory,
} from '@/data/portfolio';

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const PlayStoreIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M3.609 1.814L13.792 12 3.61 22.186a2.44 2.44 0 0 1-.61-1.636V3.45c0-.623.226-1.196.609-1.636zm11.242 11.244L17.75 14.7 5.253 21.921l9.598-8.863zm0-2.116L5.253 2.079l12.497 7.22-2.899 1.643zm2.233 1.267l3.655 2.11a1.233 1.233 0 0 0 0-2.138l-3.655-2.11-1.393 1.069 1.393 1.069z" />
  </svg>
);

const AppleIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.9.04-2.02.6-2.66 1.34-.56.65-.96 1.7-0.83 2.73 1.01.08 2.04-.51 2.57-1.2" />
  </svg>
);

const PakistanFlag = ({ width = 15, height = 10 }: { width?: number; height?: number }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 16 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ borderRadius: '2px', display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    aria-label="Pakistan flag"
  >
    <rect width="16" height="11" fill="#01411C" rx="1.5" />
    <rect width="4" height="11" fill="#FFFFFF" />
    <circle cx="10" cy="5.5" r="3" fill="#FFFFFF" />
    <circle cx="10.8" cy="5" r="2.6" fill="#01411C" />
    <polygon
      points="11.2,3.3 11.7,4.4 12.8,4.4 11.9,5.1 12.3,6.2 11.2,5.5 10.2,6.2 10.6,5.1 9.7,4.4 10.8,4.4"
      fill="#FFFFFF"
    />
  </svg>
);

const renderSkillIcon = (iconName: SkillCategory['iconName']) => {
  switch (iconName) {
    case 'smartphone':
      return <Smartphone size={17} />;
    case 'layers':
      return <Layers size={17} />;
    case 'globe':
      return <Globe size={17} />;
    case 'cpu':
      return <Cpu size={17} />;
  }
};

const SPOTLIGHT_PROJECTS = [PROJECTS[0], PROJECTS[2], PROJECTS[1], PROJECTS[3]];

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Competencies', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'mobile' | 'web' | 'desktop'>('all');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [spotlightPaused, setSpotlightPaused] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Rotating hero focus specialty
  useEffect(() => {
    const id = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % FOCUS_SPECIALTIES.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  // Gentle auto-cycle for hero spotlight
  useEffect(() => {
    if (spotlightPaused) return;
    const id = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % SPOTLIGHT_PROJECTS.length);
    }, 5500);
    return () => clearInterval(id);
  }, [spotlightPaused]);

  // Navbar scroll detection
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 36;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation for modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCertificate(null);
      }
      if (!selectedProject) return;
      if (e.key === 'ArrowRight' && selectedProject.gallery.length > 1) {
        setActiveGalleryIndex((prev) => (prev + 1) % selectedProject.gallery.length);
      }
      if (e.key === 'ArrowLeft' && selectedProject.gallery.length > 1) {
        setActiveGalleryIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  // Lock body scroll when modal or certificate is open
  useEffect(() => {
    if (selectedProject || selectedCertificate) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow || 'unset';
      };
    }
  }, [selectedProject, selectedCertificate]);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setActiveGalleryIndex(0);
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please complete all required fields.');
      setFormStatus('error');
      return;
    }

    setFormStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/chikramullah92@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || 'Portfolio Direct Note - Ikram Ullah',
          message: trimmedMessage,
          _replyto: trimmedEmail,
          _subject: trimmedSubject
            ? `Portfolio Direct Note: ${trimmedSubject}`
            : `New Portfolio Direct Note from ${trimmedName}`,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      });

      const data = await response.json().catch(() => null);
      const isDelivered = response.ok && (data?.success === 'true' || data?.success === true);

      if (isDelivered) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus('error');
        setErrorMessage(
          data?.message ||
            'Could not deliver your message right now. Please try again or email chikramullah92@gmail.com directly.'
        );
      }
    } catch {
      setFormStatus('error');
      setErrorMessage(
        'Network error while sending your message. Please try again or email chikramullah92@gmail.com directly.'
      );
    }
  };

  const activeSpotlight = SPOTLIGHT_PROJECTS[spotlightIndex];
  const filteredProjects = PROJECTS.filter((p) => activeCategory === 'all' || p.category === activeCategory);

  const filterTabs = [
    { id: 'all' as const, label: 'All Work', count: PROJECTS.length },
    { id: 'mobile' as const, label: 'Mobile Apps', count: PROJECTS.filter((p) => p.category === 'mobile').length },
    { id: 'web' as const, label: 'Web & Cloud', count: PROJECTS.filter((p) => p.category === 'web').length },
    { id: 'desktop' as const, label: 'Desktop Systems', count: PROJECTS.filter((p) => p.category === 'desktop').length },
  ];

  return (
    <>
      {/* Floating Editorial Navigation */}
      <header className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}>
        <nav className="navbar-pill" aria-label="Main navigation">
          <a href="#" className="nav-logo">
            <div className="nav-logo-frame">
              <img src="/logo-only.webp" alt="Ikram Ullah Monogram" className="nav-logo-img" />
            </div>
            <div className="nav-brand-text">
              <span className="nav-brand-title">Ikram Ullah</span>
              <span className="nav-brand-subtitle">Cross-Platform Architect</span>
            </div>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-right">
            <a
              href="https://wa.me/923347471920?text=Hello%20Ikram,%20I%20reviewed%20your%20portfolio..."
              target="_blank"
              rel="noopener noreferrer"
              className="nav-phone-pill"
              title="WhatsApp: +92 334 7471920"
            >
              <Phone size={13} />
              <PakistanFlag width={14} height={9} />
              <span>+92 334 7471920</span>
            </a>

            <a href="#contact" className="btn btn-primary nav-cta-btn">
              Let&apos;s Talk
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="mobile-menu-toggle"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mobile-drawer"
          >
            <div className="mobile-drawer-links">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="mobile-drawer-link">
                Home
              </a>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mobile-drawer-link"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/923347471920?text=Hello%20Ikram,%20I%20reviewed%20your%20portfolio..."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sage"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <MessageCircle size={16} />
              <PakistanFlag width={15} height={10} />
              +92 334 7471920
            </a>

            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn btn-primary"
            >
              Let&apos;s Talk Directly
              <ArrowUpRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* =======================================================
            HERO SECTION — Editorial Split + Interactive Spotlight
           ======================================================= */}
        <section className="hero-section">
          <div className="bg-dot-grid" aria-hidden="true" />

          <div className="container">
            <div className="hero-grid">
              {/* Left Narrative Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="status-pill">
                  <span className="pulse-dot" />
                  <span>Lead Flutter Developer &amp; Cross-Platform System Architect</span>
                </div>

                <h1 className="hero-heading">
                  Crafting{' '}
                  <span className="serif-italic">resilient</span>{' '}
                  software across mobile, web &amp; desktop.
                </h1>

                <div className="hero-focus-row">
                  <span className="hero-focus-prefix">Focus //</span>
                  <div className="hero-focus-chip">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={focusIndex}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.28 }}
                      >
                        {FOCUS_SPECIALTIES[focusIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                <p className="hero-bio">
                  Hi, I&apos;m <strong>Ikram Ullah</strong> — a Lead Application Developer with{' '}
                  <strong>8+ years</strong> of experience architecting scalable ecosystems. Currently leading mobile
                  engineering at <strong>dZONE Solutions</strong> and shipping production software serving{' '}
                  <strong>1M+ global users</strong> across Saudi Arabia, Malaysia, the UK, Australia, and the US.
                </p>

                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary">
                    Explore Selected Work
                    <ArrowRight size={16} />
                  </a>
                  <a href="#experience" className="btn btn-secondary">
                    <Briefcase size={15} />
                    Experience &amp; Award
                  </a>
                  <a
                    href="https://wa.me/923347471920?text=Hello%20Ikram,%20I%20reviewed%20your%20portfolio..."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sage"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </motion.div>

              {/* Right Interactive Featured Work Spotlight */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight-card"
                onMouseEnter={() => setSpotlightPaused(true)}
                onMouseLeave={() => setSpotlightPaused(false)}
              >
                <div className="spotlight-tabs" role="tablist" aria-label="Featured projects preview">
                  {SPOTLIGHT_PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.title}
                      type="button"
                      role="tab"
                      aria-selected={spotlightIndex === idx}
                      onClick={() => setSpotlightIndex(idx)}
                      className={`spotlight-tab ${spotlightIndex === idx ? 'active' : ''}`}
                    >
                      {proj.shortTitle}
                    </button>
                  ))}
                </div>

                <div
                  className="spotlight-stage"
                  onClick={() => openProjectModal(activeSpotlight)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openProjectModal(activeSpotlight);
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpotlight.title}
                      initial={{ opacity: 0, scale: 0.96, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -10 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                      }}
                    >
                      {activeSpotlight.frameType === 'phone' ? (
                        <>
                          {activeSpotlight.gallery[1] && (
                            <div className="spotlight-phone-peek left" aria-hidden="true">
                              <img src={activeSpotlight.gallery[1]} alt="" />
                            </div>
                          )}
                          <div className="spotlight-phone-frame">
                            <img src={activeSpotlight.primaryImg} alt={activeSpotlight.title} />
                          </div>
                          {activeSpotlight.gallery[2] && (
                            <div className="spotlight-phone-peek right" aria-hidden="true">
                              <img src={activeSpotlight.gallery[2]} alt="" />
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="spotlight-browser-frame">
                          <div className="browser-chrome">
                            <span className="browser-dot" />
                            <span className="browser-dot" />
                            <span className="browser-dot" />
                            <span className="browser-url-bar">{activeSpotlight.platform}</span>
                          </div>
                          <img
                            src={activeSpotlight.primaryImg}
                            alt={activeSpotlight.title}
                            className="spotlight-browser-img"
                          />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <span className="spotlight-floating-pill">
                    <Sparkles size={13} style={{ color: 'var(--accent)' }} />
                    {activeSpotlight.highlightMetric}
                  </span>
                </div>

                <div className="spotlight-footer">
                  <div>
                    <div className="spotlight-meta">
                      {activeSpotlight.market} · {activeSpotlight.platform}
                    </div>
                    <div className="spotlight-title">{activeSpotlight.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openProjectModal(activeSpotlight)}
                    className="spotlight-open-btn"
                    aria-label={`Inspect ${activeSpotlight.title} case study`}
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Architectural Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="hero-metrics-bar"
            >
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="metric-cell">
                  <span className="metric-value">{metric.value}</span>
                  <span className="metric-label">{metric.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Markets Delivered Strip */}
            <div className="markets-strip">
              <span className="markets-label">Delivered across //</span>
              {GLOBAL_MARKETS.map((market) => (
                <span key={market} className="market-chip">
                  {market}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================
            ABOUT SECTION — Editorial Bento Grid
           ======================================================= */}
        <section id="about" className="section-tinted">
          <div className="container">
            <div className="editorial-header">
              <div>
                <span className="eyebrow-tag">
                  <User size={13} /> 01 / Profile Overview
                </span>
                <h2 className="section-title">
                  Architecting enterprise{' '}
                  <span className="serif-italic">software systems</span>{' '}
                  built to last.
                </h2>
              </div>
              <p className="section-lead">
                Pairing disciplined system architecture with clean, reactive interfaces to solve complex real-world
                product challenges across five international markets.
              </p>
            </div>

            <div className="bento-grid">
              {/* Narrative Bento Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55 }}
                className="surface-card about-bio-card"
              >
                <div>
                  <h3>Lead Developer &amp; Technical Mentor</h3>
                  <p>
                    With over 8 years in modern software engineering, I specialize in architecting scalable
                    client-facing applications and mentoring engineering teams toward clean, maintainable codebases. My
                    day-to-day craft centers on predictable state management (<strong>Riverpod, BLoC, GetX</strong>),
                    modular feature-first design, and resilient cloud integrations.
                  </p>
                  <p>
                    I have delivered mission-critical products across diverse international domains — spanning motor
                    insurance and telehealth in Saudi Arabia, on-demand service marketplaces in Malaysia, HMRC-compliant
                    charity payment engines in the UK, fintech apps in Australia, and low-level BLE hardware telemetry
                    in the United States.
                  </p>
                </div>

                <div className="about-meta-row">
                  <div className="about-meta-tile">
                    <div className="meta-kicker">Base &amp; Availability</div>
                    <div className="meta-value">
                      <MapPin size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      Lahore, PK · Global Remote
                    </div>
                  </div>
                  <div className="about-meta-tile">
                    <div className="meta-kicker">Education</div>
                    <div className="meta-value">
                      <GraduationCap size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      BS Computer Science (UOL)
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Engineering Principles + Award Banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="about-right-stack"
              >
                <div className="surface-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShieldCheck size={17} style={{ color: 'var(--accent)' }} />
                    <h3 style={{ fontSize: '1.02rem' }}>Engineering Principles</h3>
                  </div>

                  <ul className="principles-list">
                    {ENGINEERING_PRINCIPLES.map((item) => (
                      <li key={item.num} className="principle-row">
                        <span className="principle-num">{item.num}</span>
                        <div>
                          <div className="principle-title">{item.title}</div>
                          <div className="principle-desc">{item.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate('/certificate-dzone-2025.webp')}
                  className="award-mini-banner"
                  style={{ textAlign: 'left', width: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: 'rgba(166, 117, 54, 0.16)',
                        color: 'var(--gold)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Award size={18} />
                    </div>
                    <div>
                      <div className="award-kicker">Best Achievement 2025</div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
                        dZONE Solutions Recognition
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>
                        Click to inspect verified certificate
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =======================================================
            COMPETENCIES SECTION — 2x2 Architectural Matrix
           ======================================================= */}
        <section id="skills">
          <div className="container">
            <div className="editorial-header">
              <div>
                <span className="eyebrow-tag">
                  <Code size={13} /> 02 / Technical Stack
                </span>
                <h2 className="section-title">
                  Core competencies &amp;{' '}
                  <span className="serif-italic">architecture toolkit.</span>
                </h2>
              </div>
              <p className="section-lead">
                Hands-on production mastery across mobile, full-stack web, native desktop licensing, and low-level
                hardware communication.
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="skill-card"
                >
                  <div className="skill-card-top">
                    <div className="skill-icon-box">{renderSkillIcon(cat.iconName)}</div>
                    <span className="skill-index">{cat.id}</span>
                  </div>

                  <h3 className="skill-card-title">{cat.title}</h3>
                  <p className="skill-card-desc">{cat.desc}</p>

                  <div className="pill-group">
                    {cat.skills.map((skill, sIdx) => (
                      <span key={skill} className={`pill-tag ${sIdx < 2 ? 'primary' : ''}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================
            EXPERIENCE SECTION — Two-Column Editorial Career Ledger
           ======================================================= */}
        <section id="experience" className="section-tinted">
          <div className="container">
            <div className="editorial-header">
              <div>
                <span className="eyebrow-tag">
                  <Briefcase size={13} /> 03 / Career Milestones
                </span>
                <h2 className="section-title">
                  Professional{' '}
                  <span className="serif-italic">experience &amp; leadership.</span>
                </h2>
              </div>
              <p className="section-lead">
                A progressive track record from native Android foundations to leading multi-market cross-platform
                engineering teams.
              </p>
            </div>

            <div className="experience-list">
              {EXPERIENCE_HISTORY.map((exp, idx) => (
                <motion.article
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`exp-row ${idx === 0 ? 'current' : ''}`}
                >
                  <div className="exp-aside">
                    <span className="exp-period-pill">
                      {idx === 0 && (
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            background: '#7AE5AA',
                            display: 'inline-block',
                          }}
                        />
                      )}
                      {exp.period}
                    </span>
                    <div className="exp-company">{exp.company}</div>
                    <div className="exp-location">
                      <MapPin size={13} />
                      {exp.location}
                    </div>
                  </div>

                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-desc">{exp.description}</p>

                    <ul className="exp-achievements">
                      {exp.achievements.map((ach) => (
                        <li key={ach}>
                          <span className="exp-bullet" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.hasAward && (
                      <div className="award-spotlight">
                        <div>
                          <div className="award-kicker">
                            <Award size={14} /> Official Recognition · {exp.awardDate}
                          </div>
                          <div className="award-heading">{exp.awardTitle}</div>
                          {exp.awardCitation && <div className="award-quote">&ldquo;{exp.awardCitation}&rdquo;</div>}
                          <div className="award-meta">
                            Awarded to <strong>{exp.awardRecipient}</strong> by Director{' '}
                            <strong>{exp.awardSigner}</strong>
                          </div>
                        </div>

                        {exp.awardImage && (
                          <button
                            type="button"
                            onClick={() => setSelectedCertificate(exp.awardImage || null)}
                            className="award-thumb-btn"
                            aria-label="Enlarge verified dZONE Solutions certificate"
                          >
                            <img src={exp.awardImage} alt={exp.awardTitle} />
                            <span className="award-thumb-overlay">
                              <Sparkles size={12} /> View Certificate
                            </span>
                          </button>
                        )}
                      </div>
                    )}

                    <div className="pill-group">
                      {exp.skills.map((skill) => (
                        <span key={skill} className="pill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================
            PROJECTS SHOWCASE — Framed Device & Browser Staging
           ======================================================= */}
        <section id="work">
          <div className="container">
            <div className="editorial-header">
              <div>
                <span className="eyebrow-tag">
                  <Layers size={13} /> 04 / Selected Work
                </span>
                <h2 className="section-title">
                  Flagship{' '}
                  <span className="serif-italic">production deliveries.</span>
                </h2>
              </div>
              <p className="section-lead">
                Explore mobile applications, full-stack cloud platforms, and desktop systems. Click any project to
                inspect screenshots, architecture, and impact.
              </p>
            </div>

            {/* Animated Segmented Filter Bar */}
            <div className="filter-bar" role="tablist" aria-label="Filter projects by platform">
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`filter-tab ${isActive ? 'active' : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterPill"
                        className="filter-tab-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span>{tab.label}</span>
                    <span className="filter-count">{tab.count}</span>
                  </button>
                );
              })}
            </div>

            {/* Projects Grid */}
            <motion.div layout className="projects-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.article
                    layout
                    key={project.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.32 }}
                    className="project-card"
                    onClick={() => openProjectModal(project)}
                  >
                    {/* Curated Warm Sandstone Device Stage */}
                    <div className="project-stage">
                      <div className="project-stage-badges">
                        <span className="stage-badge">{project.market}</span>
                        {project.gallery.length > 1 && (
                          <span className="stage-badge-screens">{project.gallery.length} Screens</span>
                        )}
                      </div>

                      {project.frameType === 'phone' ? (
                        <div className="card-phone-wrap">
                          {project.gallery[1] && (
                            <div className="card-phone-back" aria-hidden="true">
                              <img src={project.gallery[1]} alt="" loading="lazy" />
                            </div>
                          )}
                          <div className="card-phone-main">
                            <img src={project.primaryImg} alt={project.title} loading="lazy" />
                          </div>
                        </div>
                      ) : project.frameType === 'browser' ? (
                        <div className="card-browser-frame">
                          <div className="browser-chrome">
                            <span className="browser-dot" />
                            <span className="browser-dot" />
                            <span className="browser-dot" />
                            <span className="browser-url-bar">{project.platform}</span>
                          </div>
                          <img
                            src={project.primaryImg}
                            alt={project.title}
                            className="card-browser-img"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="card-landscape-frame">
                          <img src={project.primaryImg} alt={project.title} loading="lazy" />
                        </div>
                      )}
                    </div>

                    {/* Card Details */}
                    <div className="project-body">
                      <div className="project-kicker-row">
                        <span className="project-role">{project.role}</span>
                        <span className="project-metric-pill">{project.highlightMetric}</span>
                      </div>

                      <h3 className="project-title">
                        <span>{project.title}</span>
                        <span className="project-title-arrow" aria-hidden="true">
                          <ArrowUpRight size={16} />
                        </span>
                      </h3>

                      <p className="project-desc">{project.desc}</p>

                      <div className="pill-group">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span key={tech} className="pill-tag">
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="pill-tag primary">+{project.tech.length - 4} more</span>
                        )}
                      </div>

                      <div className="project-footer">
                        <div className="store-badges">
                          {project.liveLinks.map((link, lIdx) => {
                            if (link.type === 'playstore') {
                              return (
                                <span key={lIdx} className="store-badge play">
                                  <PlayStoreIcon size={12} /> Play Store
                                </span>
                              );
                            }
                            if (link.type === 'appstore') {
                              return (
                                <span key={lIdx} className="store-badge">
                                  <AppleIcon size={12} /> App Store
                                </span>
                              );
                            }
                            if (link.type === 'web') {
                              return (
                                <span key={lIdx} className="store-badge web">
                                  <Globe size={12} /> Live Web
                                </span>
                              );
                            }
                            return (
                              <span key={lIdx} className="store-badge">
                                {project.platform}
                              </span>
                            );
                          })}
                        </div>

                        <span className="inspect-link">
                          Case Study <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* =======================================================
            CONTACT SECTION — Warm Espresso Anchor + Ivory Form
           ======================================================= */}
        <section id="contact" style={{ paddingTop: '2.5rem' }}>
          <div className="container">
            <div className="contact-shell">
              {/* Left Direct Info Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="contact-eyebrow">
                  <Sparkles size={13} /> Available for High-Impact Roles
                </span>

                <h2 className="contact-heading">
                  Let&apos;s build something{' '}
                  <span className="serif-italic-light">exceptional</span>{' '}
                  together.
                </h2>

                <p className="contact-lead">
                  Open to senior engineering leadership positions, cross-platform architecture consulting, and
                  enterprise Flutter / Next.js product builds. Reach out directly or send an inquiry.
                </p>

                <div className="contact-channels">
                  {/* Email */}
                  <div className="contact-channel-card">
                    <div className="contact-icon-wrap">
                      <Mail size={19} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="contact-channel-label">Direct Email</div>
                      <a href="mailto:reply2ikramullah@gmail.com" className="contact-channel-value">
                        reply2ikramullah@gmail.com
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('reply2ikramullah@gmail.com', 'email')}
                      className="copy-pill-btn"
                    >
                      {copiedEmail ? <Check size={13} style={{ color: '#6EE7A8' }} /> : <Copy size={13} />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  {/* WhatsApp */}
                  <div className="contact-channel-card">
                    <div className="contact-icon-wrap wa">
                      <MessageCircle size={19} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="contact-channel-label">WhatsApp / Phone</div>
                      <a
                        href="https://wa.me/923347471920?text=Hello%20Ikram,%20I%20reviewed%20your%20portfolio..."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-channel-value"
                      >
                        <PakistanFlag width={15} height={10} />
                        +92 334 7471920
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('+92 334 7471920', 'phone')}
                      className="copy-pill-btn"
                    >
                      {copiedPhone ? <Check size={13} style={{ color: '#6EE7A8' }} /> : <Copy size={13} />}
                      {copiedPhone ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/ikram-ullah-7b582a1a9/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel-card"
                  >
                    <div className="contact-icon-wrap">
                      <LinkedinIcon size={19} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="contact-channel-label">Professional Network</div>
                      <div className="contact-channel-value">linkedin.com/in/ikram-ullah-7b582a1a9</div>
                    </div>
                    <ArrowUpRight size={18} style={{ color: 'var(--ink-on-dark-muted)', flexShrink: 0 }} />
                  </a>
                </div>
              </motion.div>

              {/* Right Ivory Inquiry Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="contact-form-card"
              >
                <AnimatePresence mode="wait">
                  {formStatus === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      style={{ textAlign: 'center', padding: '2.5rem 1rem' }}
                    >
                      <div
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          background: 'var(--sage-soft)',
                          border: '1px solid var(--sage-border)',
                          color: 'var(--sage)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto 1.25rem',
                        }}
                      >
                        <CheckCircle size={28} />
                      </div>
                      <h3 style={{ fontSize: '1.45rem', marginBottom: '0.6rem' }}>Message Dispatched</h3>
                      <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem', marginBottom: '1.75rem' }}>
                        Thank you for reaching out. Ikram has received your inquiry and will reply directly to your
                        email shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormStatus('idle')}
                        className="btn btn-secondary btn-sm"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleContactSubmit} className="form-grid">
                      <div style={{ marginBottom: '0.15rem' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.15rem' }}>Send a direct note</h3>
                        <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                          Usually responds within a few hours.
                        </p>
                      </div>

                      <div className="form-row-2">
                        <div>
                          <label htmlFor="contact-name" className="form-label">
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            className="form-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="form-label">
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@company.com"
                            className="form-input"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-subject" className="form-label">
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Lead Role / Architecture Consultation / Project Build"
                          className="form-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="form-label">
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell me about your product, requirements, or roadmap..."
                          className="form-textarea"
                        />
                      </div>

                      {formStatus === 'error' && (
                        <p style={{ color: '#B42318', fontSize: '0.82rem', fontWeight: 500, lineHeight: 1.5 }}>
                          {errorMessage || 'An error occurred. Please try again.'}{' '}
                          <a
                            href={`mailto:chikramullah92@gmail.com?subject=${encodeURIComponent(
                              formData.subject || 'Portfolio Direct Note'
                            )}&body=${encodeURIComponent(formData.message)}`}
                            style={{ textDecoration: 'underline', fontWeight: 600 }}
                          >
                            Open email client
                          </a>
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={formStatus === 'loading'}
                        className="btn btn-primary"
                        style={{ width: '100%', padding: '0.9rem' }}
                      >
                        {formStatus === 'loading' ? (
                          <>
                            <Loader2 size={17} style={{ animation: 'spin 1s linear infinite' }} />
                            Transmitting Message...
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            Send Message
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* =======================================================
          PROJECT CASE STUDY MODAL — Interactive Gallery
         ======================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.94, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 18, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-card"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="modal-close-btn"
                aria-label="Close case study"
              >
                <X size={19} />
              </button>

              {/* Main Gallery View */}
              <div className="modal-gallery-stage">
                <img
                  src={selectedProject.gallery[activeGalleryIndex] || selectedProject.primaryImg}
                  alt={`${selectedProject.title} screenshot ${activeGalleryIndex + 1}`}
                  className="modal-main-img"
                />

                {selectedProject.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveGalleryIndex(
                          (prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length
                        );
                      }}
                      className="modal-nav-arrow prev"
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeft size={19} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveGalleryIndex((prev) => (prev + 1) % selectedProject.gallery.length);
                      }}
                      className="modal-nav-arrow next"
                      aria-label="Next screenshot"
                    >
                      <ChevronRight size={19} />
                    </button>
                    <span className="modal-counter-pill">
                      {activeGalleryIndex + 1} / {selectedProject.gallery.length}
                    </span>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {selectedProject.gallery.length > 1 && (
                <div className="gallery-thumbs">
                  {selectedProject.gallery.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setActiveGalleryIndex(idx)}
                      className={`gallery-thumb-btn ${activeGalleryIndex === idx ? 'active' : ''}`}
                      aria-label={`View screenshot ${idx + 1}`}
                    >
                      <img src={imgUrl} alt="" />
                    </button>
                  ))}
                </div>
              )}

              {/* Modal Body */}
              <div className="modal-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                  <span className="stage-badge">{selectedProject.market}</span>
                  <span className="pill-tag primary">{selectedProject.platform}</span>
                  <span className="project-metric-pill">{selectedProject.highlightMetric}</span>
                </div>

                <h2 style={{ fontSize: 'clamp(1.3rem, 2.3vw, 1.7rem)' }}>{selectedProject.title}</h2>

                <div className="modal-meta-strip">
                  <div>
                    <div className="meta-kicker">Engineering Role</div>
                    <div className="meta-value">
                      <User size={14} style={{ color: 'var(--accent)' }} />
                      {selectedProject.role}
                    </div>
                  </div>
                  <div>
                    <div className="meta-kicker">Engagement</div>
                    <div className="meta-value">
                      <Calendar size={14} style={{ color: 'var(--accent)' }} />
                      {selectedProject.timeline}
                    </div>
                  </div>
                  <div>
                    <div className="meta-kicker">Primary Market</div>
                    <div className="meta-value">
                      <Globe size={14} style={{ color: 'var(--accent)' }} />
                      {selectedProject.market}
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '1.4rem' }}>
                  <div className="meta-kicker" style={{ marginBottom: '0.4rem' }}>
                    System Overview
                  </div>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    {selectedProject.desc}
                  </p>
                </div>

                <div className="modal-section-grid">
                  <div className="modal-callout">
                    <div className="meta-kicker" style={{ marginBottom: '0.45rem' }}>
                      Architecture &amp; Challenges
                    </div>
                    <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                      {selectedProject.challenges}
                    </p>
                  </div>

                  <div className="modal-callout impact">
                    <div className="meta-kicker" style={{ color: 'var(--sage)', marginBottom: '0.45rem' }}>
                      Results &amp; Impact
                    </div>
                    <p style={{ color: 'var(--ink-primary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                      {selectedProject.results}
                    </p>
                  </div>
                </div>

                <div style={{ marginBottom: '1.85rem' }}>
                  <div className="meta-kicker" style={{ marginBottom: '0.6rem' }}>
                    Technologies &amp; Libraries
                  </div>
                  <div className="pill-group">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="pill-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="btn btn-secondary"
                  >
                    Close
                  </button>

                  {selectedProject.liveLinks.map((link: ProjectLiveLink, lIdx: number) => {
                    const isInternal = link.url.startsWith('#');
                    return (
                      <a
                        key={lIdx}
                        href={link.url}
                        target={isInternal ? '_self' : '_blank'}
                        rel={isInternal ? undefined : 'noopener noreferrer'}
                        className="btn btn-primary"
                        style={{ flex: 1, minWidth: 165 }}
                        onClick={() => {
                          if (isInternal) setSelectedProject(null);
                        }}
                      >
                        {link.type === 'playstore' && <PlayStoreIcon size={15} />}
                        {link.type === 'appstore' && <AppleIcon size={15} />}
                        {link.type === 'web' && <Globe size={15} />}
                        <span>{link.label}</span>
                        {!isInternal && <ExternalLink size={14} />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =======================================================
          CERTIFICATE LIGHTBOX
         ======================================================= */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="modal-overlay"
            style={{ zIndex: 1100 }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 15, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-card"
              style={{ maxWidth: 920 }}
            >
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="modal-close-btn"
                aria-label="Close certificate"
              >
                <X size={19} />
              </button>

              <div style={{ background: '#FFFFFF', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <img
                  src={selectedCertificate}
                  alt="Certificate of Achievement - dZONE Solutions"
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '72vh', objectFit: 'contain' }}
                />
              </div>

              <div
                style={{
                  padding: '1.35rem 1.75rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'var(--bg-surface)',
                  borderTop: '1px solid var(--border-subtle)',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Award size={18} style={{ color: 'var(--gold)' }} />
                    dZONE Solutions — Best Achievement 2025
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                    Presented to <strong>Mr. Ch. Ikram Ullah</strong> by Director <strong>Zeeshan Sharif</strong> on 23
                    July, 2025
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
                  <a
                    href={selectedCertificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    Open Original <ExternalLink size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    className="btn btn-primary btn-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =======================================================
          MINIMAL EDITORIAL FOOTER
         ======================================================= */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className="nav-logo-frame" style={{ width: 34, height: 34 }}>
              <img src="/logo-only.webp" alt="IU" className="nav-logo-img" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Ikram Ullah</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                &copy; {new Date().getFullYear()} &middot; Cross-Platform Mobile Developer, Mobile Design &amp; System Architecture
              </div>
            </div>
          </div>

          <div className="footer-socials">
            <a href="mailto:reply2ikramullah@gmail.com" className="social-circle" title="Email Ikram Ullah">
              <Mail size={17} />
            </a>
            <a
              href="https://wa.me/923347471920"
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle"
              title="WhatsApp: +92 334 7471920"
            >
              <MessageCircle size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/ikram-ullah-7b582a1a9/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle"
              title="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
            <a href="#" className="social-circle" title="Back to top" aria-label="Back to top">
              <ArrowUp size={17} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
