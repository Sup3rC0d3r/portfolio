/* Logo easter egg: hover the logo and the sun drops onto the menu bar, rolls
   off the end, ping-pongs between the screen edge and the page as it falls into the chasm, then pops back. */
(function () {
  var logo = document.getElementById('logo');
  if (!logo || !window.requestAnimationFrame) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SRC = logo.getAttribute('src'), NOSUN = 'images/logo-ridge-nosun.svg';
  new Image().src = NOSUN;
  var busy = false;

  function run() {
    if (busy) return;
    var nav = document.querySelector('nav');
    if (!nav) return;
    busy = true;
    var lr = logo.getBoundingClientRect(), s = lr.width / 100;
    var r = 11 * s, x = lr.left + 74 * s, y = lr.top + 22 * s;   // sun centre in viewport px
    var homeX = x, homeY = y;
    var ball = document.createElement('div');
    ball.className = 'sun-ball';
    ball.style.cssText = 'position:fixed;left:0;top:0;width:' + 2 * r + 'px;height:' + 2 * r +
      'px;margin:' + -r + 'px 0 0 ' + -r + 'px;border-radius:50%;background:#ffa800;z-index:9999;pointer-events:none;will-change:transform;';
    document.body.appendChild(ball);
    logo.setAttribute('src', NOSUN);

    var g = 2600, vx = 0, vy = -260, phase = 'drop', bounces = 0, gutter = false, scale = 1, last = performance.now();
    function squash(right) {
      if (ball.animate) ball.animate([{ borderRadius: '50%' }, { borderRadius: right ? '42% 58% 58% 42% / 50%' : '58% 42% 42% 58% / 50%' }, { borderRadius: '50%' }], { duration: 140 });
    }
    function place() { ball.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'; ball.style.opacity = Math.min(1, scale * 1.6); }
    place();

    function step(now) {
      var dt = Math.min((now - last) / 1000, 0.033); last = now;
      var nr = nav.getBoundingClientRect(), floor = nr.top - r;
      if (phase === 'drop') {
        vy += g * dt; y += vy * dt; x += vx * dt;
        if (y >= floor && x < nr.right) {
          y = floor;
          if (bounces < 2 && vy > 250) { vy = -vy * 0.38; bounces++; vx = 140; }
          else { vy = 0; phase = 'roll'; }
        }
      } else if (phase === 'roll') {
        vx = Math.min(vx + 420 * dt, 650); x += vx * dt; y = floor;
        if (x > nr.right) { phase = 'fall'; gutter = window.innerWidth - nr.right > 2 * r + 12; }
      } else if (phase === 'fall') {
        // Off the menu: ping-pong between the screen edge and the page container,
        // losing momentum each hit, while gravity pulls it down toward the chasm.
        vy = Math.min(vy + 1400 * dt, 520); x += vx * dt; y += vy * dt;
        var wallR = window.innerWidth - r, wallL = (gutter && y > nr.top) ? nr.right + r : r;
        if (x > wallR && vx > 0) { x = wallR; vx = -vx * 0.72; squash(true); }
        else if (x < wallL && vx < 0) { x = wallL; vx = -vx * 0.72; squash(false); }
        if (Math.abs(vx) < 70 || y > window.innerHeight * 0.85) scale = Math.max(scale - 0.9 * dt, 0.05);
        if (scale <= 0.06 || y - r > window.innerHeight) return home();
      }
      place();
      requestAnimationFrame(step);
    }
    function home() {
      // Climb back home: roll up the first slope from the left, hop peak to peak
      // along the ridge line, then settle into place. Points are logo (viewBox) units.
      var L = logo.getBoundingClientRect(), k = L.width / 100;
      function P(X, Y, sc) { return 'translate(' + (L.left + X * k) + 'px,' + (L.top + Y * k) + 'px) scale(' + (sc || 1) + ')'; }
      ball.style.opacity = 1; scale = 1;
      var anim = ball.animate([
        { transform: P(-6, 68, .5), opacity: 0, easing: 'ease-out' },
        { transform: P(4, 68), opacity: 1, offset: .08, easing: 'ease-in-out' },
        { transform: P(20, 24.5), offset: .3, easing: 'ease-out' },   // up the first slope
        { transform: P(33, 8), offset: .41, easing: 'ease-in' },      // hop
        { transform: P(46, 14.5), offset: .52, easing: 'ease-out' },  // tallest peak
        { transform: P(59, 4), offset: .64, easing: 'ease-in' },      // hop
        { transform: P(71, 26.5), offset: .76, easing: 'ease-out' },  // last peak
        { transform: P(73, 15), offset: .87, easing: 'ease-in' },     // little settle hop
        { transform: P(74, 22), offset: .95, easing: 'ease-out' },
        { transform: P(74, 21) , offset: .975, easing: 'ease-in' },
        { transform: P(74, 22) }
      ], { duration: 1400, fill: 'forwards' });
      anim.onfinish = function () {
        logo.setAttribute('src', SRC);
        setTimeout(function () { ball.remove(); busy = false; }, 60);
      };
    }
    requestAnimationFrame(step);
  }
  logo.addEventListener('mouseenter', run);
  logo.addEventListener('click', run);
})();
