document.getElementById('year').textContent = new Date().getFullYear();

// The speaker badge swings to rest on load, then leans toward the pointer.
// A time-based damped spring, so it moves the same on 60Hz and 120Hz screens.
(function () {
  var hang = document.querySelector('[data-hang]');
  if (!hang || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var STIFFNESS = 38;   // 1/s^2
  var DAMPING = 4.2;    // 1/s
  var rest = window.matchMedia('(max-width: 860px)').matches ? -1.5 : -2;
  var angle = rest;      // start where CSS already painted it: no snap
  var velocity = -30;    // deg/s: a gentle push that becomes the opening swing
  var target = rest;
  var last = 0;
  var running = false;
  var hero = hang.closest('.hero');

  function step(now) {
    var dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;
    velocity += (-(angle - target) * STIFFNESS - velocity * DAMPING) * dt;
    angle += velocity * dt;
    hang.style.transform = 'rotate(' + angle.toFixed(3) + 'deg)';
    if (Math.abs(velocity) > 0.02 || Math.abs(target - angle) > 0.01) {
      requestAnimationFrame(step);
    } else {
      running = false;
      last = 0;
    }
  }
  function kick() {
    if (!running) { running = true; requestAnimationFrame(step); }
  }

  if (hero && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var box = hang.getBoundingClientRect();
      var dx = (e.clientX - (box.left + box.width / 2)) / window.innerWidth;
      target = rest + Math.max(-1, Math.min(1, dx * 2)) * 3;
      kick();
    });
    hero.addEventListener('pointerleave', function () { target = rest; kick(); });
  }
  kick();
})();
