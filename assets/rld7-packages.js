/* Website packages: plan column highlighting + three-question selector. Kept in an external file to satisfy the site CSP (script-src 'self'). */
(function () {
  'use strict';
  var names = {'1': 'Basic Showcase', '2': 'Lead Generation', '3': 'Foreign Trade Growth-Oriented', '4': 'All-Domain Intelligence'};
  var notes = {
    '1': 'The current selection favors presenting corporate information and products and services clearly up front; we recommend starting with a Brand Website and adding sections later based on consultation feedback.',
    '2': 'The selected option leans toward making it easier for visitors to initiate an inquiry; we recommend organizing categories around common customer questions and reviewing the form and feedback workflow together.',
    '3': 'The selected option clearly targets overseas markets; we recommend first confirming language versions, synchronization of product descriptions, and overseas access conditions before deciding on page scope.',
    '4': 'The selected option spans multiple touchpoints—search, Q&A, and video. We recommend first standardizing the company name and service descriptions, then structuring content by topic.'
  };

  function val(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? parseInt(el.value, 10) : 1;
  }

  function select(n) {
    document.querySelectorAll('[data-pk]').forEach(function (cell) {
      cell.classList.toggle('is-hl', cell.getAttribute('data-pk') === String(n));
    });
    document.querySelectorAll('[data-card]').forEach(function (card) {
      card.classList.toggle('is-active', card.getAttribute('data-card') === String(n));
    });
  }

  function render() {
    var score = {1: 0, 2: 0, 3: 0, 4: 0};
    var keys = ['goal', 'market', 'content'];
    var weights = [3, 2, 2];
    keys.forEach(function (key, i) { score[val(key)] += weights[i]; });
    var best = 1;
    Object.keys(score).forEach(function (k) {
      if (score[k] > score[best]) { best = parseInt(k, 10); }
    });
    var nameEl = document.getElementById('pk-name');
    var noteEl = document.getElementById('pk-note');
    if (nameEl) { nameEl.textContent = names[best]; }
    if (noteEl) {
      noteEl.textContent = notes[best] + (score[best] < 5
        ? ' The three options are not fully aligned, indicating there may be multiple objectives at once. We recommend turning the most urgent one into a concrete plan first.'
        : '');
    }
    select(best);
  }

  document.querySelectorAll('[data-select]').forEach(function (button) {
    button.addEventListener('click', function () {
      select(button.getAttribute('data-select'));
      var target = document.getElementById('compare');
      if (target && target.scrollIntoView) { target.scrollIntoView({behavior: 'smooth', block: 'start'}); }
    });
  });
  document.querySelectorAll('#pk-form input').forEach(function (input) {
    input.addEventListener('change', render);
  });
  render();
})();
