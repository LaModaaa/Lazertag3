(function () {
      'use strict';

      /* ---------- 2. Бургер-меню ---------- */
      const burger = document.getElementById('burger');
      const nav = document.getElementById('nav');

      function toggleMenu(force) {
        const open = typeof force === 'boolean' ? force : !nav.classList.contains('is-open');
        nav.classList.toggle('is-open', open);
        burger.classList.toggle('is-active', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        document.body.classList.toggle('menu-open', open);
      }

      burger.addEventListener('click', function () { toggleMenu(); });
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { toggleMenu(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') toggleMenu(false);
      });
      // Закрываем меню, если экран расширили до десктопа
      const desktopMQ = window.matchMedia('(min-width: 901px)');
      const onMQ = function (e) { if (e.matches) toggleMenu(false); };
      if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', onMQ);
      else if (desktopMQ.addListener) desktopMQ.addListener(onMQ);

      /* ---------- 3. Шапка плотнее при скролле ---------- */
      const header = document.querySelector('.header');
      const onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 20); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      /* ---------- 4. Анимация появления блоков ---------- */
      const revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { revealObserver.observe(el); });
      } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      }

      /* ---------- 6. Кнопка «Наверх» ---------- */
      document.querySelectorAll('[data-to-top]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      /* ---------- 7. Текущий год в копирайте ---------- */
      document.getElementById('year').textContent = new Date().getFullYear();
    })();
