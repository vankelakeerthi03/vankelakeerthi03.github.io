import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'opened' | null
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard unavailable — ignore gracefully
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const bodyText = `Hi Keerthi,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setStatus('opened');
  };

  const channels = [
    {
      key: 'email',
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      copyValue: PROFILE.email,
      external: false,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: PROFILE.phoneDisplay,
      href: PROFILE.phoneHref,
      icon: Phone,
      copyValue: PROFILE.phoneRaw,
      external: false,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'vankela-keerthi-888474366',
      href: PROFILE.linkedin,
      icon: Linkedin,
      copyValue: null,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: 'github.com/vankelakeerthi03',
      href: PROFILE.github,
      icon: Github,
      copyValue: null,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s Build Something <span className="gradient-text">Amazing Together</span>
          </h2>
          <p className="section-subtitle">
            I&apos;m open to entry-level Software Developer roles, internships, and collaborative
            projects. Feel free to reach out directly.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left: Direct Channels */}
          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <SpotlightCard key={ch.key} className="contact-channel">
                  <a
                    href={ch.href}
                    className="contact-channel-left"
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noopener noreferrer' : undefined}
                    style={{ flex: 1 }}
                  >
                    <span className="contact-icon">
                      <Icon size={20} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="contact-label">{ch.label}</div>
                      <div className="contact-value">{ch.value}</div>
                    </div>
                  </a>

                  {ch.copyValue ? (
                    <button
                      type="button"
                      className="contact-copy-btn"
                      onClick={() => handleCopy(ch.key, ch.copyValue)}
                      aria-label={`Copy ${ch.label}`}
                      title={`Copy ${ch.label}`}
                    >
                      {copiedKey === ch.key ? (
                        <Check size={15} color="#34d399" />
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  ) : (
                    <a
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-copy-btn"
                      aria-label={`Open ${ch.label}`}
                      title={`Open ${ch.label}`}
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </SpotlightCard>
              );
            })}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 10,
                marginTop: 8,
              }}
            >
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                <Mail size={15} />
                Email Me
              </a>
              <a href={PROFILE.phoneHref} className="btn btn-secondary btn-sm">
                <Phone size={15} />
                Call {PROFILE.phoneRaw}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <Github size={15} />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Right: Validated Mailto Composer Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <SpotlightCard className="contact-form-card">
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      className={`form-input ${errors.name ? 'invalid' : ''}`}
                      value={form.name}
                      onChange={handleChange('name')}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={`form-input ${errors.email ? 'invalid' : ''}`}
                      value={form.email}
                      onChange={handleChange('email')}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Opportunity / Collaboration / Hello"
                    className={`form-input ${errors.subject ? 'invalid' : ''}`}
                    value={form.subject}
                    onChange={handleChange('subject')}
                    aria-invalid={Boolean(errors.subject)}
                  />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                    className={`form-input ${errors.message ? 'invalid' : ''}`}
                    value={form.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  Compose &amp; Send Email
                </button>

                {status === 'opened' ? (
                  <div className="form-notice success" role="status">
                    <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>
                      Your default email app should open with your pre-filled message to{' '}
                      <strong>{PROFILE.email}</strong>. If it didn&apos;t launch automatically, you
                      can email me directly using the Email button.
                    </span>
                  </div>
                ) : (
                  <div className="form-notice info">
                    <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      No third-party backend is attached, so submitting opens your email client
                      directly with a pre-filled, validated message via <code>mailto:</code>.
                    </span>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
