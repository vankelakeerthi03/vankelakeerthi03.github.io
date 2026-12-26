import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="gradient-text">{PROFILE.name}</span>{' '}
          <span>| {PROFILE.title}</span>
        </div>

        <nav className="footer-links" aria-label="Footer social links">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <Linkedin size={15} />
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="footer-link">
            <Mail size={15} />
            Email
          </a>
        </nav>

        <p className="footer-copy">
          © {year} {PROFILE.name}. Built with React.js, Framer Motion &amp; thoughtful design.
        </p>
      </div>
    </footer>
  );
}
