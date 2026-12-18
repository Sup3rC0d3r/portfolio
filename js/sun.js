/* Logo easter egg: hover the logo and the sun drops onto the menu bar,
   rolls along it, falls off the end, then pops back into place. */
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

    var g = 2600, vx = 0, vy = -260, phase = 'drop', bounces = 0, last = performance.now();
    function place() { ball.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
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
        if (x > nr.right) phase = 'fall';            // centre is past the ledge
      } else if (phase === 'fall') {
        vy += g * dt; x += vx * dt; y += vy * dt;
        if (y - r > window.innerHeight || x - r > window.innerWidth) return home();
      }
      place();
      requestAnimationFrame(step);
    }
    function home() {
      x = homeX; y = homeY;
      ball.style.transition = 'none';
      ball.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(0)';
      ball.offsetWidth; // reflow
      ball.style.transition = 'transform .45s cubic-bezier(.3,1.8,.5,1)';
      ball.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(1)';
      setTimeout(function () {
        logo.setAttribute('src', SRC);
        setTimeout(function () { ball.remove(); busy = false; }, 60);
      }, 480);
    }
    requestAnimationFrame(step);
  }
  logo.addEventListener('mouseenter', run);
  logo.addEventListener('click', run);
})();
