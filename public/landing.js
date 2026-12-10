// Метрика и цели на посадочных страницах — те же имена целей, что и на главной.
(() => {
  const id = Number((window.SITE_CONFIG || {}).metrikaId);
  if (!id) return;
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.append(tag);
  window.ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  document.querySelectorAll('[data-goal]').forEach(link =>
    link.addEventListener('click', () => window.ym(id, 'reachGoal', link.dataset.goal)));
})();
