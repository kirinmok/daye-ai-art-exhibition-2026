(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const book = $('book'), pageImg = $('comic-page'), prev = $('prev'), next = $('next'), cover = $('turn-sheet');
  const comicEnd = $('comic-end');
  const face = $('previous-page'), counter = $('page-count'), full = $('full-page'), limit = 23;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const url = n => 'gallery/panel' + n + '.webp';
  let page = 1, request = 0, timer, touch;
  const warm = new Map();
  function preload(n) {
    if (n < 1 || n > limit) return Promise.resolve(false);
    if (!warm.has(n)) {
      const img = new Image();
      warm.set(n, new Promise(resolve => {
        img.onload = () => resolve(true);
        img.onerror = () => { warm.delete(n); resolve(false); };
        img.src = url(n);
      }));
    }
    return warm.get(n);
  }
  function clean() { clearTimeout(timer); cover.hidden = true; cover.className = 'turn-sheet'; }
  function draw(n, old) {
    clean();
    if (old !== n && !media.matches) {
      face.src = url(old);
      cover.hidden = false;
      cover.className = 'turn-sheet ' + (n > old ? 'forward' : 'backwards');
      timer = setTimeout(clean, 470);
    }
    page = n;
    pageImg.src = url(n);
    pageImg.alt = '漫畫第 ' + n + ' 頁，共 23 頁';
    counter.textContent = String(n).padStart(2, '0') + ' / 23';
    full.href = url(n);
    prev.disabled = n === 1;
    const focusWasNext = document.activeElement === next;
    next.disabled = n === limit;
    comicEnd.hidden = n !== limit;
    if (n === limit && focusWasNext) comicEnd.focus({preventScroll:true});
    try { history.replaceState(null, '', '#p' + n); } catch (_) {}
    preload(n-1); preload(n+1);
  }
  async function turn(n) {
    if (n < 1 || n > limit || n === page) return;
    const id = ++request;
    const loaded = await preload(n);
    if (id !== request) return;
    if (!loaded) { counter.textContent = '這一頁沒載入，請再試'; return; }
    draw(n, page);
  }
  prev.addEventListener('click', () => turn(page-1));
  next.addEventListener('click', () => turn(page+1));
  document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      turn(page + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  book.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? [e.touches[0].clientX,e.touches[0].clientY] : null; }, {passive:true});
  book.addEventListener('touchcancel', () => { touch = null; }, {passive:true});
  book.addEventListener('touchend', e => {
    if (!touch || !e.changedTouches.length) return;
    const point=e.changedTouches[0], x=point.clientX-touch[0], y=point.clientY-touch[1];
    touch=null;
    if (Math.abs(x)>55 && Math.abs(x)>Math.abs(y)*1.45) turn(page+(x<0?1:-1));
  }, {passive:true});
  const hashPage = /^#p(\d+)$/.exec(location.hash);
  draw(1,1);
  if (hashPage) turn(Number(hashPage[1]));
})();