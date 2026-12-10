import React from 'react';
import {
  CLINIC_INFO,
  DOCTOR_PROFILE,
  MEDIA_ASSETS,
  PageRoute,
  TREATMENTS,
} from '../data/clinicData';
import {ComparisonSlider} from '../components/ComparisonSlider';
import {AnatomicalTooth3D} from '../components/AnatomicalTooth3D';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  return (
    <>
      {/* 1. Full-Width Immersive Photographic Hero */}
      <section className="hero-section">
        <div className="hero-media">
          <img
            src={MEDIA_ASSETS.heroMain}
            alt="Precision digital dental arch visualization at Lumière Dental"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="container">
          <div className="hero-content">
            <p className="hero-eyebrow">Precision Dentistry &middot; New Delhi</p>
            <h1 className="hero-title">{CLINIC_INFO.heroHeadline}</h1>
            <p className="hero-desc">{CLINIC_INFO.heroDescription}</p>
            <a
              href="/appointment"
              className="btn-mint"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('appointment');
              }}
            >
              Book a Visit
            </a>
          </div>
        </div>
      </section>

      {/* 2. Our Treatments — Balanced 4x2 Luxury Portfolio */}
      <section className="section-block section-band-alt" aria-labelledby="treatments-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="section-eyebrow">Clinical Portfolio</p>
              <h2 className="section-heading" id="treatments-heading">
                Our treatments
              </h2>
            </div>
            <a
              href="/treatments"
              className="treatment-detail-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
            >
              Explore all treatments &rarr;
            </a>
          </div>

          <div className="treatments-grid">
            {TREATMENTS.map((treatment) => (
              <a
                key={treatment.slug}
                href={`/treatments#${treatment.slug}`}
                className="treatment-tile"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('treatments', treatment.slug);
                }}
              >
                <div className="treatment-thumb">
                  <img
                    src={treatment.image}
                    alt={`${treatment.name} dental treatment`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="treatment-card-body">
                  <div className="treatment-label">
                    <span>{treatment.name}</span>
                    <span className="treatment-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </div>
                  <p className="treatment-teaser">{treatment.teaser}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Transformation */}
      <section className="section-block" aria-labelledby="transformation-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="section-eyebrow">Aesthetic Precision</p>
              <h2 className="section-heading" id="transformation-heading">
                The Transformation
              </h2>
            </div>
            <p className="section-subtext">
              Drag the divider to preview subtle natural shade calibration and enamel balance.
            </p>
          </div>
          <ComparisonSlider />
        </div>
      </section>

      {/* 4. Your New Smile Starts Today — Interactive 3D Anatomical Tooth Showcase */}
      <section className="smile-3d-section" aria-labelledby="cta-banner-heading">
        <div className="container">
          <div className="smile-3d-grid">
            <div className="smile-3d-copy">
              <p className="smile-3d-eyebrow">Anatomical Precision</p>
              <h2 className="smile-3d-title" id="cta-banner-heading">
                Your New Smile Starts Today
              </h2>
              <div className="smile-3d-accent-bar" aria-hidden="true" />
              <p className="smile-3d-desc">
                Private, unhurried consultations tailored around your comfort, clarity, and long-term dental health.
              </p>
              <div className="smile-3d-actions">
                <a
                  href="/appointment"
                  className="btn-mint"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('appointment');
                  }}
                >
                  Book a Visit
                </a>
              </div>
            </div>

            <AnatomicalTooth3D />
          </div>
        </div>
      </section>

      {/* 5. Meet Your Dentist (Open Editorial Showcase) */}
      <section className="section-block section-band-alt" aria-labelledby="doctors-heading">
        <div className="container">
          <div className="doctor-editorial-layout">
            <div className="doctor-portrait-frame">
              <img
                src={DOCTOR_PROFILE.image}
                alt={`${DOCTOR_PROFILE.name}, ${DOCTOR_PROFILE.role}`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="doctor-editorial-body">
              <p className="section-eyebrow" style={{marginBottom: 0}}>
                Meet Your Dentist
              </p>
              <h2 className="single-doctor-name" id="doctors-heading">
                {DOCTOR_PROFILE.name}
              </h2>
              <div className="single-doctor-kicker">
                <span>{DOCTOR_PROFILE.role}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{DOCTOR_PROFILE.experience}</span>
              </div>
              <p className="single-doctor-bio">{DOCTOR_PROFILE.bio}</p>

              <div className="single-doctor-specs">
                <h3 className="single-doctor-specs-title">Areas of Specialization</h3>
                <ul className="doctor-focus-list" aria-label="Areas of specialization">
                  {DOCTOR_PROFILE.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="single-doctor-actions">
                <a
                  href="/doctor"
                  className="btn-mint"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('doctor');
                  }}
                >
                  View Doctor Profile
                </a>
                <a
                  href="/appointment"
                  className="btn-outline"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('appointment');
                  }}
                >
                  Book a Visit
                </a>
              </div>
              <p className="demo-caption" style={{marginTop: '2px'}}>
                Fictional demonstration clinician profile.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
