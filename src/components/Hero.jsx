import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  Download,
  Github,
  Mail,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

function useTypingRotator(words, typingSpeed = 75, deletingSpeed = 42, pauseMs = 1750) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setText(words[0] || '');
      return undefined;
    }

    const current = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

export function Hero() {
  const typedRole = useTypingRotator(PROFILE.typingRoles);
  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);
  const [localPhotoUrl, setLocalPhotoUrl] = useState(null);

  const activePhotoUrl = localPhotoUrl || PROFILE.profilePhotoUrl;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  useEffect(() => {
    return () => {
      if (localPhotoUrl) URL.revokeObjectURL(localPhotoUrl);
    };
  }, [localPhotoUrl]);

  const handlePhotoPick = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (localPhotoUrl) URL.revokeObjectURL(localPhotoUrl);
    setLocalPhotoUrl(URL.createObjectURL(file));
    e.target.value = '';
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" ref={sectionRef} className="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Brand Intro */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Open to Software Developer Roles • Class of {PROFILE.graduationYear}</span>
            </div>

            <p className="hero-greeting">Hello, I&apos;m</p>

            <h1 className="hero-name">
              <span className="gradient-text">VANKELA KEERTHI</span>
            </h1>

            <div className="hero-typing-row" aria-live="polite">
              <span className="hero-role-prefix" aria-hidden="true">
                &gt;_
              </span>
              <span>
                {typedRole}
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </div>

            <p className="hero-tagline">
              <Sparkles size={15} color="#38bdf8" aria-hidden="true" />
              {PROFILE.tagline}
            </p>

            <p className="hero-desc">{PROFILE.description}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                Explore My Work
                <ArrowRight size={17} />
              </button>

              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="btn btn-secondary"
                >
                  <Download size={17} />
                  Download Resume
                </a>
              )}

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                <Mail size={16} />
                Contact Me
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github size={16} />
                View GitHub
              </a>
            </div>

            <div className="hero-metrics">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="hero-metric">
                  <span className="hero-metric-val gradient-text-static">{item.value}</span>
                  <span className="hero-metric-label">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Slot */}
          <motion.div
            className="profile-stage"
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="profile-backdrop-glow" aria-hidden="true" />
            <div className="profile-orbit-ring" aria-hidden="true" />

            {/* Orbiting Tech Chips */}
            <div className="orbit-chip orbit-chip-1" aria-hidden="true">
              <TechIcon iconKey="python" size={16} />
              Python
            </div>
            <div className="orbit-chip orbit-chip-2" aria-hidden="true">
              <TechIcon iconKey="react" size={16} />
              React.js
            </div>
            <div className="orbit-chip orbit-chip-3" aria-hidden="true">
              <TechIcon iconKey="django" size={16} />
              Django
            </div>
            <div className="orbit-chip orbit-chip-4" aria-hidden="true">
              <TechIcon iconKey="postgresql" size={16} />
              PostgreSQL
            </div>

            <div className="profile-float">
              <div className="profile-frame">
                <div className="profile-frame-spin" aria-hidden="true" />
                <div className="profile-inner">
                  {activePhotoUrl ? (
                    <img
                      src={activePhotoUrl}
                      alt={`${PROFILE.name} — ${PROFILE.title}`}
                      className="profile-photo"
                    />
                  ) : (
                    <div className="profile-placeholder">
                      <span className="profile-monogram" aria-hidden="true">
                        {PROFILE.initials}
                      </span>
                      <span className="profile-slot-tag">Profile Photo Slot</span>
                      <span className="profile-slot-hint">
                        Ready for your real portrait (<code>public/profile.jpg</code>)
                      </span>
                      <button
                        type="button"
                        className="profile-upload-btn"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Camera size={13} />
                        Preview Photo
                      </button>
                    </div>
                  )}
                </div>

                {localPhotoUrl && (
                  <button
                    type="button"
                    className="profile-badge-reset"
                    title="Clear preview photo"
                    aria-label="Clear preview photo"
                    onClick={() => {
                      URL.revokeObjectURL(localPhotoUrl);
                      setLocalPhotoUrl(null);
                    }}
                  >
                    <RotateCcw size={15} />
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  aria-label="Preview your own profile photograph locally"
                  onChange={handlePhotoPick}
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <a
            href="#about"
            className="scroll-indicator"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            aria-label="Scroll down to About section"
          >
            <div className="scroll-mouse">
              <span className="scroll-wheel" />
            </div>
            <span>Scroll</span>
          </a>
        </div>
      </div>
    </section>
  );
}
