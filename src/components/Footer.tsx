import React from 'react';
import {CLINIC_INFO, MEDIA_ASSETS, PageRoute} from '../data/clinicData';
import {BrandLogoMark} from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  const waHref = `https://wa.me/${encodeURIComponent(CLINIC_INFO.whatsappNumber)}?text=${encodeURIComponent(
    CLINIC_INFO.whatsappMessage,
  )}`;

  const navClick = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="/" className="brand-logo" onClick={(e) => navClick(e, 'home')}>
                <BrandLogoMark />
                <span className="brand-name">{CLINIC_INFO.brandName}</span>
              </a>
              <p className="footer-tagline">{CLINIC_INFO.tagline}</p>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">Address</h3>
              <p className="footer-text">{CLINIC_INFO.address}</p>
              <p className="footer-text">
                <a href={`tel:${CLINIC_INFO.phoneTel}`}>{CLINIC_INFO.phone}</a>
              </p>
              <p className="footer-text">
                <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </p>
            </div>

            <div className="footer-col">
              <h3 className="footer-heading">Hours</h3>
              {CLINIC_INFO.workingHours.map((slot) => (
                <p className="footer-text" key={slot.day}>
                  <span>{slot.day}:</span> {slot.hours}
                </p>
              ))}
            </div>

            <div className="footer-collage" aria-label="Clinic interior preview">
              <a href="/gallery" className="collage-tile" onClick={(e) => navClick(e, 'gallery')}>
                <img src={MEDIA_ASSETS.clinicSuite} alt="Lumière Dental treatment suite" loading="lazy" referrerPolicy="no-referrer" />
              </a>
              <a href="/gallery" className="collage-tile" onClick={(e) => navClick(e, 'gallery')}>
                <img src="/images/gallery/lounge-reception.jpg" alt="Lumière Dental reception lounge" loading="lazy" referrerPolicy="no-referrer" />
              </a>
              <a href="/gallery" className="collage-tile" onClick={(e) => navClick(e, 'gallery')}>
                <img src="/images/gallery/sterilization-bay.jpg" alt="Class-B clinical sterilization suite" loading="lazy" referrerPolicy="no-referrer" />
              </a>
              <a href="/gallery" className="collage-tile" onClick={(e) => navClick(e, 'gallery')}>
                <img src="/images/gallery/cbct-imaging.jpg" alt="3D CBCT digital diagnostic bay" loading="lazy" referrerPolicy="no-referrer" />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.brandName}. Fictional demonstration clinic website.</p>
            <div className="footer-links">
              <a href="/about" onClick={(e) => navClick(e, 'about')}>About</a>
              <a href="/treatments" onClick={(e) => navClick(e, 'treatments')}>Treatments</a>
              <a href="/doctor" onClick={(e) => navClick(e, 'doctor')}>Doctor</a>
              <a href="/appointment" onClick={(e) => navClick(e, 'appointment')}>Request Appointment</a>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={waHref}
        className="whatsapp-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${CLINIC_INFO.brandName}`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.14.15-.29.31-.12.61.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.37 1.45.3.15.47.12.65-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
        <span className="whatsapp-label">WhatsApp</span>
      </a>
    </>
  );
};
