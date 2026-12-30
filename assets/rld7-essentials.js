/* Website essentials inner pages: lightweight interactions (domain suffix suggestions / FAQ anchors) */
(function () {
  'use strict';

  // Domain page: switch recommended suffixes by purpose
  var tabGroups = document.querySelectorAll('[data-es-tabs]');
  tabGroups.forEach(function (group) {
    var buttons = group.querySelectorAll('[data-es-tab]');
    var panels = document.querySelectorAll('[data-es-panel]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-es-tab');
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-es-panel') !== key;
        });
      });
    });
  });

  // FAQ: keep only one item open at a time to avoid expanding many sections on long pages
  var faq = document.querySelector('.es-faq');
  if (faq) {
    var items = faq.querySelectorAll('details');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) { return; }
        items.forEach(function (other) {
          if (other !== item) { other.open = false; }
        });
      });
    });
  }
})();
