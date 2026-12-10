<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/functions.php';

$pageTitle = $pageTitle ?? BRAND_NAME . ' — ' . BRAND_TAGLINE;
$pageDescription = $pageDescription ?? HERO_DESCRIPTION;
$currentPage = $currentPage ?? 'home';
?>
<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= e($pageTitle) ?></title>
  <meta name="description" content="<?= e($pageDescription) ?>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('lumiere_theme');
        if (saved === 'light' || saved === 'dark') {
          document.documentElement.setAttribute('data-theme', saved);
        }
      } catch (e) {}
    })();
  </script>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/responsive.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a href="index.php" class="brand-logo" aria-label="<?= e(BRAND_NAME) ?> Home">
        <span class="brand-symbol" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.2 4.5C5.6 4.5 4 6.6 4.3 9.8C4.7 13.7 6.3 18.6 7.8 22.8C8.3 24.1 9.8 24.1 10.4 22.8L12.7 17.5C13.2 16.4 14.8 16.4 15.3 17.5L17.6 22.8C18.2 24.1 19.7 24.1 20.2 22.8C21.7 18.6 23.3 13.7 23.7 9.8C24 6.6 22.4 4.5 19.8 4.5C17.8 4.5 16.2 5.7 14 5.7C11.8 5.7 10.2 4.5 8.2 4.5Z" stroke="#C1273A" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M10.2 9.5C11.4 10.2 12.7 10.4 14 10.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="brand-name"><?= e(BRAND_NAME) ?></span>
      </a>

      <nav class="primary-nav" aria-label="Main navigation">
        <a href="index.php" class="nav-link<?= nav_active($currentPage, 'home') ?>">Home</a>
        <a href="about.php" class="nav-link<?= nav_active($currentPage, 'about') ?>">About</a>
        <a href="treatments.php" class="nav-link<?= nav_active($currentPage, 'treatments') ?>">Treatments</a>
        <a href="doctor.php" class="nav-link<?= nav_active($currentPage, 'doctor') ?>">Doctor</a>
        <a href="gallery.php" class="nav-link<?= nav_active($currentPage, 'gallery') ?>">Gallery</a>
        <a href="contact.php" class="nav-link<?= nav_active($currentPage, 'contact') ?>">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="tel:<?= e(CLINIC_PHONE_TEL) ?>" class="header-phone" aria-label="Call <?= e(CLINIC_PHONE) ?>">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span><?= e(CLINIC_PHONE) ?></span>
        </a>

        <button type="button" class="theme-toggle" id="themeToggle" aria-label="Switch color theme" title="Toggle Day / Night theme">
          <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
          </svg>
          <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
          </svg>
        </button>

        <a href="appointment.php" class="btn-mint btn-header">Book Appointment</a>

        <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileDrawer">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
      <div class="container mobile-drawer-inner">
        <nav class="mobile-nav" aria-label="Mobile navigation">
          <a href="index.php" class="mobile-nav-link<?= nav_active($currentPage, 'home') ?>">Home</a>
          <a href="about.php" class="mobile-nav-link<?= nav_active($currentPage, 'about') ?>">About</a>
          <a href="treatments.php" class="mobile-nav-link<?= nav_active($currentPage, 'treatments') ?>">Treatments</a>
          <a href="doctor.php" class="mobile-nav-link<?= nav_active($currentPage, 'doctor') ?>">Doctor</a>
          <a href="gallery.php" class="mobile-nav-link<?= nav_active($currentPage, 'gallery') ?>">Gallery</a>
          <a href="contact.php" class="mobile-nav-link<?= nav_active($currentPage, 'contact') ?>">Contact</a>
        </nav>
        <div class="mobile-drawer-footer">
          <a href="tel:<?= e(CLINIC_PHONE_TEL) ?>" class="mobile-phone">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span><?= e(CLINIC_PHONE) ?></span>
          </a>
          <a href="appointment.php" class="btn-mint btn-block">Book Appointment</a>
        </div>
      </div>
    </div>
  </header>

  <main id="main-content">
