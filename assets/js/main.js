/* 시험장 안심지키미 스마트 AI 탐지기 — landing page interactions */
(function () {
  'use strict';

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('primaryNav');
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
  }
  function openNav() {
    if (!nav || !toggle) return;
    nav.classList.add('open');
    document.body.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      if (nav.classList.contains('open')) closeNav(); else openNav();
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080) closeNav();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbCaption = document.getElementById('lightboxCaption');
  var lbClose = document.getElementById('lightboxClose');

  function openLightbox(href, alt, caption) {
    if (!lightbox || typeof lightbox.showModal !== 'function') {
      window.open(href, '_blank', 'noopener');
      return;
    }
    lbImg.src = href;
    lbImg.alt = alt || '확대 이미지';
    lbCaption.textContent = caption || '';
    lightbox.showModal();
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    if (lightbox.open) lightbox.close();
    document.body.style.overflow = '';
  }
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest ? e.target.closest('.js-lightbox') : null;
    if (trigger) {
      e.preventDefault();
      var imgEl = trigger.querySelector('img');
      openLightbox(trigger.getAttribute('href'), imgEl ? imgEl.alt : '', trigger.getAttribute('data-caption') || (imgEl ? imgEl.alt : ''));
      return;
    }
    if (lightbox && e.target === lightbox) closeLightbox();
  });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('close', function () { document.body.style.overflow = ''; });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ---------- Inquiry form → mailto ---------- */
  var form = document.getElementById('inquiryForm');
  var status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var org = form.elements.org.value.trim();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var topic = form.elements.topic.value;
      var message = form.elements.message.value.trim();

      if (!org || !name || !phone || !message) {
        if (status) {
          status.textContent = '기관·회사명, 담당자명, 연락처, 문의 내용을 모두 입력해 주세요.';
          status.classList.add('error');
        }
        var firstEmpty = !org ? form.elements.org : !name ? form.elements.name : !phone ? form.elements.phone : form.elements.message;
        if (firstEmpty && firstEmpty.focus) firstEmpty.focus();
        return;
      }

      var subject = '[시험장 안심지키미] ' + topic + ' — ' + org + ' (' + name + ')';
      var bodyLines = [
        '안녕하세요, 시험장 안심지키미 스마트 AI 탐지기 도입 문의드립니다.',
        '',
        '· 기관·회사명: ' + org,
        '· 담당자명: ' + name,
        '· 연락처: ' + phone,
        '· 관심 분야: ' + topic,
        '',
        '· 문의 내용:',
        message,
        '',
        '— 시험장 안심지키미 도입 문의 페이지에서 작성'
      ];
      var href = 'mailto:cys1@nextor.ai?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\r\n'));

      if (status) {
        status.classList.remove('error');
        status.textContent = '메일 앱이 열립니다. 내용을 확인하신 뒤 발송해 주세요. 열리지 않으면 cys1@nextor.ai 또는 02-854-5804로 연락해 주세요.';
      }
      window.location.href = href;
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
