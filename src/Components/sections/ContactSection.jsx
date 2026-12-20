import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  User,
  FileText,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import {
  validateContactForm,
  checkSpamAndDuplicates,
  sendContactMessage,
} from '../../services/contactService';
import SectionHeader from '../common/SectionHeader';
import { Reveal, TiltCard, MagneticButton } from '../common/MotionUtils';
import './ContactSection.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function ContactSection({ compactTop = false }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', title: string, detail: string }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status && status.type === 'error') {
      setStatus(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        title: 'Please check the form fields',
        detail: 'Correct the highlighted fields before sending your message.',
      });
      return;
    }

    const spamOrDuplicateError = checkSpamAndDuplicates(form);
    if (spamOrDuplicateError) {
      setStatus({
        type: 'error',
        title: 'Submission blocked',
        detail: spamOrDuplicateError,
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await sendContactMessage(form);
      setStatus({
        type: 'success',
        title: 'Message Sent Successfully',
        detail:
          result.message ||
          `Your message has been delivered directly to ${PROFILE.email}. Thank you for reaching out!`,
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        title: 'Unable to Send Message',
        detail:
          err instanceof Error && err.message
            ? err.message
            : 'The email service reported an error. Please try again or contact me directly via Gmail or WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const prefilledMailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className={`section-shell ${compactTop ? 'section-shell--compact' : ''}`}
    >
      <Reveal>
        <SectionHeader
          badge="Contact Me"
          icon={<Mail size={14} />}
          title="Let's Build"
          highlight="Something Impactful"
          subtitle="Have an AI product, full-stack web platform, or software engineering opportunity in mind? Send a message directly to my Gmail or start an instant WhatsApp conversation."
        />
      </Reveal>

      <div className="ct-grid">
        {/* Left Info & WhatsApp Card */}
        <Reveal delay={60}>
          <TiltCard className="ct-info-card" maxTilt={5}>
            <h3 className="ct-info-title">Direct Contact Channels</h3>
            <p className="ct-info-sub">
              Reach out directly via Gmail or WhatsApp for project inquiries, software consulting,
              or AI engineering collaboration.
            </p>

            <div className="ct-channel-list">
              <a href={`mailto:${PROFILE.email}`} className="ct-channel-item">
                <div className="ct-channel-icon ct-channel-icon--sky">
                  <Mail size={19} />
                </div>
                <div className="ct-channel-copy">
                  <span className="ct-channel-label">Gmail</span>
                  <span className="ct-channel-val">{PROFILE.email}</span>
                </div>
                <ExternalLink size={15} className="ct-channel-ext" />
              </a>

              <a href={`tel:${PROFILE.whatsappNumber}`} className="ct-channel-item">
                <div className="ct-channel-icon ct-channel-icon--indigo">
                  <Phone size={19} />
                </div>
                <div className="ct-channel-copy">
                  <span className="ct-channel-label">Phone / WhatsApp</span>
                  <span className="ct-channel-val">
                    {PROFILE.phoneDisplay} ({PROFILE.phoneInternational})
                  </span>
                </div>
              </a>

              <div className="ct-channel-item">
                <div className="ct-channel-icon ct-channel-icon--violet">
                  <MapPin size={19} />
                </div>
                <div className="ct-channel-copy">
                  <span className="ct-channel-label">Location</span>
                  <span className="ct-channel-val">{PROFILE.location} &bull; Remote Worldwide</span>
                </div>
              </div>
            </div>

            {/* Dedicated WhatsApp CTA */}
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ct-whatsapp-btn"
            >
              <MessageCircle size={20} />
              <div className="ct-whatsapp-copy">
                <span className="ct-whatsapp-title">Chat on WhatsApp</span>
                <span className="ct-whatsapp-sub">
                  Direct conversation &bull; {PROFILE.phoneInternational}
                </span>
              </div>
              <ExternalLink size={16} />
            </a>

            <div className="ct-security-note">
              <ShieldCheck size={16} />
              <span>Protected by server-side validation, rate limiting &amp; spam filtering.</span>
            </div>
          </TiltCard>
        </Reveal>

        {/* Right Contact Form */}
        <Reveal delay={120}>
          <div className="ct-form-card">
            <h3 className="ct-form-title">Send a Direct Email</h3>
            <p className="ct-form-sub">
              Submissions are delivered to <strong>{PROFILE.email}</strong> with your name, email,
              subject, and full message.
            </p>

            {status && (
              <div
                className={`ct-alert ${
                  status.type === 'success' ? 'ct-alert--success' : 'ct-alert--error'
                }`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                <div className="ct-alert-icon">
                  {status.type === 'success' ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <AlertCircle size={20} />
                  )}
                </div>
                <div className="ct-alert-body">
                  <strong className="ct-alert-title">{status.title}</strong>
                  <p className="ct-alert-detail">{status.detail}</p>
                  {status.type === 'error' && (
                    <div className="ct-alert-actions">
                      <a href={prefilledMailto} className="ct-alert-link">
                        Open in Gmail / Email App
                      </a>
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ct-alert-link ct-alert-link--wa"
                      >
                        Message on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="ct-form">
              <div className="ct-form-row">
                <div className="ct-field">
                  <label htmlFor="contact-fullName" className="ct-label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <div className={`ct-input-box ${errors.fullName ? 'ct-input-box--err' : ''}`}>
                    <User size={17} className="ct-input-icon" />
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                      required
                    />
                  </div>
                  {errors.fullName && (
                    <span id="err-fullName" className="ct-field-err">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="ct-field">
                  <label htmlFor="contact-email" className="ct-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <div className={`ct-input-box ${errors.email ? 'ct-input-box--err' : ''}`}>
                    <Mail size={17} className="ct-input-icon" />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      required
                    />
                  </div>
                  {errors.email && (
                    <span id="err-email" className="ct-field-err">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="contact-subject" className="ct-label">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <div className={`ct-input-box ${errors.subject ? 'ct-input-box--err' : ''}`}>
                  <FileText size={17} className="ct-input-icon" />
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="e.g. Agentic AI Workflow, Full-Stack Project, or Role Inquiry"
                    value={form.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'err-subject' : undefined}
                    required
                  />
                </div>
                {errors.subject && (
                  <span id="err-subject" className="ct-field-err">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="ct-field">
                <label htmlFor="contact-message" className="ct-label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <div
                  className={`ct-input-box ct-input-box--textarea ${
                    errors.message ? 'ct-input-box--err' : ''
                  }`}
                >
                  <MessageSquare size={17} className="ct-input-icon ct-input-icon--top" />
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Share your project goals, timeline, or how we can work together..."
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    required
                  />
                </div>
                {errors.message && (
                  <span id="err-message" className="ct-field-err">
                    {errors.message}
                  </span>
                )}
              </div>

              <MagneticButton
                type="submit"
                className="ct-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="ct-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </MagneticButton>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactSection;
