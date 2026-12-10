import React, {useEffect, useState} from 'react';
import {
  DOCTOR_PROFILE,
  GALLERY_ITEMS,
  GalleryItem,
  MEDIA_ASSETS,
  PageRoute,
  TREATMENTS,
} from '../data/clinicData';

interface PageProps {
  onNavigate: (page: PageRoute, treatmentPreselect?: string) => void;
}

export const AboutPage: React.FC<PageProps> = ({onNavigate}) => (
  <>
    <section className="page-header">
      <div className="container">
        <p className="page-eyebrow">About Lumière Dental</p>
        <h1 className="page-title">Care built around confidence.</h1>
        <p className="page-lead">
          Lumière Dental brings together thoughtful patient care, modern dental techniques and a calm clinical
          environment to make every visit feel more comfortable.
        </p>
      </div>
    </section>

    <section className="section-block">
      <div className="container">
        <div className="about-split">
          <div className="about-media">
            <img
              src={MEDIA_ASSETS.clinicSuite}
              alt="Minimalist dark dental treatment room at Lumière Dental"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="about-body">
            <h2>Thoughtful dentistry in a quiet architectural space</h2>
            <p>
              Every detail of our clinic at 418 Sterling Avenue was planned to remove the harsh glare and clinical rush
              patients often associate with dental visits. Acoustic stone surfaces, calibrated lighting, and unhurried
              appointment blocks keep each session focused and calm.
            </p>
            <p>
              Before beginning any restorative or cosmetic work, our team walks through high-resolution diagnostics
              together with you so every option, timeline, and expectation is clear from the start.
            </p>
            <div style={{marginTop: '8px', display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
              <a
                href="/appointment"
                className="btn-mint"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('appointment');
                }}
              >
                Request an Appointment
              </a>
              <a
                href="/doctor"
                className="btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('doctor');
                }}
              >
                Meet Your Dentist
              </a>
            </div>
          </div>
        </div>

        <div className="pillars-grid">
          <article className="pillar-card">
            <div className="pillar-num">01.</div>
            <h3>Patient-Focused Care</h3>
            <p>
              Unhurried appointments with transparent explanations, gentle chairside protocols, and clear follow-up
              guidance.
            </p>
          </article>
          <article className="pillar-card">
            <div className="pillar-num">02.</div>
            <h3>Modern Dental Environment</h3>
            <p>
              Low-dose 3D imaging, digital intraoral scanning, and Class-B sterilization workflows integrated seamlessly
              into every suite.
            </p>
          </article>
          <article className="pillar-card">
            <div className="pillar-num">03.</div>
            <h3>Personalized Planning</h3>
            <p>
              Every smile design and restorative plan is tailored to facial proportions, enamel preservation, and
              long-term comfort.
            </p>
          </article>
        </div>
      </div>
    </section>
  </>
);

export const TreatmentsPage: React.FC<PageProps> = ({onNavigate}) => (
  <>
    <section className="page-header">
      <div className="container">
        <p className="page-eyebrow">Clinical Services</p>
        <h1 className="page-title">Precision treatments tailored to your smile.</h1>
        <p className="page-lead">
          From preventive care and pediatric visits to restorative implants and bespoke porcelain aesthetics, each
          procedure is planned around long-term oral health.
        </p>
      </div>
    </section>

    <section className="section-block">
      <div className="container">
        <div className="treatments-detail-grid">
          {TREATMENTS.map((treatment) => (
            <article className="treatment-detail-card" id={treatment.slug} key={treatment.slug}>
              <div className="treatment-detail-media">
                <img
                  src={treatment.image}
                  alt={`${treatment.name} treatment visualization`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="treatment-detail-body">
                <div>
                  <h2>{treatment.name}</h2>
                  <p>{treatment.summary}</p>
                  <p className="treatment-detail-note" style={{marginTop: '10px'}}>
                    {treatment.details}
                  </p>
                </div>
                <div>
                  <a
                    href={`/appointment?treatment=${encodeURIComponent(treatment.name)}`}
                    className="treatment-detail-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('appointment', treatment.name);
                    }}
                  >
                    Request {treatment.name} Consultation &rarr;
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="cta-banner">
      <div className="cta-banner-bg">
        <img src={MEDIA_ASSETS.clinicSuite} alt="Lumière Dental treatment suite" loading="lazy" referrerPolicy="no-referrer" />
      </div>
      <div className="cta-banner-scrim" aria-hidden="true" />
      <div className="container cta-banner-inner">
        <h2 className="cta-banner-title">Not sure which treatment fits best?</h2>
        <a
          href="/appointment"
          className="btn-mint"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('appointment');
          }}
        >
          Book a Diagnostic Checkup
        </a>
      </div>
    </section>
  </>
);

