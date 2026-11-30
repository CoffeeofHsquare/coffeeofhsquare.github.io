// 자주 묻는 질문: 답변이 부드럽게 펼쳐지고 접히게 하는 효과
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.faq details').forEach(function (item) {
    var summary = item.querySelector('summary');
    var answer = item.querySelector('.answer');
    if (!summary || !answer) return;
    if (item.open) item.classList.add('is-open');

    var running = null;

    summary.addEventListener('click', function (e) {
      if (reduce || !answer.animate) {
        item.classList.toggle('is-open', !item.open);
        return;
      }
      e.preventDefault();
      if (running) running.cancel();

      if (!item.open) {
        item.open = true;
        item.classList.add('is-open');
        var full = answer.scrollHeight;
        running = answer.animate(
          [
            { height: '0px', paddingBottom: '0px', opacity: 0, transform: 'translateY(-6px)' },
            { height: full + 'px', paddingBottom: '18px', opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 380, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)' }
        );
        running.onfinish = function () { running = null; };
      } else {
        item.classList.remove('is-open');
        var now = answer.offsetHeight;
        running = answer.animate(
          [
            { height: now + 'px', paddingBottom: '18px', opacity: 1 },
            { height: '0px', paddingBottom: '0px', opacity: 0 }
          ],
          { duration: 260, easing: 'ease-in' }
        );
        running.onfinish = function () { item.open = false; running = null; };
      }
    });
  });
})();
