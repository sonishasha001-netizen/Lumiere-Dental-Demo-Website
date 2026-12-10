import React, {useEffect, useState} from 'react';
import {APPOINTMENT_TIMES, CLINIC_INFO, MEDIA_ASSETS, TREATMENTS} from '../data/clinicData';

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ContactPage: React.FC = () => {
  const [csrfToken, setCsrfToken] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetch('/api/csrf')
      .then((r) => r.json())
      .then((data) => {
        if (data?.token) setCsrfToken(data.token);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          csrfToken,
          websiteUrl,
          name,
          phone,
          email,
          subject,
          message,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setErrors(Array.isArray(data?.errors) ? data.errors : ['Unable to submit your enquiry. Please try again.']);
      } else {
        setSuccessMsg(data.message || 'Thank you. Your enquiry has been recorded.');
        if (data.csrfToken) setCsrfToken(data.csrfToken);
        setName('');
        setPhone('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setErrors(['Network error while submitting enquiry. Please check your connection and try again.']);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="page-eyebrow">Contact Clinic</p>
          <h1 className="page-title">Get in touch with our team.</h1>
          <p className="page-lead">
            Have a question about a procedure, accessibility, or visit scheduling? Send a direct enquiry or reach our
            desk by phone.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="split-form-layout">
            <aside className="info-panel">
              <div className="info-panel-image">
                <img src={MEDIA_ASSETS.clinicSuite} alt="Lumière Dental interior suite" referrerPolicy="no-referrer" />
              </div>

              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <h3>Clinic Address</h3>
                  <p>{CLINIC_INFO.address}</p>
                </div>
              </div>

              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <div>
                  <h3>Phone &amp; Email</h3>
                  <p>
                    <a href={`tel:${CLINIC_INFO.phoneTel}`}>{CLINIC_INFO.phone}</a>
                  </p>
                  <p>
                    <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                  </p>
                </div>
              </div>

              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </span>
                <div>
                  <h3>Working Hours</h3>
                  {CLINIC_INFO.workingHours.map((slot) => (
                    <p key={slot.day}>
                      {slot.day}: {slot.hours}
                    </p>
                  ))}
                </div>
              </div>

              <div className="demo-map-box">
                <div className="demo-map-label">Fictional Demo Clinic Location</div>
                <div className="demo-map-grid">
                  <span className="demo-map-pin" aria-hidden="true" />
                  <strong style={{fontSize: '0.9rem'}}>{CLINIC_INFO.brandName}</strong>
                  <span style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
                    {CLINIC_INFO.address} (Sample Map Pin)
                  </span>
                </div>
              </div>
            </aside>

            <div className="form-panel">
              <h2>Send an enquiry</h2>
              <p className="form-disclaimer">
                Your enquiry is validated on the server and persisted securely for follow-up.
              </p>

              {successMsg && (
                <div className="alert-banner alert-success" role="status">
                  <strong>Enquiry Received:</strong> {successMsg}
                </div>
              )}

              {errors.length > 0 && (
                <div className="alert-banner alert-error" role="alert">
                  <strong>Please review the following:</strong>
                  <ul>
                    {errors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="website_url">Website</label>
                  <input
                    type="text"
                    id="website_url"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact_name">Name</label>
                    <input
                      type="text"
                      id="contact_name"
                      className="form-control"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact_phone">Phone</label>
                    <input
                      type="tel"
                      id="contact_phone"
                      className="form-control"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact_email">Email</label>
                    <input
                      type="email"
                      id="contact_email"
                      className="form-control"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact_subject">Subject</label>
                    <input
                      type="text"
                      id="contact_subject"
                      className="form-control"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Treatment question or clinic info"
                    />
                  </div>

                  <div className="form-field full-span">
                    <label htmlFor="contact_message">Message</label>
                    <textarea
                      id="contact_message"
                      className="form-control"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how our team can help..."
                    />
                  </div>

                  <div className="form-field full-span">
                    <button type="submit" className="btn-mint" disabled={submitting}>
                      {submitting ? 'Sending...' : 'Send Enquiry'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

interface AppointmentPageProps {
  preselectedTreatment?: string;
}

export const AppointmentPage: React.FC<AppointmentPageProps> = ({preselectedTreatment = ''}) => {
  const [csrfToken, setCsrfToken] = useState('');
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState(preselectedTreatment);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (preselectedTreatment) {
      setTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  useEffect(() => {
    fetch('/api/csrf')
      .then((r) => r.json())
      .then((data) => {
        if (data?.token) setCsrfToken(data.token);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const resp = await fetch('/api/appointments', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          csrfToken,
          websiteUrl,
          patientName,
          phone,
          email,
          treatment,
          preferredDate,
          preferredTime,
          message,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setErrors(Array.isArray(data?.errors) ? data.errors : ['Unable to submit request. Please try again.']);
      } else {
        setSuccessMsg(
          data.message ||
            'Your appointment request has been recorded. Our reception team will contact you to confirm availability.',
        );
        if (data.csrfToken) setCsrfToken(data.csrfToken);
        setPatientName('');
        setPhone('');
        setEmail('');
        setTreatment('');
        setPreferredDate('');
        setPreferredTime('');
        setMessage('');
      }
    } catch {
      setErrors(['Network error while submitting request. Please check your connection and try again.']);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="page-eyebrow">Appointment Request</p>
          <h1 className="page-title">Request a visit with our clinicians.</h1>
          <p className="page-lead">
            Choose your preferred treatment, date, and time window. Submitting this form sends an appointment
            request&mdash;not an automatic confirmation.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="split-form-layout">
            <aside className="info-panel">
              <div className="info-panel-image">
                <img
                  src={MEDIA_ASSETS.heroDentist}
                  alt="Lumière Dental clinical consultation"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                </span>
                <div>
                  <h3>Before You Submit</h3>
                  <p>
                    This form submits an appointment request into our clinic system. A coordinator will call or message
                    you to confirm exact doctor availability.
                  </p>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <div>
                  <h3>Direct Reception Desk</h3>
                  <p>
                    <a href={`tel:${CLINIC_INFO.phoneTel}`}>{CLINIC_INFO.phone}</a>
                  </p>
                  <p>
                    <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                  </p>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </span>
                <div>
                  <h3>Clinic Hours</h3>
                  {CLINIC_INFO.workingHours.map((slot) => (
                    <p key={slot.day}>
                      {slot.day}: {slot.hours}
                    </p>
                  ))}
                </div>
              </div>
            </aside>

            <div className="form-panel">
              <h2>Appointment Request Form</h2>
              <p className="form-disclaimer">
                Fields marked without &ldquo;(optional)&rdquo; are required. Past dates cannot be requested.
              </p>

              {successMsg && (
                <div className="alert-banner alert-success" role="status">
                  <strong>Request Submitted:</strong> {successMsg}
                </div>
              )}

              {errors.length > 0 && (
                <div className="alert-banner alert-error" role="alert">
                  <strong>Unable to submit request:</strong>
                  <ul>
                    {errors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="website_url_appt">Website</label>
                  <input
                    type="text"
                    id="website_url_appt"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="patient_name">Patient Name</label>
                    <input
                      type="text"
                      id="patient_name"
                      className="form-control"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="appt_phone">Phone Number</label>
                    <input
                      type="tel"
                      id="appt_phone"
                      className="form-control"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="appt_email">
                      Email Address <span className="optional-tag">(optional)</span>
                    </label>
                    <input
                      type="email"
                      id="appt_email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="treatment">Select Treatment</label>
                    <select
                      id="treatment"
                      className="form-control"
                      required
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                    >
                      <option value="">Choose a treatment</option>
                      {TREATMENTS.map((t) => (
                        <option key={t.slug} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="preferred_date">Preferred Date</label>
                    <input
                      type="date"
                      id="preferred_date"
                      className="form-control"
                      required
                      min={getTodayDateString()}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="preferred_time">Preferred Time</label>
                    <select
                      id="preferred_time"
                      className="form-control"
                      required
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                    >
                      <option value="">Select a time slot</option>
                      {APPOINTMENT_TIMES.map((tOpt) => (
                        <option key={tOpt} value={tOpt}>
                          {tOpt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field full-span">
                    <label htmlFor="appt_message">
                      Additional Message <span className="optional-tag">(optional)</span>
                    </label>
                    <textarea
                      id="appt_message"
                      className="form-control"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any notes, tooth sensitivity, or scheduling preferences..."
                    />
                  </div>

                  <div className="form-field full-span">
                    <button type="submit" className="btn-mint" disabled={submitting}>
                      {submitting ? 'Submitting Request...' : 'Book Appointment'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
