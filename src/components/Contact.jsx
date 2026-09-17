import React, { useState } from 'react';

export default function Contact() {
  const [copiedEmailToast, setCopiedEmailToast] = useState(false);
  const [copiedPhoneToast, setCopiedPhoneToast] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmailToast(true);
      setTimeout(() => setCopiedEmailToast(false), 2000);
    } else if (type === 'phone') {
      setCopiedPhoneToast(true);
      setTimeout(() => setCopiedPhoneToast(false), 2000);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => setStatus('idle'), 3500);
    } catch (err) {
      console.error('Error sending message:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3500);
    }
  };

  return (
    <section id="contact">
      <div className="contact-grid">
        <div className="contact-details reveal visible">
          <div className="section-label">Connect</div>
          <h2 className="section-title">
            Let's work<br /><span className="grad">together</span>
          </h2>
          <p>
            Have a project in mind, want to collaborate, or simply chat about technology? Feel free to drop a message, or connect directly through my email, phone, or social links below.
          </p>

          <div className="contact-cards">
            {/* Card 1: Email */}
            <div className="contact-item-card glass-card">
              <div className="contact-item-info">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value" id="valEmail">janagokul2007@gmail.com</div>
                </div>
              </div>
              <button
                className="contact-copy-btn"
                onClick={() => copyToClipboard('janagokul2007@gmail.com', 'email')}
                aria-label="Copy Email"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
              <div className={`copy-toast ${copiedEmailToast ? 'show' : ''}`}>Copied!</div>
            </div>

            {/* Card 2: Phone */}
            <div className="contact-item-card glass-card">
              <div className="contact-item-info">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value" id="valPhone">+91 9498434667</div>
                </div>
              </div>
              <button
                className="contact-copy-btn"
                onClick={() => copyToClipboard('+91 9498434667', 'phone')}
                aria-label="Copy Phone"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
              <div className={`copy-toast ${copiedPhoneToast ? 'show' : ''}`}>Copied!</div>
            </div>

            {/* Card 3: LinkedIn */}
            <a
              href="https://www.linkedin.com/in/janagokulg/"
              target="_blank"
              rel="noreferrer"
              className="contact-item-card glass-card"
            >
              <div className="contact-item-info">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">linkedin/janagokulg</div>
                </div>
              </div>
              <div className="contact-copy-btn" style={{ color: 'var(--accent3)' }}>↗</div>
            </a>

            {/* Card 4: GitHub */}
            <a
              href="https://github.com/JanaGokulG"
              target="_blank"
              rel="noreferrer"
              className="contact-item-card glass-card"
            >
              <div className="contact-item-info">
                <div className="contact-icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </div>
                <div>
                  <div className="contact-label">GitHub</div>
                  <div className="contact-value">github/JanaGokulG</div>
                </div>
              </div>
              <div className="contact-copy-btn" style={{ color: 'var(--accent3)' }}>↗</div>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="reveal visible">
          <form className="contact-form glass-card" onSubmit={handleFormSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                required
                placeholder="Project Collaboration"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                required
                placeholder="Hi Jana, I would like to discuss..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              id="formSubmitBtn"
              disabled={status === 'sending'}
              style={{
                marginTop: '0.5rem',
                width: '100%',
                ...(status === 'success'
                  ? {
                      background: 'linear-gradient(135deg, #00c98d, #00e5c4)',
                      boxShadow: '0 0 20px rgba(0, 201, 141, 0.4)',
                    }
                  : status === 'error'
                  ? {
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      boxShadow: '0 0 20px rgba(239, 68, 68, 0.4)',
                    }
                  : {}),
              }}
            >
              {status === 'sending' && (
                <>
                  <span>Sending...</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                  </svg>
                </>
              )}
              {status === 'success' && <span>Message Sent! ✓</span>}
              {status === 'error' && <span>Failed to Send ✗</span>}
              {status === 'idle' && (
                <>
                  <span>Send Message</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
