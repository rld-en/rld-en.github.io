/*!
 * CMS common carousel component (built-in) - vanilla JS, zero dependencies.
 * Auto-initializes all [data-cms-carousel] elements on the page and exposes window.CmsCarousel for manual use by themes.
 *
 * Data attributes: data-effect=fade|slide, data-interval=milliseconds, data-autoplay=0 to disable autoplay
 */
(function () {
  var READY = 'cmsCarouselReady';

  function toInt(value, fallback) {
    var n = parseInt(value, 10);
    return isNaN(n) ? fallback : n;
  }

  function lazyLoad(slide) {
    if (!slide) { return; }
    var lazy = slide.querySelector('img[data-src]');
    if (lazy && !lazy.getAttribute('src')) {
      lazy.setAttribute('src', lazy.getAttribute('data-src'));
      lazy.removeAttribute('data-src');
    }
    // Preload the current and next slide: images with loading=lazy inside hidden slides are not downloaded automatically and may flash when switching.
    var img = slide.querySelector('img[loading]');
    if (img) { img.removeAttribute('loading'); }
  }

  function init(root) {
    if (!root || root.dataset[READY]) { return; }
    var slides = [].slice.call(root.querySelectorAll('.cms-carousel-slide'));
    if (!slides.length) { return; }
    root.dataset[READY] = '1';

    var track = root.querySelector('.cms-carousel-track');
    var dots = [].slice.call(root.querySelectorAll('.cms-carousel-dot'));
    var multiple = slides.length > 1;
    var interval = Math.max(1500, toInt(root.dataset.interval, 5000));
    var autoplay = multiple && root.dataset.autoplay !== '0';
    var index = 0;
    var timer = null;
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function show(target, byUser) {
      index = ((target % slides.length) + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        var active = i === index;
        slides[i].classList.toggle('is-active', active);
        slides[i].setAttribute('aria-hidden', active ? 'false' : 'true');
        if (active || i === (index + 1) % slides.length) { lazyLoad(slides[i]); }
      }
      if (track && root.dataset.effect === 'slide') {
        track.style.transform = 'translateX(' + (-index * 100) + '%)';
      }
      for (var d = 0; d < dots.length; d++) { dots[d].classList.toggle('is-active', d === index); }
      root.setAttribute('data-index', String(index));
      if (byUser) { restart(); }
    }

    function next(userAction) { show(index + 1, userAction); }
    function prev(userAction) { show(index - 1, userAction); }
    function start() { if (!autoplay || reduceMotion || timer) { return; } timer = window.setInterval(function () { next(false); }, interval); }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
    function restart() { stop(); start(); }

    var prevBtn = root.querySelector('.cms-carousel-arrow.is-prev');
    var nextBtn = root.querySelector('.cms-carousel-arrow.is-next');
    if (prevBtn) { prevBtn.addEventListener('click', function () { prev(true); }); }
    if (nextBtn) { nextBtn.addEventListener('click', function () { next(true); }); }
    for (var k = 0; k < dots.length; k++) {
      (function (dot, i) { dot.addEventListener('click', function () { show(i, true); }); })(dots[k], k);
    }

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);
    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { prev(true); }
      if (event.key === 'ArrowRight') { next(true); }
    });

    var startX = null;
    root.addEventListener('touchstart', function (e) { startX = e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (startX === null || !e.changedTouches[0]) { return; }
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) < 40) { return; }
      if (dx < 0) { next(true); } else { prev(true); }
    });

    document.addEventListener('visibilitychange', function () { if (document.hidden) { stop(); } else { start(); } });

    show(0, false);
    start();
  }

  function initAll(scope) {
    var nodes = [].slice.call((scope || document).querySelectorAll('[data-cms-carousel]'));
    for (var i = 0; i < nodes.length; i++) { init(nodes[i]); }
  }

  window.CmsCarousel = { init: init, initAll: initAll };

  if (document.readyState !== 'loading') { initAll(); }
  else { document.addEventListener('DOMContentLoaded', function () { initAll(); }); }
})();
