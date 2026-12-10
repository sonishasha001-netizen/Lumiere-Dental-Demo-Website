(function () {
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile Navigation Drawer
  var menuBtn = document.getElementById('mobileMenuBtn');
  var drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('is-open');
      menuBtn.classList.toggle('is-open', isOpen);
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    });
  }

  // 2. Scroll Reveal Animations
  var reveals = document.querySelectorAll('.reveal-on-scroll');
  if (reveals.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  // 3. Subtle 3D Hover Tilt on Cards
  if (!prefersReducedMotion) {
    var tiltCards = document.querySelectorAll('.treatment-tile, .gallery-card');
    tiltCards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'perspective(700px) rotateX(' + (-y * 4).toFixed(2) + 'deg) rotateY(' + (x * 4).toFixed(2) + 'deg) translateY(-2px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });

    // Subtle Hero Parallax
    var heroImg = document.querySelector('.hero-media img');
    if (heroImg) {
      window.addEventListener('scroll', function () {
        var y = Math.min(window.scrollY, 500);
        heroImg.style.transform = 'translateY(' + (y * 0.08).toFixed(1) + 'px) scale(1.03)';
      }, { passive: true });
    }
  }

  // Graceful fallback monitor for the 3D anatomical tooth stage
  var toothStage = document.querySelector('[data-tooth-stage]');
  var toothFallback = document.querySelector('[data-tooth-fallback]');
  var toothHost = document.querySelector('[data-tooth-3d-host]');
  if (toothStage && toothFallback) {
    window.setTimeout(function () {
      if (toothStage.dataset.toothMode !== 'webgl') {
        if (toothHost) toothHost.hidden = true;
        toothFallback.hidden = false;
        toothFallback.muted = true;
        var fp = toothFallback.play();
        if (fp && typeof fp.catch === 'function') {
          fp.catch(function () {});
        }
      }
    }, 4500);
  }

  // 4. Gallery Filter & Lightbox
  var filterBtns = document.querySelectorAll('[data-gallery-filter]');
  var galleryCards = document.querySelectorAll('[data-gallery-item]');
  if (filterBtns.length && galleryCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-gallery-filter');
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        galleryCards.forEach(function (card) {
          var itemCat = card.getAttribute('data-category');
          var show = cat === 'all' || itemCat === cat;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  var lightbox = document.getElementById('galleryLightbox');
  if (lightbox && galleryCards.length) {
    var lbImg = lightbox.querySelector('#lightboxImage');
    var lbTitle = lightbox.querySelector('#lightboxTitle');
    var lbDesc = lightbox.querySelector('#lightboxDesc');
    var closeBtn = lightbox.querySelector('#lightboxClose');
    var prevBtn = lightbox.querySelector('#lightboxPrev');
    var nextBtn = lightbox.querySelector('#lightboxNext');
    var activeIndex = 0;

    function getVisibleCards() {
      return Array.prototype.slice.call(galleryCards).filter(function (c) {
        return !c.classList.contains('is-hidden');
      });
    }

    function openAt(idx) {
      var list = getVisibleCards();
      if (!list.length) return;
      activeIndex = (idx + list.length) % list.length;
      var card = list[activeIndex];
      lbImg.src = card.getAttribute('data-src') || '';
      lbImg.alt = card.getAttribute('data-title') || '';
      lbTitle.textContent = card.getAttribute('data-title') || '';
      lbDesc.textContent = card.getAttribute('data-caption') || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLb() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    galleryCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var visible = getVisibleCards();
        var idx = visible.indexOf(card);
        openAt(idx >= 0 ? idx : 0);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLb);
    if (prevBtn) prevBtn.addEventListener('click', function () { openAt(activeIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { openAt(activeIndex + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLb();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openAt(activeIndex - 1);
      if (e.key === 'ArrowRight') openAt(activeIndex + 1);
    });
  }

  // 5. Enforce minimum today date on appointment date input
  var dateInput = document.getElementById('preferred_date');
  if (dateInput) {
    var now = new Date();
    var yyyy = now.getFullYear();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
  }
})();
