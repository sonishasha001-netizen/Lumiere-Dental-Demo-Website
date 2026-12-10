<?php
declare(strict_types=1);
?>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.php" class="brand-logo">
            <span class="brand-symbol" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.2 4.5C5.6 4.5 4 6.6 4.3 9.8C4.7 13.7 6.3 18.6 7.8 22.8C8.3 24.1 9.8 24.1 10.4 22.8L12.7 17.5C13.2 16.4 14.8 16.4 15.3 17.5L17.6 22.8C18.2 24.1 19.7 24.1 20.2 22.8C21.7 18.6 23.3 13.7 23.7 9.8C24 6.6 22.4 4.5 19.8 4.5C17.8 4.5 16.2 5.7 14 5.7C11.8 5.7 10.2 4.5 8.2 4.5Z" stroke="#C1273A" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M10.2 9.5C11.4 10.2 12.7 10.4 14 10.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="brand-name"><?= e(BRAND_NAME) ?></span>
          </a>
          <p class="footer-tagline"><?= e(BRAND_TAGLINE) ?></p>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Address</h3>
          <p class="footer-text"><?= e(CLINIC_ADDRESS) ?></p>
          <p class="footer-text"><a href="tel:<?= e(CLINIC_PHONE_TEL) ?>"><?= e(CLINIC_PHONE) ?></a></p>
          <p class="footer-text"><a href="mailto:<?= e(CLINIC_EMAIL) ?>"><?= e(CLINIC_EMAIL) ?></a></p>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">Hours</h3>
          <?php foreach (WORKING_HOURS as $slot): ?>
            <p class="footer-text"><span><?= e($slot['day']) ?>:</span> <?= e($slot['hours']) ?></p>
          <?php endforeach; ?>
        </div>

        <div class="footer-collage" aria-label="Clinic interior preview">
          <a href="gallery.php" class="collage-tile"><img src="assets/images/gallery/clinic-suite.jpg" alt="Lumière Dental treatment suite" loading="lazy"></a>
          <a href="gallery.php" class="collage-tile"><img src="assets/images/gallery/lounge-reception.jpg" alt="Lumière Dental reception lounge" loading="lazy"></a>
          <a href="gallery.php" class="collage-tile"><img src="assets/images/gallery/sterilization-bay.jpg" alt="Class-B clinical sterilization suite" loading="lazy"></a>
          <a href="gallery.php" class="collage-tile"><img src="assets/images/gallery/cbct-imaging.jpg" alt="3D CBCT digital diagnostic bay" loading="lazy"></a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; <?= date('Y') ?> <?= e(BRAND_NAME) ?>. Fictional demonstration clinic website.</p>
        <div class="footer-links">
          <a href="about.php">About</a>
          <a href="treatments.php">Treatments</a>
          <a href="doctor.php">Doctor</a>
          <a href="appointment.php">Request Appointment</a>
        </div>
      </div>
    </div>
  </footer>

  <?php
  $waHref = 'https://wa.me/' . rawurlencode(WHATSAPP_NUMBER) . '?text=' . rawurlencode(WHATSAPP_MESSAGE);
  ?>
  <a href="<?= e($waHref) ?>" class="whatsapp-fab" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with <?= e(BRAND_NAME) ?>">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.14.15-.29.31-.12.61.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.37 1.45.3.15.47.12.65-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z"/>
    </svg>
    <span class="whatsapp-label">WhatsApp</span>
  </a>

  <script src="assets/js/theme.js" defer></script>
  <script src="assets/js/comparison.js" defer></script>
  <script src="assets/js/main.js" defer></script>
</body>
</html>
