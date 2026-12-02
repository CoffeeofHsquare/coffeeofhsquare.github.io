(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var GRID = '.grid-2, .grid-3, .gallery, .cake-list, .faq, .notice-list';
  var items = [];

  function mark(el) { el.classList.add('reveal'); items.push(el); }
  function walk(el) {
    if (el.matches(GRID)) { Array.prototype.forEach.call(el.children, mark); }
    else { mark(el); }
  }

  document.querySelectorAll('main .section > .wrap').forEach(function (wrap) {
    if (wrap.matches(GRID)) { walk(wrap); }
    else { Array.prototype.forEach.call(wrap.children, walk); }
  });

  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.animationDelay = Math.min(n++, 4) * 0.12 + 's';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  items.forEach(function (el) { io.observe(el); });
})();
