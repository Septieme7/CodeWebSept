/**
 * =============================================
 * CODEWEBSEPT - Module Défilement, Retour en Haut & Animations Scroll
 * Auteur : Ben Astier - By Seven
 * Description : Gestion du bouton retour en haut (#backToTop),
 * des animations d'apparition au scroll, du parallaxe hero et du smooth scroll.
 * =============================================
 */

(function () {
  var backToTopBtn = document.getElementById('backToTop');
  var heroContent = document.querySelector('.hero-content');
  var mainHeader = document.getElementById('mainHeader');
  var mainNav = document.querySelector('.main-nav');
  var menuToggle = document.getElementById('menuToggle');

  /* =============================================
     BOUTON RETOUR EN HAUT (3 chevrons animés)
     Apparaît au-delà de 300px de scroll
     ============================================= */
  function handleBackToTopVisibility() {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });
  handleBackToTopVisibility();

  /* =============================================
     ANIMATIONS D'APPARITION AU SCROLL
     ============================================= */
  var animatedElements = document.querySelectorAll(
    '.competence-card, .contact-card, .service-item, .hobby-item, .creation-card'
  );

  animatedElements.forEach(function (el) {
    el.classList.add('fade-in-up');
  });

  function handleScrollAnimations() {
    var windowHeight = window.innerHeight;
    animatedElements.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < windowHeight * 0.85) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', handleScrollAnimations, { passive: true });
  handleScrollAnimations();

  /* =============================================
     EFFET PARALLAXE LÉGER SUR LE HERO
     ============================================= */
  function handleParallax() {
    if (!heroContent) return;
    var scrolled = window.scrollY;
    heroContent.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
    heroContent.style.opacity = String(Math.max(0, 1 - (scrolled / 600)));
  }

  window.addEventListener('scroll', handleParallax, { passive: true });

  /* =============================================
     STYLE DYNAMIQUE DU HEADER AU SCROLL
     ============================================= */
  function handleHeaderScroll() {
    if (!mainHeader) return;
    var currentScrollY = window.scrollY;
    if (currentScrollY > 50) {
      mainHeader.style.boxShadow = '0 2px 20px rgba(255, 0, 51, 0.3)';
    } else {
      mainHeader.style.boxShadow = 'none';
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  /* =============================================
     SMOOTH SCROLL POUR LES ANCRES INTERNES
     ============================================= */
  var anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        var headerHeight = mainHeader ? mainHeader.offsetHeight : 70;
        var targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        if (mainNav && mainNav.classList.contains('active')) {
          if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
          mainNav.classList.remove('active');
        }
      }
    });
  });
})();
