<?php
declare(strict_types=1);

$currentPage = 'home';
$pageTitle = 'Lumière Dental — Smiles Crafted With Precision';
$pageDescription = 'Thoughtful dental care, modern techniques and personalized attention to help you feel confident in every smile.';

require_once __DIR__ . '/includes/header.php';
?>

<!-- 1. Full-Width Immersive Photographic Hero -->
<section class="hero-section">
  <div class="hero-media">
    <img src="assets/images/hero/hero-main.jpg" alt="Precision digital dental arch visualization at Lumière Dental">
  </div>
  <div class="hero-scrim" aria-hidden="true"></div>
  <div class="container">
    <div class="hero-content">
      <p class="hero-eyebrow">Precision Dentistry &middot; New Delhi</p>
      <h1 class="hero-title"><?= e(HERO_HEADLINE) ?></h1>
      <p class="hero-desc"><?= e(HERO_DESCRIPTION) ?></p>
      <a href="appointment.php" class="btn-mint">Book a Visit</a>
    </div>
  </div>
</section>

<!-- 2. Our Treatments — Balanced 4x2 Luxury Portfolio -->
<section class="section-block section-band-alt reveal-on-scroll" aria-labelledby="treatments-heading">
  <div class="container">
    <div class="section-header-row">
      <div>
        <p class="section-eyebrow">Clinical Portfolio</p>
        <h2 class="section-heading" id="treatments-heading">Our treatments</h2>
      </div>
      <a href="treatments.php" class="treatment-detail-link">Explore all treatments &rarr;</a>
    </div>

    <div class="treatments-grid">
      <?php foreach (TREATMENTS_DATA as $treatment): ?>
        <a href="treatments.php#<?= e($treatment['slug']) ?>" class="treatment-tile">
          <div class="treatment-thumb">
            <img src="<?= e($treatment['image']) ?>" alt="<?= e($treatment['name']) ?> dental treatment" loading="lazy">
          </div>
          <div class="treatment-card-body">
            <div class="treatment-label">
              <span><?= e($treatment['name']) ?></span>
              <span class="treatment-arrow" aria-hidden="true">&rarr;</span>
            </div>
            <p class="treatment-teaser"><?= e($treatment['teaser']) ?></p>
          </div>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- 3. The Transformation (Interactive Before/After Slider) -->
<section class="section-block reveal-on-scroll" aria-labelledby="transformation-heading">
  <div class="container">
    <div class="section-header-row">
      <div>
        <p class="section-eyebrow">Aesthetic Precision</p>
        <h2 class="section-heading" id="transformation-heading">The Transformation</h2>
      </div>
      <p class="section-subtext">Drag the divider to preview subtle natural shade calibration and enamel balance.</p>
    </div>

    <div class="comparison-wrapper" data-comparison>
      <div class="comparison-layer comparison-after">
        <img src="assets/images/banners/smile-macro.jpg" alt="Bright restored enamel smile after cosmetic treatment">
      </div>
      <div class="comparison-layer comparison-before">
        <img src="assets/images/banners/smile-macro.jpg" alt="Natural smile prior to shade brightening" class="comparison-before-img">
      </div>
      <div class="comparison-divider" aria-hidden="true"></div>
      <button
        type="button"
        class="comparison-handle"
        role="slider"
        aria-label="Drag to compare before and after smile"
        aria-valuemin="4"
        aria-valuemax="96"
        aria-valuenow="50"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18l-6-6 6-6"/>
          <path d="M15 6l6 6-6 6"/>
        </svg>
      </button>
      <span class="comparison-badge comparison-badge-before">Before</span>
      <span class="comparison-badge comparison-badge-after">After</span>
    </div>
    <p class="demo-caption">Illustrative demonstration comparison for visual preview purposes. Individual clinical outcomes vary.</p>
  </div>
</section>

<!-- 4. Your New Smile Starts Today — Original Anatomical Tooth Showcase -->
<section class="smile-3d-section reveal-on-scroll" aria-labelledby="cta-banner-heading">
  <div class="container">
    <div class="smile-3d-grid">
      <div class="smile-3d-copy">
        <p class="smile-3d-eyebrow">Anatomical Precision</p>
        <h2 class="smile-3d-title" id="cta-banner-heading">Your New Smile Starts Today</h2>
        <div class="smile-3d-accent-bar" aria-hidden="true"></div>
        <p class="smile-3d-desc">Private, unhurried consultations tailored around your comfort, clarity, and long-term dental health.</p>
        <div class="smile-3d-actions">
          <a href="appointment.php" class="btn-mint">Book a Visit</a>
        </div>
      </div>

      <div class="smile-3d-stage">
        <div class="tooth-showcase-stage" data-tooth-stage aria-label="Interactive 360-degree anatomical human molar tooth 3D visualization">
          <div class="tooth-3d-canvas-host" data-tooth-3d-host></div>
          <video
            class="tooth-showcase-video"
            data-tooth-fallback
            src="assets/videos/tooth-rotation.mp4"
            autoplay
            loop
            muted
            playsinline
            preload="metadata"
            disablepictureinpicture
            controlslist="nodownload noplaybackrate noremoteplayback"
            hidden
          ></video>
        </div>
      </div>
    </div>
  </div>
</section>
<script type="module" src="assets/js/tooth-3d.js"></script>

<!-- 5. Meet Your Dentist (Open Editorial Showcase) -->
<section class="section-block section-band-alt reveal-on-scroll" aria-labelledby="doctors-heading">
  <div class="container">
    <div class="doctor-editorial-layout">
      <div class="doctor-portrait-frame">
        <img src="<?= e(DOCTOR_DATA['image']) ?>" alt="<?= e(DOCTOR_DATA['name']) ?>, <?= e(DOCTOR_DATA['role']) ?>" loading="lazy">
      </div>

      <div class="doctor-editorial-body">
        <p class="section-eyebrow" style="margin-bottom: 0;">Meet Your Dentist</p>
        <h2 class="single-doctor-name" id="doctors-heading"><?= e(DOCTOR_DATA['name']) ?></h2>
        <div class="single-doctor-kicker">
          <span><?= e(DOCTOR_DATA['role']) ?></span>
          <span aria-hidden="true">&middot;</span>
          <span><?= e(DOCTOR_DATA['experience']) ?></span>
        </div>
        <p class="single-doctor-bio"><?= e(DOCTOR_DATA['bio']) ?></p>

        <div class="single-doctor-specs">
          <h3 class="single-doctor-specs-title">Areas of Specialization</h3>
          <ul class="doctor-focus-list" aria-label="Areas of specialization">
            <?php foreach (DOCTOR_DATA['focus'] as $spec): ?>
              <li><?= e($spec) ?></li>
            <?php endforeach; ?>
          </ul>
        </div>

        <div class="single-doctor-actions">
          <a href="doctor.php" class="btn-mint">View Doctor Profile</a>
          <a href="appointment.php" class="btn-outline">Book a Visit</a>
        </div>
        <p class="demo-caption" style="margin-top: 2px;">Fictional demonstration clinician profile.</p>
      </div>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
