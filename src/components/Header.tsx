import React, {useState} from 'react';
import {CLINIC_INFO, PageRoute} from '../data/clinicData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS: {page: PageRoute; label: string; href: string}[] = [
  {page: 'home', label: 'Home', href: '/'},
  {page: 'about', label: 'About', href: '/about'},
  {page: 'treatments', label: 'Treatments', href: '/treatments'},
  {page: 'doctor', label: 'Doctor', href: '/doctor'},
  {page: 'gallery', label: 'Gallery', href: '/gallery'},
  {page: 'contact', label: 'Contact', href: '/contact'},
];

export const BrandLogoMark: React.FC = () => (
  <span className="brand-symbol" aria-hidden="true">
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8.2 4.5C5.6 4.5 4 6.6 4.3 9.8C4.7 13.7 6.3 18.6 7.8 22.8C8.3 24.1 9.8 24.1 10.4 22.8L12.7 17.5C13.2 16.4 14.8 16.4 15.3 17.5L17.6 22.8C18.2 24.1 19.7 24.1 20.2 22.8C21.7 18.6 23.3 13.7 23.7 9.8C24 6.6 22.4 4.5 19.8 4.5C17.8 4.5 16.2 5.7 14 5.7C11.8 5.7 10.2 4.5 8.2 4.5Z"
        stroke="#C1273A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 9.5C11.4 10.2 12.7 10.4 14 10.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

export const Header: React.FC<HeaderProps> = ({currentPage, onNavigate, theme, onToggleTheme}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="site-header" id="siteHeader">
      <div className="container header-inner">
        <a
          href="/"
          className="brand-logo"
          aria-label={`${CLINIC_INFO.brandName} Home`}
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <BrandLogoMark />
          <span className="brand-name">{CLINIC_INFO.brandName}</span>
        </a>

        <nav className="primary-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.page}
              href={item.href}
              className={`nav-link${currentPage === item.page ? ' is-active' : ''}`}
              onClick={(e) => handleNavClick(e, item.page)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`tel:${CLINIC_INFO.phoneTel}`} className="header-phone" aria-label={`Call ${CLINIC_INFO.phone}`}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{CLINIC_INFO.phone}</span>
          </a>

          <button
            type="button"
            className="theme-toggle"
            id="themeToggle"
            onClick={onToggleTheme}
            aria-label="Switch color theme"
            aria-pressed={theme === 'light'}
            title={theme === 'light' ? 'Switch to Dark Luxury theme' : 'Switch to Light Luxury theme'}
          >
            <svg
              className="icon-sun"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg
              className="icon-moon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <a
            href="/appointment"
            className="btn-mint btn-header"
            onClick={(e) => handleNavClick(e, 'appointment')}
          >
            Book Appointment
          </a>

          <button
            type="button"
            className={`mobile-menu-btn${mobileOpen ? ' is-open' : ''}`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobileDrawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${mobileOpen ? ' is-open' : ''}`} id="mobileDrawer" aria-hidden={!mobileOpen}>
        <div className="container mobile-drawer-inner">
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.page}
                href={item.href}
                className={`mobile-nav-link${currentPage === item.page ? ' is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item.page)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-drawer-footer">
            <a href={`tel:${CLINIC_INFO.phoneTel}`} className="mobile-phone">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{CLINIC_INFO.phone}</span>
            </a>
            <a
              href="/appointment"
              className="btn-mint btn-block"
              onClick={(e) => handleNavClick(e, 'appointment')}
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
