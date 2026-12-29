/* Fênix Imobiliária · interações do site */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-principal');

  /* Menu no celular */
  if (header && toggle && nav) {
    var setMenu = function (open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };

    toggle.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('click', function (event) {
      if (header.classList.contains('is-open') && !header.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1060) setMenu(false);
    });
  }

  /* Sombra discreta ao rolar */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Formulários: validação nativa + mensagem de demonstração (nenhum dado é transmitido) */
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = form.querySelector('[data-form-status]');
      if (!status) return;
      status.innerHTML = 'Obrigado pelo interesse! Esta é uma versão de demonstração: nenhum dado foi enviado. Para falar com a Fênix agora, acesse <a href="https://www.instagram.com/meuimovelfenix/" target="_blank" rel="noopener">@meuimovelfenix</a> no Instagram.';
      status.classList.add('is-visible');
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  /* Lightbox da galeria do imóvel */
  var lightbox = document.getElementById('lightbox');
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));

  if (lightbox && galleryButtons.length) {
    var lbImage = lightbox.querySelector('[data-lb-img]');
    var lbCaption = lightbox.querySelector('[data-lb-caption]');
    var lbCount = lightbox.querySelector('[data-lb-count]');
    var closeButton = lightbox.querySelector('[data-lb-close]');
    var prevButton = lightbox.querySelector('[data-lb-prev]');
    var nextButton = lightbox.querySelector('[data-lb-next]');
    var current = 0;
    var lastFocus = null;

    var items = galleryButtons.map(function (button) {
      var image = button.querySelector('img');
      return {
        src: image ? image.getAttribute('src') : '',
        alt: image ? image.getAttribute('alt') : '',
        title: button.getAttribute('data-title') || ''
      };
    });

    var pad = function (number) {
      return number < 10 ? '0' + number : String(number);
    };

    var render = function () {
      var item = items[current];
      lbImage.src = item.src;
      lbImage.alt = item.alt;
      lbCaption.textContent = item.title;
      lbCount.textContent = pad(current + 1) + ' / ' + pad(items.length);
    };

    var openLightbox = function (index) {
      current = ((index % items.length) + items.length) % items.length;
      lastFocus = document.activeElement;
      render();
      lightbox.hidden = false;
      document.body.classList.add('no-scroll');
      closeButton.focus();
    };

    var closeLightbox = function () {
      lightbox.hidden = true;
      document.body.classList.remove('no-scroll');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };

    var step = function (direction) {
      current = (current + direction + items.length) % items.length;
      render();
    };

    galleryButtons.forEach(function (button, index) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        openLightbox(index);
      });
    });

    document.querySelectorAll('[data-gallery-open]').forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        openLightbox(parseInt(trigger.getAttribute('data-gallery-open'), 10) || 0);
      });
    });

    closeButton.addEventListener('click', closeLightbox);
    prevButton.addEventListener('click', function () { step(-1); });
    nextButton.addEventListener('click', function () { step(1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        step(-1);
      } else if (event.key === 'ArrowRight') {
        step(1);
      } else if (event.key === 'Tab') {
        var focusable = [closeButton, prevButton, nextButton].filter(function (el) { return el && el.offsetParent !== null; });
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
