/**
 * =============================================
 * CODEWEBSEPT - Module Principal (Canvas, Curseur Custom & Zoom Cartes)
 * Auteur : Ben Astier - By Seven
 * Description : Animation du background géométrique cyberpunk avec les 5 images
 * flottantes, curseur personnalisé optimisé et zoom modal des cartes.
 * =============================================
 */

(function () {
  var canvas = document.getElementById('bgCanvas');
  var customCursor = document.getElementById('customCursor');
  var currentYearSpan = document.getElementById('currentYear');

  // Mise à jour automatique de l'année dans le footer
  if (currentYearSpan) {
    currentYearSpan.textContent = String(new Date().getFullYear());
  }

  /* =============================================
     CURSEUR PERSONNALISÉ OPTIMISÉ
     ============================================= */
  var cursorX = 0;
  var cursorY = 0;
  var targetX = 0;
  var targetY = 0;
  var supportsHover = window.matchMedia('(hover: hover)').matches;

  function updateCursorPosition(e) {
    requestAnimationFrame(function () {
      targetX = e.clientX;
      targetY = e.clientY;
    });
  }

  function animateCursor() {
    cursorX += (targetX - cursorX) * 0.2;
    cursorY += (targetY - cursorY) * 0.2;
    if (customCursor) {
      customCursor.style.transform = 'translate3d(' + cursorX + 'px, ' + cursorY + 'px, 0)';
    }
    requestAnimationFrame(animateCursor);
  }

  if (supportsHover && customCursor) {
    document.addEventListener('mousemove', updateCursorPosition, { passive: true });
    animateCursor();

    document.addEventListener('mousemove', function () {
      requestAnimationFrame(function () {
        var hoveredElement = document.elementFromPoint(targetX, targetY);
        var selector = 'a, button, .contact-card, .competence-card, .tech-badge, .service-item, .hobby-item, .creation-card';
        if (hoveredElement && (hoveredElement.matches(selector) || hoveredElement.closest(selector))) {
          customCursor.classList.add('cursor-hover');
        } else {
          customCursor.classList.remove('cursor-hover');
        }
      });
    }, { passive: true });
  } else if (customCursor) {
    customCursor.style.display = 'none';
  }

  /* =============================================
     CANVAS BACKGROUND ANIMÉ (Particules & 5 Images flottantes)
     ============================================= */
  if (canvas) {
    var ctx = canvas.getContext('2d');
    var imageSources = [
      'assets/images/picSept1.png',
      'assets/images/picSept2.png',
      'assets/images/picSept3.png',
      'assets/images/picSept4.png',
      'assets/images/picSept5.png'
    ];
    var sizeMultipliers = [0.8, 1.0, 1.2, 0.9, 1.1];
    var floatingImages = [];
    var colors = [
      'rgba(255, 0, 51, 0.6)',
      'rgba(255, 102, 0, 0.5)',
      'rgba(255, 204, 0, 0.4)',
      'rgba(255, 0, 51, 0.3)',
      'rgba(255, 102, 0, 0.3)'
    ];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function Particle() {
      this.reset();
    }

    Particle.prototype.reset = function () {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 4 + 2;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.shape = Math.floor(Math.random() * 3);
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    };

    Particle.prototype.update = function () {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
      if (this.x < -50 || this.x > canvas.width + 50 || this.y < -50 || this.y > canvas.height + 50) {
        this.reset();
      }
    };

    Particle.prototype.draw = function () {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.fillStyle = this.color;
      if (this.shape === 0) {
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.shape === 1) {
        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.lineTo(-this.size, this.size);
        ctx.lineTo(this.size, this.size);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      }
      ctx.restore();
    };

    function FloatingImage(image, sizeMultiplier) {
      this.image = image;
      this.baseSize = 50 + Math.random() * 100;
      this.size = this.baseSize * sizeMultiplier;
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = 0.1 + Math.random() * 0.2;
      this.floatOffset = Math.random() * Math.PI * 2;
      this.floatSpeed = 0.005 + Math.random() * 0.01;
      this.floatAmplitude = 10 + Math.random() * 20;
    }

    FloatingImage.prototype.update = function () {
      this.x += this.speedX;
      this.y += this.speedY;
      this.floatOffset += this.floatSpeed;
      if (this.x < -this.size) this.x = canvas.width + this.size;
      if (this.x > canvas.width + this.size) this.x = -this.size;
      if (this.y < -this.size) this.y = canvas.height + this.size;
      if (this.y > canvas.height + this.size) this.y = -this.size;
    };

    FloatingImage.prototype.draw = function () {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      var floatY = Math.sin(this.floatOffset) * this.floatAmplitude;
      ctx.drawImage(
        this.image,
        this.x - this.size / 2,
        this.y - this.size / 2 + floatY,
        this.size,
        this.size
      );
      ctx.restore();
    };

    function drawConnections(particles) {
      var maxDistance = 150;
      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < maxDistance) {
            var opacity = 1 - (distance / maxDistance);
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 0, 51, ' + (opacity * 0.2) + ')';
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    var mouseX = 0;
    var mouseY = 0;
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function drawMouseEffect() {
      var gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 50);
      gradient.addColorStop(0, 'rgba(255, 0, 51, 0.1)');
      gradient.addColorStop(0.5, 'rgba(255, 102, 0, 0.05)');
      gradient.addColorStop(1, 'rgba(255, 204, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 50, 0, Math.PI * 2);
      ctx.fill();
    }

    var particles = [];
    var particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (var i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    imageSources.forEach(function (src, index) {
      var img = new Image();
      img.onload = function () {
        floatingImages.push(new FloatingImage(img, sizeMultipliers[index]));
      };
      img.src = src;
    });

    function animate() {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      floatingImages.forEach(function (img) {
        img.update();
        img.draw();
      });

      drawConnections(particles);

      particles.forEach(function (particle) {
        particle.update();
        particle.draw();
      });

      if (supportsHover) {
        drawMouseEffect();
      }

      requestAnimationFrame(animate);
    }

    animate();
  }

  /* =============================================
     ZOOM MODAL DES CARTES COMPÉTENCES & HOBBY
     ============================================= */
  var zoomOverlay = document.getElementById('zoomOverlay');
  var zoomContainer = document.getElementById('zoomContainer');
  var zoomContent = document.getElementById('zoomContent');
  var zoomCloseBtn = document.getElementById('zoomCloseBtn');

  function openZoom(element) {
    if (!zoomOverlay || !zoomContainer || !zoomContent) return;
    var clonedElement = element.cloneNode(true);
    clonedElement.classList.remove('fade-in-up', 'visible');
    clonedElement.style.animation = 'none';
    clonedElement.style.cursor = 'default';
    clonedElement.classList.add('zoomed');

    zoomContent.innerHTML = '';
    zoomContent.appendChild(clonedElement);
    zoomOverlay.classList.add('active');
    zoomContainer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeZoom() {
    if (!zoomOverlay || !zoomContainer) return;
    zoomOverlay.classList.remove('active');
    zoomContainer.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.competence-card, .hobby-item').forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.stopPropagation();
      openZoom(card);
    });
  });

  if (zoomCloseBtn) zoomCloseBtn.addEventListener('click', closeZoom);
  if (zoomOverlay) zoomOverlay.addEventListener('click', closeZoom);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && zoomContainer && zoomContainer.classList.contains('active')) {
      closeZoom();
    }
  });

  if (zoomContainer) {
    zoomContainer.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  }
})();