export const DoctorPage: React.FC<PageProps> = ({onNavigate}) => (
  <>
    <section className="page-header">
      <div className="container">
        <p className="page-eyebrow">Meet Your Dentist</p>
        <h1 className="page-title">{DOCTOR_PROFILE.name}</h1>
        <p className="page-lead">
          Fictional demonstration clinician profile representing Lumière Dental’s approach to calm, thoughtful care.
        </p>
      </div>
    </section>

    <section className="section-block section-band-alt">
      <div className="container">
        <article className="doctor-editorial-layout">
          <div className="doctor-portrait-frame">
            <img
              src={DOCTOR_PROFILE.image}
              alt={`${DOCTOR_PROFILE.name}, ${DOCTOR_PROFILE.role}`}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="doctor-editorial-body">
            <div className="single-doctor-kicker">
              <span>{DOCTOR_PROFILE.role}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{DOCTOR_PROFILE.experience}</span>
            </div>
            <h2 className="single-doctor-name">{DOCTOR_PROFILE.name}</h2>
            <p className="single-doctor-bio">{DOCTOR_PROFILE.bio}</p>

            <div className="single-doctor-specs">
              <h3 className="single-doctor-specs-title">Specialization</h3>
              <ul className="doctor-focus-list" aria-label="Areas of specialization">
                {DOCTOR_PROFILE.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="demo-caption">
              Note: Dr. Aarav Sharma is a fictional demonstration profile created for template preview purposes.
            </p>

            <div className="single-doctor-actions">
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
              <a
                href="/treatments"
                className="btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('treatments');
                }}
              >
                Explore Treatments
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  </>
);

export const GalleryPage: React.FC = () => {
  const categories = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)));
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    activeCategory === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length));
      if (e.key === 'ArrowRight') setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % visibleItems.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="page-eyebrow">Clinic Gallery</p>
          <h1 className="page-title">Inside Lumière Dental.</h1>
          <p className="page-lead">
            A closer look at our dark architectural operatories, diagnostic imaging bays, sterilization suite, and
            aesthetic care environments.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
            <button
              type="button"
              className={`filter-btn${activeCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => {
                setActiveCategory('all');
                setLightboxIndex(null);
              }}
            >
              All Spaces
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {visibleItems.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                className="gallery-card"
                onClick={() => setLightboxIndex(idx)}
              >
                <div className="gallery-thumb">
                  <img src={item.image} alt={item.title} loading="lazy" referrerPolicy="no-referrer" />
                </div>
                <div className="gallery-card-meta">
                  <div className="gallery-card-cat">{item.category}</div>
                  <div className="gallery-card-title">{item.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeItem && (
        <div
          className="lightbox-modal is-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightboxTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="lightbox-dialog">
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close image preview"
              onClick={() => setLightboxIndex(null)}
            >
              &times;
            </button>
            <div className="lightbox-media">
              <img src={activeItem.image} alt={activeItem.title} referrerPolicy="no-referrer" />
            </div>
            <div className="lightbox-caption">
              <div>
                <h3 id="lightboxTitle">{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-nav"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length))
                  }
                >
                  &lsaquo;
                </button>
                <button
                  type="button"
                  className="lightbox-nav"
                  aria-label="Next image"
                  onClick={() => setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % visibleItems.length))}
                >
                  &rsaquo;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
