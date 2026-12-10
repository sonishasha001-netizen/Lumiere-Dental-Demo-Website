<?php
declare(strict_types=1);

$currentPage = 'gallery';
$pageTitle = 'Gallery — Lumière Dental';
$pageDescription = 'Explore the calm dark luxury interiors, clinical equipment, and treatment suites of Lumière Dental.';

require_once __DIR__ . '/includes/header.php';

$categories = array_values(array_unique(array_column(GALLERY_DATA, 'category')));
?>

<section class="page-header">
  <div class="container">
    <p class="page-eyebrow">Clinic Gallery</p>
    <h1 class="page-title">Inside Lumière Dental.</h1>
    <p class="page-lead">A closer look at our dark architectural operatories, diagnostic imaging bays, sterilization suite, and aesthetic care environments.</p>
  </div>
</section>

<section class="section-block">
  <div class="container">
    <div class="gallery-filters" role="group" aria-label="Filter gallery by category">
      <button type="button" class="filter-btn is-active" data-gallery-filter="all">All Spaces</button>
      <?php foreach ($categories as $cat): ?>
        <button type="button" class="filter-btn" data-gallery-filter="<?= e($cat) ?>"><?= e($cat) ?></button>
      <?php endforeach; ?>
    </div>

    <div class="gallery-grid">
      <?php foreach (GALLERY_DATA as $item): ?>
        <button
          type="button"
          class="gallery-card reveal-on-scroll"
          data-gallery-item
          data-category="<?= e($item['category']) ?>"
          data-src="<?= e($item['image']) ?>"
          data-title="<?= e($item['title']) ?>"
          data-caption="<?= e($item['caption']) ?>"
        >
          <div class="gallery-thumb">
            <img src="<?= e($item['image']) ?>" alt="<?= e($item['title']) ?>" loading="lazy">
          </div>
          <div class="gallery-card-meta">
            <div class="gallery-card-cat"><?= e($item['category']) ?></div>
            <div class="gallery-card-title"><?= e($item['title']) ?></div>
          </div>
        </button>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<div class="lightbox-modal" id="galleryLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="lightboxTitle">
  <div class="lightbox-dialog">
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close image preview">&times;</button>
    <div class="lightbox-media">
      <img src="" alt="" id="lightboxImage">
    </div>
    <div class="lightbox-caption">
      <div>
        <h3 id="lightboxTitle"></h3>
        <p id="lightboxDesc"></p>
      </div>
      <div class="lightbox-controls">
        <button type="button" class="lightbox-nav" id="lightboxPrev" aria-label="Previous image">&lsaquo;</button>
        <button type="button" class="lightbox-nav" id="lightboxNext" aria-label="Next image">&rsaquo;</button>
      </div>
    </div>
  </div>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
