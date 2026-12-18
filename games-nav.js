/* mbar332 github – spoločné prepínanie medzi hrami (Created by Mbar332)
   Použitie v hre: <div data-mbar-games></div> + <script src="/games-nav.js" defer></script>
   Nová hra = pridaj jeden riadok do GAMES nižšie. */
(function () {
  var GAMES = [
    { id: 'wq', name: 'World Question 2026', icon: '🧠', href: '/world-question-2026/' },
    { id: 'sf', name: 'Sliepkový front', icon: '🎯', href: '/sliepkovy-front/' },
    { id: 'sl', name: 'Slovíčko', icon: '🔤', href: '/slovicko/' }
  ];
  var HUB = { name: 'Všetky hry', icon: '🏠', href: '/' };

  var path = location.pathname;
  var current = null;
  for (var i = 0; i < GAMES.length; i++) {
    if (path.indexOf(GAMES[i].href) === 0) { current = GAMES[i]; break; }
  }

  var css =
    '.mbar-games{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:10px 0;font-family:inherit}' +
    '.mbar-games .mbar-lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.75;width:100%;text-align:center}' +
    '.mbar-games a{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;text-decoration:none;' +
    'font-size:14px;font-weight:700;color:#fff;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.28);' +
    'backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:background .15s,transform .1s;touch-action:manipulation}' +
    '.mbar-games a:hover{background:rgba(255,255,255,.22)}' +
    '.mbar-games a:active{transform:scale(.96)}' +
    '.mbar-games a.mbar-hub{background:linear-gradient(90deg,rgba(255,213,74,.25),rgba(255,138,61,.25));border-color:rgba(255,213,74,.6)}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function render(el) {
    var html = '<span class="mbar-lbl">' + esc(el.getAttribute('data-mbar-games') || 'Ďalšie hry') + '</span>';
    for (var i = 0; i < GAMES.length; i++) {
      var g = GAMES[i];
      if (g === current) continue;
      html += '<a href="' + g.href + '">' + g.icon + ' ' + esc(g.name) + '</a>';
    }
    html += '<a class="mbar-hub" href="' + HUB.href + '">' + HUB.icon + ' ' + esc(HUB.name) + '</a>';
    el.classList.add('mbar-games');
    el.innerHTML = html;
  }

  function init() {
    var els = document.querySelectorAll('[data-mbar-games]');
    for (var i = 0; i < els.length; i++) render(els[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
