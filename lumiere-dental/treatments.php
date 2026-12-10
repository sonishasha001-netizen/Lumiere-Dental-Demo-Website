<?php
declare(strict_types=1);

$currentPage = 'treatments';
$pageTitle = 'Treatments — Lumière Dental';
$pageDescription = 'Explore whitening, veneers, dental implants, clear aligners, crowns, checkups, gum care, and kids dentistry at Lumière Dental.';

require_once __DIR__ . '/includes/header.php';
?>

<section class="page-header">
  <div class="container">
    <p class="page-eyebrow">Clinical Services</p>
    <h1 class="page-title">Precision treatments tailored to your smile.</h1>
    <p class="page-lead">From preventive care and pediatric visits to restorative implants and bespoke porcelain aesthetics, each procedure is planned around long-term oral health.</p>
  </div>
</section>

<section class="section-block">
  <div class="container">
    <div class="treatments-detail-grid">
      <?php foreach (TREATMENTS_DATA as $treatment): ?>
        <article class="treatment-detail-card reveal-on-scroll" id="<?= e($treatment['slug']) ?>">
          <div class="treatment-detail-media">
            <img src="<?= e($treatment['image']) ?>" alt="<?= e($treatment['name']) ?> treatment visualization" loading="lazy">
          </div>
          <div class="treatment-detail-body">
            <div>
              <h2><?= e($treatment['name']) ?></h2>
              <p><?= e($treatment['summary']) ?></p>
              <p class="treatment-detail-note" style="margin-top: 10px;"><?= e($treatment['details']) ?></p>
            </div>
            <div>
              <a href="appointment.php?treatment=<?= rawurlencode($treatment['name']) ?>" class="treatment-detail-link">
                Request <?= e($treatment['name']) ?> Consultation &rarr;
              </a>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="cta-banner reveal-on-scroll">
  <div class="cta-banner-bg">
    <img src="assets/images/banners/clinic-suite.jpg" alt="Lumière Dental treatment suite" loading="lazy">
  </div>
  <div class="cta-banner-scrim" aria-hidden="true"></div>
  <div class="container cta-banner-inner">
    <h2 class="cta-banner-title">Not sure which treatment fits best?</h2>
    <a href="appointment.php" class="btn-mint">Book a Diagnostic Checkup</a>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
