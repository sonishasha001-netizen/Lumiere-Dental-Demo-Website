<?php
declare(strict_types=1);

$currentPage = 'doctor';
$pageTitle = 'Dr. Aarav Sharma — Lumière Dental';
$pageDescription = 'Meet Dr. Aarav Sharma, Chief Dental Surgeon at Lumière Dental with 12+ years of clinical experience.';

require_once __DIR__ . '/includes/header.php';
?>

<section class="page-header">
  <div class="container">
    <p class="page-eyebrow">Meet Your Dentist</p>
    <h1 class="page-title"><?= e(DOCTOR_DATA['name']) ?></h1>
    <p class="page-lead">Fictional demonstration clinician profile representing Lumière Dental’s approach to calm, thoughtful care.</p>
  </div>
</section>

<section class="section-block section-band-alt">
  <div class="container">
    <article class="doctor-editorial-layout reveal-on-scroll">
      <div class="doctor-portrait-frame">
        <img src="<?= e(DOCTOR_DATA['image']) ?>" alt="<?= e(DOCTOR_DATA['name']) ?>, <?= e(DOCTOR_DATA['role']) ?>">
      </div>
      <div class="doctor-editorial-body">
        <div class="single-doctor-kicker">
          <span><?= e(DOCTOR_DATA['role']) ?></span>
          <span aria-hidden="true">&middot;</span>
          <span><?= e(DOCTOR_DATA['experience']) ?></span>
        </div>
        <h2 class="single-doctor-name"><?= e(DOCTOR_DATA['name']) ?></h2>
        <p class="single-doctor-bio"><?= e(DOCTOR_DATA['bio']) ?></p>

        <div class="single-doctor-specs">
          <h3 class="single-doctor-specs-title">Specialization</h3>
          <ul class="doctor-focus-list" aria-label="Areas of specialization">
            <?php foreach (DOCTOR_DATA['focus'] as $spec): ?>
              <li><?= e($spec) ?></li>
            <?php endforeach; ?>
          </ul>
        </div>

        <p class="demo-caption">Note: Dr. Aarav Sharma is a fictional demonstration profile created for template preview purposes.</p>

        <div class="single-doctor-actions">
          <a href="appointment.php" class="btn-mint">Book a Visit</a>
          <a href="treatments.php" class="btn-outline">Explore Treatments</a>
        </div>
      </div>
    </article>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
