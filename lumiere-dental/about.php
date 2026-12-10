<?php
declare(strict_types=1);

$currentPage = 'about';
$pageTitle = 'About Us — Lumière Dental';
$pageDescription = 'Lumière Dental brings together thoughtful patient care, modern dental techniques and a calm clinical environment to make every visit feel more comfortable.';

require_once __DIR__ . '/includes/header.php';
?>

<section class="page-header">
  <div class="container">
    <p class="page-eyebrow">About Lumière Dental</p>
    <h1 class="page-title">Care built around confidence.</h1>
    <p class="page-lead">Lumière Dental brings together thoughtful patient care, modern dental techniques and a calm clinical environment to make every visit feel more comfortable.</p>
  </div>
</section>

<section class="section-block reveal-on-scroll">
  <div class="container">
    <div class="about-split">
      <div class="about-media">
        <img src="assets/images/banners/clinic-suite.jpg" alt="Minimalist dark dental treatment room at Lumière Dental">
      </div>
      <div class="about-body">
        <h2>Thoughtful dentistry in a quiet architectural space</h2>
        <p>Every detail of our clinic at 418 Sterling Avenue was planned to remove the harsh glare and clinical rush patients often associate with dental visits. Acoustic stone surfaces, calibrated lighting, and unhurried appointment blocks keep each session focused and calm.</p>
        <p>Before beginning any restorative or cosmetic work, our team walks through high-resolution diagnostics together with you so every option, timeline, and expectation is clear from the start.</p>
        <div style="margin-top: 8px; display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="appointment.php" class="btn-mint">Request an Appointment</a>
          <a href="doctor.php" class="btn-outline">Meet Your Dentist</a>
        </div>
      </div>
    </div>

    <div class="pillars-grid">
      <article class="pillar-card">
        <div class="pillar-num">01.</div>
        <h3>Patient-Focused Care</h3>
        <p>Unhurried appointments with transparent explanations, gentle chairside protocols, and clear follow-up guidance.</p>
      </article>
      <article class="pillar-card">
        <div class="pillar-num">02.</div>
        <h3>Modern Dental Environment</h3>
        <p>Low-dose 3D imaging, digital intraoral scanning, and Class-B sterilization workflows integrated seamlessly into every suite.</p>
      </article>
      <article class="pillar-card">
        <div class="pillar-num">03.</div>
        <h3>Personalized Planning</h3>
        <p>Every smile design and restorative plan is tailored to facial proportions, enamel preservation, and long-term comfort.</p>
      </article>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
