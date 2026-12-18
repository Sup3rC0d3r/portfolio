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
    actx(); if (!mobile0()) sfx.whistle();   // no rolling sound (his call)
    var lr = logo.getBoundingClientRect(), s = lr.width / 100;
    var r = 11 * s, x = lr.left + 74 * s, y = lr.top + 22 * s;   // sun centre in viewport px
    var homeX = x, homeY = y;
    var ball = document.createElement('div');
    ball.className = 'sun-ball';
    ball.style.cssText = 'position:fixed;left:0;top:0;width:' + 2 * r + 'px;height:' + 2 * r +
      'px;margin:' + -r + 'px 0 0 ' + -r + 'px;border-radius:50%;background:#ffa800;z-index:9999;pointer-events:none;will-change:transform;';
    document.body.appendChild(ball);
    logo.setAttribute('src', NOSUN);

    var cta = document.querySelector('#menu li.connect > a');
    var mobile = window.innerWidth <= 800, back = false;
    // Phones: what the sun can land on (the menu is pinned to the top, out of reach).
    var PLATS = '#siteHeader .sub, .m-hero, .m-home a, main .col, main .sectionBG, main .feature, main .connect-wrap';
    var wallHit = false, labelHit = false, air = 0, whistled = false;   // phones: right-wall bounce, then the page label bounce
    var g = 2600, vx = 0, vy = -260, phase = mobile ? 'mslope' : 'drop', mt = 0, py0 = y, bounces = 0, gutter = false, scale = 1, last = performance.now();
    function squash(right) {
      if (ball.animate) ball.animate([{ borderRadius: '50%' }, { borderRadius: right ? '42% 58% 58% 42% / 50%' : '58% 42% 42% 58% / 50%' }, { borderRadius: '50%' }], { duration: 140 });
    }
    function place() { ball.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')'; ball.style.opacity = Math.min(1, scale * 1.6); }
    place();

    function step(now) {
      var dt = Math.min((now - last) / 1000, 0.033); last = now;
      var nr = nav.getBoundingClientRect(), floor = nr.top - r;
      if (phase === 'mslope') {
        // Phones: roll down the logo's right slope, gathering speed.
        var k0 = lr.width / 100, path = [[74, 22], [72, 26.5], [109.5, 76]];
        mt += dt; var u = Math.min(mt / .6, 1), e = u * u;
        var segA = 2.4 / 61.4, q;          // share of path length on the short first leg
        if (e < segA) { q = e / segA; x = lr.left + (74 + (72 - 74) * q) * k0; y = lr.top + (22 + 4.5 * q) * k0; }
        else { q = (e - segA) / (1 - segA); x = lr.left + (72 + 37.5 * q) * k0; y = lr.top + (26.5 + 49.5 * q) * k0; }
        if (u >= 1) { phase = 'mfree'; vx = 170; vy = 300; }
        sfx.roll(.35 + .5 * u);
        py0 = y; place(); requestAnimationFrame(step); return;
      }
      if (phase === 'mfree') {
        // Phones: free physics. Land on the label, roll right, bounce off the
        // screen edge, drop onto the first card, roll left into its label, bounce back and roll off the right side.
        vy += g * dt; x += vx * dt; y += vy * dt; var ground = false; air += dt;
        var plats = [].slice.call(document.querySelectorAll(PLATS)).map(function (el) { return el.getBoundingClientRect(); })
          .filter(function (pl) { return pl.width > 0 && pl.height > 0; });
        plats.forEach(function (pl) {
          if (vy > 0 && x >= pl.left && x <= pl.right && y + r >= pl.top && py0 + r <= pl.top + 2) {
            y = pl.top - r; ground = true; if (vy > 120) sfx.thud(vy); air = 0; whistled = false;
            if (vy > 220) { vy = -vy * 0.32; squash(false); } else vy = 0;
            if (Math.abs(vx) < 230) vx = vx < 0 ? -230 : 230;   // keep it rolling
          }
        });
        // Bounce off the right screen edge once; after the label bounce, let it sail off.
        if (!labelHit && x + r > window.innerWidth && vx > 0) { x = window.innerWidth - r; sfx.thud(vx); vx = -vx * 0.85; wallHit = true; squash(true); }
        // Rolling back left across the first card, bounce off the block label (or the left edge on Start Here).
        if (wallHit && !labelHit && vx < 0) {
          var lab = document.querySelector('#pageHeader'), lb = lab && lab.getBoundingClientRect(); if (lb && !lb.width) lb = null;
          if (lb && lb.width && x - r <= lb.right && x > lb.left && y + r > lb.top + 2 && y - r < lb.bottom) {
            x = lb.right + r; sfx.thud(vx); vx = Math.max(-vx * 0.85, 260); labelHit = true; squash(false);
          } else if (!lb && x - r <= 12) { x = 12 + r; sfx.thud(vx); vx = Math.max(-vx * 0.85, 260); labelHit = true; squash(false); }
        }
        if (air > .12 && vy > 150 && !whistled) { whistled = true; sfx.whistle(); }
        sfx.roll(ground ? Math.min(1, Math.abs(vx) / 450) : 0);
        py0 = y;
        if (x + r < 0 || x - r > window.innerWidth || y - r > window.innerHeight) return home();
        place(); requestAnimationFrame(step); return;
      }
      if (phase === 'drop') {
        vy += g * dt; y += vy * dt; x += vx * dt;
        if (y >= floor && x < nr.right) {
          y = floor; sfx.thud(vy);
          if (bounces < 2 && vy > 250) { vy = -vy * 0.38; bounces++; vx = 140; }
          else { vy = 0; phase = 'roll'; }
        }
      } else if (phase === 'roll') {
        if (!back) vx = Math.min(vx + 420 * dt, 650); else vx = Math.max(vx - 300 * dt, -560);
        x += vx * dt; y = floor; sfx.roll(Math.min(1, Math.abs(vx) / 600));
        if (cta && x + r > cta.getBoundingClientRect().left) cta.classList.add('sun-over');   // stays gold until the sun is home
        if (mobile && !back && x + r >= nr.right) {           // phones: bump the edge and roll back across the menu
          x = nr.right - r; sfx.thud(vx); vx = -vx * 0.8; back = true; squash(true);
        }
        if (!back && x > nr.right) { sfx.roll(0); sfx.whistle(); phase = 'fall'; gutter = window.innerWidth - nr.right > 2 * r + 12; }
        if (back && x < nr.left) { phase = 'fall'; gutter = false; }   // off the left end
      } else if (phase === 'fall') {
        // Off the menu: ping-pong between the screen edge and the page container,
        // losing momentum each hit, while gravity pulls it down toward the chasm.
        vy = Math.min(vy + 1400 * dt, 520); x += vx * dt; y += vy * dt;
        var wallR = window.innerWidth - r, wallL = (gutter && y > nr.top) ? nr.right + r : r;
        if (back) { if (x + r < 0 || y - r > window.innerHeight) return home(); }   // phones: sail off the left side
        else if (x > wallR && vx > 0) { x = wallR; sfx.thud(vx * .8); vx = -vx * 0.72; squash(true); }
        else if (x < wallL && vx < 0) { x = wallL; sfx.thud(vx * .8); vx = -vx * 0.72; squash(false); }
        if (Math.abs(vx) < 70 || y > window.innerHeight * 0.85) scale = Math.max(scale - 0.9 * dt, 0.05);
        if (scale <= 0.06 || y - r > window.innerHeight) return home();
      }
      place();
      requestAnimationFrame(step);
    }
    function home() {
      // Fall in from above the screen, land at the foot of the logo, climb the ridge peak to peak,
      // settle into place, then burst rays and play a little chiptune.
      var L = logo.getBoundingClientRect(), k = L.width / 100;
      var midX = -(L.left / 2) / k;                    // halfway between the screen edge and the logo, in logo units
      var top = -(L.top + 3 * r) / k;                  // just above the top of the screen
      var sky = (r + 6 - L.top) / k;                   // apex of the big bounce: just under the top of the screen
      function P(X, Y, sc) { return 'translate(' + (L.left + X * k) + 'px,' + (L.top + Y * k) + 'px) scale(' + (sc || 1) + ')'; }
      ball.style.opacity = 1; scale = 1; sfx.roll(0); sfx.whistle();
      // Each hop is a true projectile arc under one constant gravity: we give the
      // take-off point, the landing point and how high it peaks, and solve for timing.
      var G = 2400;
      function X(u) { return L.left + u * k; } function Y(u) { return L.top + u * k; }
      var pts = [                       // [landing x, landing y, apex y] in logo units
        [-8, 72, top],                  // fall in from above, hit the lower slope
        [20, 24.5, sky],                // huge bounce almost to the top of the screen, land on the first peak
        [46, 14.5, 2],                  // hop to the second (tallest) peak
        [74, 22, -4],                   // hop home
        [74, 22, 8], [74, 22, 16]       // two settling bounces
      ];
      var segs = [], px = X(midX), py = Y(top), T = 0;
      pts.forEach(function (q) {
        var x1 = X(q[0]), y1 = Y(q[1]), ya = Math.min(Y(q[2]), py, y1);
        var t1 = Math.sqrt(2 * (py - ya) / G), t2 = Math.sqrt(2 * (y1 - ya) / G);
        segs.push({ x0: px, x1: x1, ya: ya, t1: t1, d: t1 + t2, s: T });
        T += t1 + t2; px = x1; py = y1;
      });
      var t0 = performance.now(), seg = 0;
      (function fly(now) {
        var t = (now - t0) / 1000;
        while (seg < segs.length - 1 && t > segs[seg].s + segs[seg].d) { sfx.thud(G * (segs[seg].d - segs[seg].t1)); seg++; }
        var g1 = segs[seg], u = Math.min(t - g1.s, g1.d);
        x = g1.x0 + (g1.x1 - g1.x0) * (u / g1.d);
        y = g1.ya + 0.5 * G * (u - g1.t1) * (u - g1.t1);
        place();
        if (t < T) requestAnimationFrame(fly); else done();
      })(t0);
      function done() {
        logo.setAttribute('src', SRC);
        if (cta) cta.classList.remove('sun-over');
        sfx.thud(G * (segs[segs.length - 1].d - segs[segs.length - 1].t1)); sfx.stop();
        rays(L.left + 74 * k, L.top + 22 * k, r);
        ditty();
        setTimeout(function () { ball.remove(); busy = false; }, 60);
      }
    }
    requestAnimationFrame(step);
  }

  // Playful sunburst: short gold rays shoot out from the sun and fade.
  function rays(cx, cy, r) {
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;left:' + cx + 'px;top:' + cy + 'px;width:0;height:0;z-index:9999;pointer-events:none;';
    for (var i = 0; i < 10; i++) {
      var ray = document.createElement('span'), a = i * 36;
      ray.style.cssText = 'position:absolute;left:' + (-r * .14) + 'px;top:0;width:' + (r * .28) + 'px;height:' + (r * 1.3) +
        'px;border-radius:' + r + 'px;background:#ffa800;transform-origin:50% 0;';
      wrap.appendChild(ray);
      ray.animate([
        { transform: 'rotate(' + a + 'deg) translateY(' + r * 1.05 + 'px) scaleY(.2)', opacity: 0 },
        { transform: 'rotate(' + a + 'deg) translateY(' + r * 1.5 + 'px) scaleY(1)', opacity: 1, offset: .35 },
        { transform: 'rotate(' + (a + 12) + 'deg) translateY(' + r * 2.6 + 'px) scaleY(.4)', opacity: 0 }
      ], { duration: 900, delay: (i % 2) * 70, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
    }
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 1000);
  }

  // Little 8-bit "you made it" sounds; one is picked at random each page load.
  // Browsers only allow sound after the visitor has clicked or tapped somewhere
  // on the page, so a hover alone may play silently.
  var ac;
  function actx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = ac || new AC();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(t, f, len, type, vol, f2) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || .05, t + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + .03);
    return o;
  }
  var SOUNDS = [
    function coin(t) { var n = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5], l = [.08, .08, .08, .14, .07, .22];
      n.forEach(function (f, i) { tone(t, f, l[i]); t += l[i] * .9; }); },
    function powerUp(t) { var o = tone(t, 220, .55, 'square', .045, 1760), lfo = ac.createOscillator(), lg = ac.createGain();
      lfo.frequency.value = 28; lg.gain.value = 40; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + .6);
      tone(t + .5, 1760, .18, 'triangle', .06); },
    function fanfare(t) { var n = [392, 523.25, 659.25, 783.99, 659.25, 783.99], l = [.1, .1, .1, .18, .09, .4];
      n.forEach(function (f, i) { tone(t, f, l[i], 'square', .045); tone(t, f / 2, l[i], 'triangle', .05); t += l[i]; }); },
    function sparkle(t) { [1046.5, 1318.5, 1568, 2093, 2637].forEach(function (f, i) { var s = t + i * .07;
      tone(s, f, .6, 'sine', .07); tone(s + .18, f, .5, 'sine', .025); }); },
    function boop(t) { tone(t, 140, .28, 'sine', .12, 520); tone(t + .3, 880, .09, 'square', .045); tone(t + .4, 1318.5, .2, 'square', .045); }
  ];
  // Ball sound effects: a falling whistle, a thud on each impact (louder when harder),
  // and a soft rumble while it rolls.
  function mobile0() { return window.innerWidth <= 800; }
  var bed, bedGain;
  // He kept only the ending ditty: whistle, thuds and rumble are switched off.
  var SFX_ON = false;
  var sfx = {
    whistle: function () { try { if (SFX_ON && live()) tone(ac.currentTime, 1250, .45, 'sine', .022, 380); } catch (e) {} },
    thud: function (v) {
      try { if (!SFX_ON || !live()) return; v = Math.abs(v); if (v < 60) return;
        var t = ac.currentTime, vol = Math.min(.16, .02 + v / 9000);
        tone(t, 150 + Math.min(v, 1500) * .06, .16, 'sine', vol, 50);
        tone(t, 1400, .025, 'triangle', vol * .25);
      } catch (e) {}
    },
    start: function () {
      // A little "zoom": two slightly detuned tones whose pitch rises with the ball's speed.
      try { if (!live() || bed) return;
        var o1 = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter();
        o1.type = 'triangle'; o2.type = 'sawtooth'; o1.frequency.value = 300; o2.frequency.value = 302;
        var g2 = ac.createGain(); g2.gain.value = .25;
        lp.type = 'lowpass'; lp.frequency.value = 1800;
        bedGain = ac.createGain(); bedGain.gain.value = 0;
        o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(bedGain); bedGain.connect(ac.destination);
        o1.start(); o2.start(); bed = { o1: o1, o2: o2, stop: function (t) { o1.stop(t); o2.stop(t); } };
      } catch (e) {}
    },
    roll: function (lvl) {
      try { if (!bedGain) return; var t = ac.currentTime, f = 320 + lvl * 560;
        bedGain.gain.setTargetAtTime(lvl > .02 ? .025 + lvl * .05 : 0, t, .04);
        bed.o1.frequency.setTargetAtTime(f, t, .06); bed.o2.frequency.setTargetAtTime(f * 1.008, t, .06);
      } catch (e) {}
    },
    stop: function () { try { if (bed) { bedGain.gain.setTargetAtTime(0, ac.currentTime, .03); bed.stop(ac.currentTime + .2); } } catch (e) {} bed = bedGain = null; }
  };
  function live() { return ac && ac.state !== 'closed'; }
  // Phones only allow sound that starts from a tap, so wake the audio on the first touch.
  ['touchend', 'pointerdown', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () { try { actx(); } catch (e) {} }, { passive: true });
  });
  var pick = SOUNDS[Math.floor(Math.random() * SOUNDS.length)];
  function ditty() {
    try { if (actx()) pick(ac.currentTime + .02); } catch (e) {}
  }

  // Desktop: play it once on its own the first time someone visits the site.
  // (Browsers keep it silent until the visitor has clicked somewhere.)
  try {
    if (window.innerWidth > 800 && !localStorage.getItem('sunSeen')) {
      localStorage.setItem('sunSeen', '1');
      window.addEventListener('load', function () { setTimeout(run, 1200); });
      if (document.readyState === 'complete') setTimeout(run, 1200);
    }
  } catch (e) {}
  logo.addEventListener('mouseenter', run);
  logo.addEventListener('click', run);
  window.sunRun = run;
})();
