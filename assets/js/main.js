/* ==========================================================================
   Mirador Warrnambool — main.js
   Inyecta header/footer, maneja el menú mobile, el slider del landing
   y el chequeo de disponibilidad de audios.
   ========================================================================== */

(function () {
  'use strict';

  var NAV_ITEMS = [
    { href: 'proyecto.html', label: 'Proyecto' },
    { href: 'arquitectura.html', label: 'Arquitectura' },
    { href: 'mirador.html', label: 'Mirador' },
    { href: 'sonidos.html', label: 'Sonidos' },
    { href: 'creditos.html', label: 'Creditos' }
  ];

  function currentPage() {
    var path = window.location.pathname.split('/').pop();
    return path === '' ? 'index.html' : path;
  }

  function buildHeader() {
    var mount = document.getElementById('site-header');
    if (!mount) return;

    var page = currentPage();
    var linksHtml = NAV_ITEMS.map(function (item) {
      var current = item.href === page ? ' aria-current="page"' : '';
      return '<li><a href="' + item.href + '"' + current + '>' + item.label + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<div class="site-header__inner">' +
        '<a class="site-header__logo" href="index.html">MIRADOR <span>WARRNAMBOOL</span></a>' +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú">' +
          '<span></span>' +
        '</button>' +
        '<nav class="site-nav" id="site-nav" aria-label="Navegación principal">' +
          '<ul>' + linksHtml + '</ul>' +
        '</nav>' +
      '</div>';

    var toggle = mount.querySelector('.nav-toggle');
    var nav = mount.querySelector('.site-nav');

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function buildFooter() {
    var mount = document.getElementById('site-footer');
    if (!mount) return;

    var linksHtml = NAV_ITEMS.map(function (item) {
      return '<li><a href="' + item.href + '">' + item.label + '</a></li>';
    }).join('');

    mount.innerHTML =
      '<div class="site-footer__inner">' +
        '<div>' +
          '<p class="site-footer__title">MIRADOR <span>WARRNAMBOOL</span></p>' +
          '<p>Lépore &amp; Salvini — Arquitectura &amp; Atelier<br>Con el aval de CEAC, UTN Regional Mar del Plata</p>' +
        '</div>' +
        '<nav aria-label="Navegación de pie de página"><ul>' + linksHtml + '</ul></nav>' +
      '</div>' +
      '<div class="site-footer__inner">' +
        '<small>Ruta Provincial 11, km 536 — Mar del Plata, Argentina.</small>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ *
   * Slider (landing)
   * ------------------------------------------------------------------ */

  function initSlider() {
    var slider = document.querySelector('[data-slider]');
    if (!slider) return;

    var track = slider.querySelector('.slider__track');
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.slider__slide'));
    var dotsWrap = slider.querySelector('.slider__dots');
    var prevBtn = slider.querySelector('.slider__arrow--prev');
    var nextBtn = slider.querySelector('.slider__arrow--next');
    if (!slides.length) return;

    var index = 0;
    var autoplayMs = 5500;
    var timer = null;

    var dots = slides.map(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'slider__dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Ir a la imagen ' + (i + 1));
      dot.addEventListener('click', function () {
        goTo(i);
        restart();
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function render() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      render();
    }

    function next() { goTo(index + 1); }
    function prev() { goTo(index - 1); }

    function start() {
      stop();
      timer = window.setInterval(next, autoplayMs);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function restart() {
      stop();
      start();
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () { next(); restart(); });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () { prev(); restart(); });
    }

    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { next(); restart(); }
      if (e.key === 'ArrowLeft') { prev(); restart(); }
    });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);

    var touchStartX = null;
    track.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
      stop();
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        dx < 0 ? next() : prev();
      }
      touchStartX = null;
      start();
    }, { passive: true });

    render();
    start();
  }

  /* ------------------------------------------------------------------ *
   * Audio cards (sonidos.html) — muestra "Próximamente" si el archivo
   * de audio todavía no existe en /assets/audio.
   * ------------------------------------------------------------------ */

  function initSoundCards() {
    var cards = document.querySelectorAll('[data-audio-src]');
    if (!cards.length) return;

    cards.forEach(function (card) {
      var src = card.getAttribute('data-audio-src');
      var probe = new Audio();

      var showPlaceholder = function () {
        card.classList.add('is-unavailable');
      };

      var showPlayer = function () {
        var audioEl = document.createElement('audio');
        audioEl.controls = true;
        audioEl.preload = 'none';
        audioEl.src = src;
        var placeholder = card.querySelector('.sound-card__placeholder');
        if (placeholder) placeholder.replaceWith(audioEl);
        card.classList.add('is-available');
      };

      probe.addEventListener('loadedmetadata', showPlayer);
      probe.addEventListener('error', showPlaceholder);
      probe.src = src;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildHeader();
    buildFooter();
    initSlider();
    initSoundCards();
  });
})();
