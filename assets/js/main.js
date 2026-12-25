/* Ahmed Osama Kandil — portfolio behaviour. Plain JavaScript, no dependencies.
   Works with or without Bootstrap's bundle on the page.
   - light / dark toggle (every .js-theme button) (remembers the choice, follows the system until then)
   - navbar border after scrolling, mobile menu
   - local time in Mansoura
   - contact form that opens the visitor's email app
   - footer year
*/
(function () {
  var root = document.documentElement;
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var COLORS = themeMeta ? { light: themeMeta.getAttribute('content'), dark: themeMeta.getAttribute('data-dark') || themeMeta.getAttribute('content') } : {};

  /* ---------- theme ---------- */
  var toggles = document.querySelectorAll('#themeToggle, .js-theme');
  function applyTheme(t, save) {
    root.setAttribute('data-theme', t);
    if (themeMeta && COLORS[t]) themeMeta.setAttribute('content', COLORS[t]);
    toggles.forEach(function (b) {
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    });
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
  }
  applyTheme(root.getAttribute('data-theme') || 'light', false);
  toggles.forEach(function (b) {
    b.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var follow = function (e) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (err) {}
      if (!saved) applyTheme(e.matches ? 'dark' : 'light', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', follow);
  }

  /* ---------- navbar ---------- */
  var nav = document.getElementById('mainNav');
  var onScroll = function () { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var menu = document.getElementById('navMenu');
  var burger = document.getElementById('navToggle');
  var hasBootstrap = !!window.bootstrap;
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (!hasBootstrap) {
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }
  menu.querySelectorAll('a.nav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      if (hasBootstrap) {
        if (menu.classList.contains('show')) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      } else {
        setMenu(false);
      }
    });
  });

  /* ---------- sidebar: highlight the section being read ---------- */
  var sideLinks = document.querySelectorAll('.side-nav a');
  if (sideLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    sideLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        sideLinks.forEach(function (l) { l.classList.remove('active'); });
        if (byId[e.target.id]) byId[e.target.id].classList.add('active');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- local time ---------- */
  var clock = document.getElementById('clock');
  if (clock && window.Intl && Intl.DateTimeFormat) {
    var fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Cairo' });
    var tick = function () { clock.textContent = "It's " + fmt.format(new Date()) + ' in Mansoura. Open to IT support and help desk roles.'; };
    try { tick(); setInterval(tick, 30000); } catch (e) {}
  }

  /* ---------- contact form: opens the visitor's email app ---------- */
  var form = document.getElementById('mailForm');
  var note = document.getElementById('formNote');
  var defaultNote = note ? note.textContent : '';
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = ['name', 'email', 'message'].map(function (n) { return form.elements[n]; });
      var ok = true;
      fields.forEach(function (f) {
        var valid = f.value.trim() !== '' && (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value.trim()));
        f.parentNode.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) {
        note.textContent = 'Fill in your name, a valid email address and a message.';
        note.classList.add('error');
        return;
      }
      note.textContent = defaultNote;
      note.classList.remove('error');
      var name = fields[0].value.trim(), email = fields[1].value.trim(), msg = fields[2].value.trim();
      var subject = 'Portfolio message from ' + name;
      var body = msg + '\n\n' + name + '\n' + email;
      window.location.href = 'mailto:ahosamakandil@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------- pointer glow (used by the dark Wizard theme) ---------- */
  var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fine && !calm) {
    var px = 0, py = 0, queued = false;
    window.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        root.style.setProperty('--mx', px + 'px');
        root.style.setProperty('--my', py + 'px');
        queued = false;
      });
    }, { passive: true });
  }

  /* ---------- footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
