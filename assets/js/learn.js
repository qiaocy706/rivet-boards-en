/* RIVET — interactive stack-up sketch on the Design Guides page. */
(function () {
  'use strict';
  const lab = document.querySelector('[data-stack-lab]');
  if (!lab) return;
  const tabs = Array.prototype.slice.call(lab.querySelectorAll('[data-stack-tab]'));
  const panels = Array.prototype.slice.call(lab.querySelectorAll('[data-stack-panel]'));

  function show(name) {
    tabs.forEach(function (tab) {
      tab.setAttribute('aria-pressed', tab.getAttribute('data-stack-tab') === name ? 'true' : 'false');
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-stack-panel') !== name;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      show(tab.getAttribute('data-stack-tab'));
    });
  });

  // Four layers is the default recommendation for the section; the HTML is
  // usable without buttons too, since that panel is not hidden initially.
  show('four');
})();
