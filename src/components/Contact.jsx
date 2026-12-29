import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 12) {
    errors.message = 'Please write a message of at least 12 characters.';
  }
  return errors;
}

export function Contact({ onCopyText, onSocialClick }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copiedField, setCopiedField] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'no-backend' | 'success' | 'error', payload? }

  const { email, phone, phoneHref } = PORTFOLIO.profile;
  const endpoint = PORTFOLIO.contact.formEndpoint.trim();

  const handleCopy = async (value, field) => {
    await onCopyText(value, field === 'email' ? 'Email copied to clipboard.' : 'Phone copied to clipboard.');
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(data.subject.trim());
    const body = encodeURIComponent(
      `Hi Kartik,\n\n${data.message.trim()}\n\n— ${data.name.trim()} (${data.email.trim()})`
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    setErrors({});

    // Honest handling when no backend/email API endpoint is configured
    if (!endpoint) {
      setStatus({
        type: 'no-backend',
        payload: { ...form },
      });
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`Submission failed (${res.status})`);
      }

      setStatus({ type: 'success' });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        payload: { ...form },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">Get In Touch</div>
          <h2 className="section-title">Let&apos;s Build Something Meaningful.</h2>
          <p className="section-lead">
            I&apos;m always interested in connecting with people working on AI, technology, and
            innovative software solutions.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact-info reveal">
            <div className="surface-card contact-card">
              <div className="contact-card__left">
                <div className="contact-card__icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div className="contact-card__text">
                  <div className="contact-card__label">Email</div>
                  <div className="contact-card__value">{email}</div>
                </div>
              </div>
              <div className="contact-card__actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Copy email address"
                  onClick={() => handleCopy(email, 'email')}
                >
                  {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a
                  href={`mailto:${email}`}
                  className="icon-btn"
                  aria-label="Send email"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="surface-card contact-card">
              <div className="contact-card__left">
                <div className="contact-card__icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div className="contact-card__text">
                  <div className="contact-card__label">Phone</div>
                  <div className="contact-card__value">{phone}</div>
                </div>
              </div>
              <div className="contact-card__actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy(phone, 'phone')}
                >
                  {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                </button>
                <a href={phoneHref} className="icon-btn" aria-label="Call phone number">
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="contact-socials">
              <button
                type="button"
                className="btn btn--secondary contact-social-btn"
                onClick={() => onSocialClick('linkedin')}
              >
                <span className="contact-social-btn__label">
                  <Linkedin size={16} />
                  LinkedIn
                </span>
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                className="btn btn--secondary contact-social-btn"
                onClick={() => onSocialClick('github')}
              >
                <span className="contact-social-btn__label">
                  <Github size={16} />
                  GitHub
                </span>
                <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="surface-card contact-snapshot">
              <div className="contact-snapshot__heading">Quick Snapshot</div>
              <dl className="contact-snapshot__list">
                <div className="contact-snapshot__row">
                  <dt>Location</dt>
                  <dd>{PORTFOLIO.profile.location}</dd>
                </div>
                <div className="contact-snapshot__row">
                  <dt>Education</dt>
                  <dd>B.Tech CSE · JIIT (2027)</dd>
                </div>
                <div className="contact-snapshot__row">
                  <dt>Focus Areas</dt>
                  <dd>Agentic AI, RAG, NLP, SWE</dd>
                </div>
                <div className="contact-snapshot__row">
                  <dt>Status</dt>
                  <dd className="contact-snapshot__status">Open to opportunities</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="surface-card contact-form-card reveal reveal-delay-1">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="Project, internship, or collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me a little about what you're building or looking for..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div aria-live="polite">
                {status?.type === 'no-backend' && (
                  <div className="form-notice">
                    <div className="form-notice__title">
                      <AlertCircle size={16} />
                      <span>Direct backend not connected — message not sent yet</span>
                    </div>
                    <p>
                      Your message passed validation, and no backend form endpoint is
                      configured in <code>src/data/portfolioData.js</code>. Use one of the
                      options below to send it directly to {email}.
                    </p>
                    <div className="form-notice__actions">
                      <a
                        href={buildMailtoHref(status.payload)}
                        className="btn btn--primary btn--sm"
                      >
                        <Mail size={14} />
                        Open in Email Client
                      </a>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() =>
                          onCopyText(
                            `Subject: ${status.payload.subject}\nFrom: ${status.payload.name} (${status.payload.email})\n\n${status.payload.message}`,
                            'Formatted message copied to clipboard.'
                          )
                        }
                      >
                        <Copy size={14} />
                        Copy Message
                      </button>
                    </div>
                  </div>
                )}

                {status?.type === 'success' && (
                  <div className="form-notice form-notice--success">
                    <div className="form-notice__title">
                      <CheckCircle2 size={16} />
                      <span>Message delivered successfully.</span>
                    </div>
                    <p>Thanks for reaching out — I&apos;ll get back to you soon.</p>
                  </div>
                )}

                {status?.type === 'error' && (
                  <div className="form-notice form-notice--error">
                    <div className="form-notice__title">
                      <AlertCircle size={16} />
                      <span>Could not send message via configured endpoint</span>
                    </div>
                    <p>Please try again or send your drafted message directly via email.</p>
                    <div className="form-notice__actions">
                      <a
                        href={buildMailtoHref(status.payload)}
                        className="btn btn--secondary btn--sm"
                      >
                        <Mail size={14} />
                        Open in Email Client
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="form-submit-row">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={submitting}
                >
                  <Send size={15} />
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
                <span className="form-footnote">
                  {endpoint
                    ? 'Connected to configured form endpoint.'
                    : 'Validated locally · opens email client until endpoint is added.'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
