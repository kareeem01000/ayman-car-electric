/* ورشة أيمن أبو حديدة — تفاعلات خفيفة */
(function () {
  'use strict';

  var doc = document;
  var head = doc.querySelector('.hdr');
  var burger = doc.getElementById('burger');
  var drawer = doc.getElementById('drawer');

  /* ظل الهيدر عند التمرير */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (head) head.classList.toggle('stuck', window.scrollY > 6);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* درج الموبايل */
  function closeDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    doc.body.classList.remove('no-scroll');
  }
  function openDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('no-scroll');
  }
  if (burger) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      if (open) closeDrawer(); else openDrawer();
    });
  }
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 900) closeDrawer();
  });

  /* ظهور تدريجي */
  var items = doc.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* سنة الفوتر */
  var yr = doc.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* سؤال واحد مفتوح في نفس الوقت */
  var faq = doc.querySelectorAll('.faq details');
  Array.prototype.forEach.call(faq, function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      Array.prototype.forEach.call(faq, function (other) {
        if (other !== d) other.open = false;
      });
    });
  });
})();
