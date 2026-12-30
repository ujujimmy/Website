/* Every behaviour on the site, in one plain file: the opening curtain, scroll
   reveals, the menu, the hero film and the price list. It works by delegation
   and watches for new content, so it survives client-side page changes. */
(function () {
  if (window.__dechen) return;
  var d = document, root = d.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var inr = new Intl.NumberFormat('en-IN');

  /* ---- reveals ---- */
  var seen = calm || !('IntersectionObserver' in window) ? null
    : new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-shown', '');
          seen.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

  function arm() {
    $$('[data-reveal]:not([data-shown]):not([data-armed])').forEach(function (n) {
      n.setAttribute('data-armed', '');
      if (seen) seen.observe(n); else n.setAttribute('data-shown', '');
    });
    $$('video[data-src]:not([data-on])').forEach(film);
    $$('[data-prices]:not([data-on])').forEach(prices);
    paintPicks();
    onScroll();
  }

  /* ---- hero film ---- */
  function film(v) {
    v.setAttribute('data-on', '');
    var c = navigator.connection;
    if (calm || (c && c.saveData)) return;
    v.muted = true;
    v.addEventListener('playing', function () { v.setAttribute('data-playing', ''); }, { once: true });
    v.src = matchMedia('(max-aspect-ratio: 3/4)').matches ? v.dataset.tall : v.dataset.src;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* ---- things tied to scroll position ---- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var vh = innerHeight;
      var hero = $$('.hero').filter(function (h) { return h.offsetHeight; })[0];
      root.classList.toggle('over-hero', !!hero && hero.getBoundingClientRect().bottom > vh * 0.45);
      root.classList.toggle('on-prices', $$('.price-page').some(function (n) { return n.offsetHeight; }));
      var foot = $('footer');
      root.classList.toggle('at-foot', !!foot && foot.getBoundingClientRect().top < vh - 60);
      if (calm) return;
      $$('[data-words]').forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (!r.height || r.bottom < -vh || r.top > vh * 2) return;
        var t = (vh * 0.86 - r.top) / (vh * 0.5 + r.height * 0.6);
        var w = n.children, on = Math.round(Math.max(0, Math.min(1, t)) * w.length);
        for (var i = 0; i < w.length; i++) w[i].classList.toggle('on', i < on);
      });
      $$('[data-drift]').forEach(function (n) {
        var r = n.parentNode.getBoundingClientRect();
        if (!r.height || r.bottom < 0 || r.top > vh) return;
        var t = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        n.style.transform = 'translate3d(0,' + (t * -6).toFixed(2) + '%,0) scale(1.14)';
      });
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  /* ---- menu ---- */
  function setMenu(open) {
    var m = $('#site-menu');
    if (!m) return;
    m.setAttribute('data-open', String(open));
    m.inert = !open;
    $$('[data-menu-open]').forEach(function (b) { b.setAttribute('aria-expanded', String(open)); });
    root.classList.toggle('locked', open);
    var f = open ? $('[data-menu-close]') : $('[data-menu-open]');
    if (f) f.focus({ preventScroll: true });
  }

  /* ---- price list ---- */
  function prices(box) {
    box.setAttribute('data-on', '');
    var tabs = $$('[data-tab]', box);
    if (!tabs.length) return;
    var hash = location.hash.replace(/^#\/?/, '');
    var first = tabs.filter(function (t) { return t.dataset.tab === hash; })[0] || tabs[0];
    pickTab(box, first.dataset.tab, false);
    var input = $('[data-find]', box);
    if (input) input.addEventListener('input', function () { find(box, input.value); });
  }
  function pickTab(box, id, move) {
    $$('[data-tab]', box).forEach(function (t) {
      var on = t.dataset.tab === id;
      t.setAttribute('aria-pressed', String(on));
      if (on) {
        var bar = t.parentNode;
        bar.scrollTo({ left: t.offsetLeft - bar.clientWidth / 2 + t.clientWidth / 2, behavior: calm || !move ? 'auto' : 'smooth' });
      }
    });
    box.removeAttribute('data-finding');
    $$('[data-panel]', box).forEach(function (p) { p.hidden = p.dataset.panel !== id; });
    $$('[data-hit], .price-group', box).forEach(function (n) { n.hidden = false; });
    var none = $('[data-none]', box); if (none) none.hidden = true;
    var input = $('[data-find]', box); if (input) input.value = '';
    if (move) {
      var top = $('.price-tabs', box);
      var y = top.parentNode.getBoundingClientRect().top + scrollY - 64;
      if (scrollY > y) scrollTo({ top: y, behavior: 'auto' });
    }
  }
  function find(box, q) {
    q = q.trim().toLowerCase().replace(/colour/g, 'color').replace(/make-?up/g, 'makeup');
    if (!q) {
      var on = $('[data-tab][aria-pressed="true"]', box) || $('[data-tab]', box);
      return pickTab(box, on.dataset.tab, false);
    }
    box.setAttribute('data-finding', '');
    var total = 0, words = q.split(/\s+/);
    $$('[data-panel]', box).forEach(function (p) {
      var inPanel = 0;
      $$('.price-group', p).forEach(function (g) {
        var inGroup = 0;
        $$('[data-hit]', g).forEach(function (n) {
          var ok = words.every(function (w) { return n.dataset.hit.indexOf(w) > -1; });
          n.hidden = !ok; if (ok) inGroup++;
        });
        g.hidden = !inGroup; inPanel += inGroup;
      });
      p.hidden = !inPanel; total += inPanel;
    });
    var none = $('[data-none]', box); if (none) none.hidden = total > 0;
  }

  /* ---- the customer's own list ---- */
  var picks = [];
  function toggle(b) {
    var id = b.dataset.pick, had = picks.some(function (p) { return p.id === id; });
    picks = picks.filter(function (p) { return p.id !== id && !(b.dataset.set && p.set === b.dataset.set); });
    if (!had) picks.push({ id: id, set: b.dataset.set || '', name: b.dataset.name, amount: +b.dataset.amount || 0, unit: b.dataset.unit || '' });
    paintPicks();
  }
  function priceOf(p) { return p.amount ? '₹' + inr.format(p.amount) + (p.unit ? ' ' + p.unit : '') : 'Price on consultation'; }
  function paintPicks() {
    $$('[data-pick]').forEach(function (b) {
      var on = String(picks.some(function (p) { return p.id === b.dataset.pick; }));
      if (b.getAttribute('aria-pressed') !== on) b.setAttribute('aria-pressed', on);
    });
    var tray = $('#tray');
    if (!tray) return;
    var open = picks.length > 0;
    if (root.classList.contains('has-picks') !== open) root.classList.toggle('has-picks', open);
    tray.inert = !open;
    if (!open) { tray.removeAttribute('data-open'); $('[data-tray-more]').setAttribute('aria-expanded', 'false'); return; }
    var sum = 0, extra = false;
    picks.forEach(function (p) { if (p.amount && !p.unit) sum += p.amount; else extra = true; });
    $('[data-tray-count]').textContent = picks.length + (picks.length === 1 ? ' service' : ' services');
    $('[data-tray-sum]').textContent = sum ? '₹' + inr.format(sum) + (extra ? '+' : '') : 'Price on consultation';
    var list = $('[data-tray-list]');
    list.textContent = '';
    picks.forEach(function (p) {
      var li = d.createElement('li'), n = d.createElement('span'), a = d.createElement('span'), x = d.createElement('button');
      n.textContent = p.name; a.textContent = priceOf(p);
      x.type = 'button'; x.textContent = 'Remove'; x.setAttribute('data-drop', p.id); x.setAttribute('aria-label', 'Remove ' + p.name);
      li.append(n, a, x); list.append(li);
    });
    var msg = "Hi DECHEN! I'd like to book:\n" + picks.map(function (p) { return '- ' + p.name + ' (' + priceOf(p) + ')'; }).join('\n');
    if (sum) msg += '\nEstimated total: ₹' + inr.format(sum) + (extra ? ' plus items priced at consultation' : '');
    $('[data-tray-send]').href = tray.dataset.wa + '?text=' + encodeURIComponent(msg);
  }

  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a,button');
    if (!t) return;
    if (t.hasAttribute('data-menu-open')) return setMenu(true);
    if (t.hasAttribute('data-menu-close') || (t.tagName === 'A' && t.closest('#site-menu'))) return setMenu(false);
    if (t.dataset.tab) return pickTab(t.closest('[data-prices]'), t.dataset.tab, true);
    if (t.dataset.pick) return toggle(t);
    if (t.dataset.drop) { picks = picks.filter(function (p) { return p.id !== t.dataset.drop; }); return paintPicks(); }
    if (t.hasAttribute('data-tray-clear')) { picks = []; return paintPicks(); }
    if (t.hasAttribute('data-tray-more')) {
      var open = $('#tray').toggleAttribute('data-open');
      t.setAttribute('aria-expanded', String(open));
    }
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('locked')) setMenu(false); });

  /* ---- opening curtain: the lock of hair grows as the page really loads ---- */
  function intro() {
    var el = $('#intro');
    if (!el || root.classList.contains('no-intro')) { root.classList.add('ready'); return; }
    var bar = $('#lock'), done = 0, start = performance.now(), shown = 0;
    var img = $('.hero img'), vid = $('.hero video');
    var jobs = [
      d.fonts ? d.fonts.ready : 1,
      img && !img.complete ? new Promise(function (r) { img.onload = img.onerror = r; }) : 1,
      vid && !calm ? new Promise(function (r) { vid.addEventListener('canplay', r, { once: true }); vid.addEventListener('error', r, { once: true }); }) : 1
    ];
    jobs.forEach(function (j) { Promise.resolve(j).then(function () { done++; }); });
    (function step(now) {
      var t = (now || performance.now()) - start;
      var real = t > 3200 ? 1 : done / jobs.length;
      var goal = Math.min(real, t / 2100);
      shown += (goal - shown) * 0.14;
      if (goal >= 1 && shown > 0.985) shown = 1;
      bar.style.strokeDashoffset = (1 - shown).toFixed(3);
      if (shown < 1) return requestAnimationFrame(step);
      root.classList.add('ready');
      setTimeout(function () { el.remove ? el.setAttribute('hidden', '') : 0; }, 1300);
    })();
  }

  window.__dechen = { arm: arm };
  function boot() {
    arm(); intro();
    var wait;
    new MutationObserver(function () { clearTimeout(wait); wait = setTimeout(arm, 40); })
      .observe($('main') || d.body, { childList: true, subtree: true });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', boot); else boot();
})();
