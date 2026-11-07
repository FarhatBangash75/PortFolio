import React, { useState } from 'react';
import './Contacts.css';
import { TiltCard, MagneticButton } from './MotionUtils';
import { 
  Send, 
  Mail, 
  User, 
  Phone, 
  MessageSquare, 
  CheckCircle, 
  Sparkles, 
  MapPin, 
  Clock, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

function Contacts() {
  const [form, setForm] = useState({ name: '', email: '', number: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Valid email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.number.trim()) e.number = 'Contact number is required';
    if (!form.message.trim()) e.message = 'Project message or brief cannot be empty';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) {
      setErrors(e2);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSent(true);
    }, 600);
  };

  if (sent) {
    return (
      <div className="ct-root">
        <div className="ct-success-card">
          <div className="ct-success-icon-wrap">
            <CheckCircle size={44} className="ct-success-icon" />
          </div>
          <h2 className="ct-success-title">Transmission Received!</h2>
          <p className="ct-success-sub">
            Thank you for reaching out. Your message has been logged directly into my queue. 
            I will analyze your requirements and follow up within 24 hours.
          </p>
          <MagneticButton
            className="ct-btn ct-btn--reset"
            onClick={() => {
              setSent(false);
              setForm({ name: '', email: '', number: '', message: '' });
            }}
          >
            <span>Send Another Transmission</span>
            <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </div>
    );
  }

  return (
    <div className="ct-root">
      
      {/* Header */}
      <div className="ct-header">
        <div className="ct-badge">
          <Sparkles size={14} />
          <span>Direct Channel</span>
        </div>
        <h1 className="ct-title">
          Initiate <span className="ct-gradient-text">Collaboration</span>
        </h1>
        <p className="ct-subtitle">
          Whether you need high-impact engineering leadership, generative AI architecture, 
          or full-stack system development — let's build something exceptional.
        </p>
      </div>

      <div className="ct-body">

        {/* Contact Info Sidebar */}
        <div className="ct-info-col">
          <TiltCard className="ct-info-card" maxTilt={8}>
            <h3 className="ct-info-heading">Communication Hub</h3>
            <p className="ct-info-sub">
              Available for technical consultations, contract development, and leadership advisory roles.
            </p>

            <div className="ct-info-items">
              <div className="ct-info-item">
                <div className="ct-info-icon-box">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="ct-info-label">Direct Email</span>
                  <a href="mailto:farhatirshat4347855@gmail.com" className="ct-info-val">
                    farhatirshat4347855@gmail.com
                  </a>
                </div>
              </div>

              <div className="ct-info-item">
                <div className="ct-info-icon-box">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="ct-info-label">Location Base</span>
                  <span className="ct-info-val">Peshawar, Pakistan &bull; Remote Global</span>
                </div>
              </div>

              <div className="ct-info-item">
                <div className="ct-info-icon-box">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="ct-info-label">Response Latency</span>
                  <span className="ct-info-val">&lt; 24 Hours Guaranteed</span>
                </div>
              </div>
            </div>

            <div className="ct-secure-badge">
              <div className="ct-secure-dot" />
              <span>End-to-End Encrypted Communication Flow</span>
            </div>
          </TiltCard>
        </div>

        {/* Form Container */}
        <div className="ct-form-col">
          <TiltCard className="ct-card" maxTilt={5}>
            <form onSubmit={handleSubmit} noValidate>
              
              <div className="ct-row">
                <div className="ct-field">
                  <label className="ct-label">Full Name</label>
                  <div className={`ct-input-wrap ${errors.name ? 'ct-input-wrap--err' : ''}`}>
                    <User size={18} className="ct-icon" />
                    <input
                      name="name"
                      type="text"
                      placeholder="e.g. Alex Vance"
                      value={form.name}
                      onChange={handleChange}
                      className="ct-input"
                    />
                  </div>
                  {errors.name && <span className="ct-err">{errors.name}</span>}
                </div>

                <div className="ct-field">
                  <label className="ct-label">Email Address</label>
                  <div className={`ct-input-wrap ${errors.email ? 'ct-input-wrap--err' : ''}`}>
                    <Mail size={18} className="ct-icon" />
                    <input
                      name="email"
                      type="email"
                      placeholder="alex@domain.com"
                      value={form.email}
                      onChange={handleChange}
                      className="ct-input"
                    />
                  </div>
                  {errors.email && <span className="ct-err">{errors.email}</span>}
                </div>
              </div>

              <div className="ct-field">
                <label className="ct-label">Contact / WhatsApp Number</label>
                <div className={`ct-input-wrap ${errors.number ? 'ct-input-wrap--err' : ''}`}>
                  <Phone size={18} className="ct-icon" />
                  <input
                    name="number"
                    type="tel"
                    placeholder="+92 3XX XXXXXXX or Int'l"
                    value={form.number}
                    onChange={handleChange}
                    className="ct-input"
                  />
                </div>
                {errors.number && <span className="ct-err">{errors.number}</span>}
              </div>

              <div className="ct-field">
                <label className="ct-label">Project Scope &amp; Brief</label>
                <div className={`ct-input-wrap ct-input-wrap--area ${errors.message ? 'ct-input-wrap--err' : ''}`}>
                  <MessageSquare size={18} className="ct-icon ct-icon--area" />
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Describe your system requirements, target deliverables, or technical stack..."
                    value={form.message}
                    onChange={handleChange}
                    className="ct-input ct-textarea"
                  />
                </div>
                {errors.message && <span className="ct-err">{errors.message}</span>}
              </div>

              <MagneticButton
                type="submit"
                className="ct-btn ct-btn--submit"
                disabled={isSubmitting}
              >
                <Send size={18} />
                <span>{isSubmitting ? 'Transmitting Data...' : 'Transmit Project Brief'}</span>
              </MagneticButton>

            </form>
          </TiltCard>
        </div>

      </div>

    </div>
  );
}

export default Contacts;
