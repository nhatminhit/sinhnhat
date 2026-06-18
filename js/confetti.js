/**
 * Confetti wrapper — uses canvas-confetti CDN library
 */
const Confetti = (() => {
  function burst() {
    if (typeof confetti === 'undefined') return;
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: ['#FF6B9D', '#C44569', '#FFD93D', '#fff', '#FFB6C1'] });
  }

  function megaBurst() {
    if (typeof confetti === 'undefined') return;
    // Center burst
    confetti({ particleCount: 200, spread: 120, origin: { y: 0.5 }, colors: ['#FF6B9D', '#C44569', '#FFD93D', '#fff'] });
    // Side cannons
    setTimeout(() => {
      confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FF6B9D', '#FFD93D'] });
      confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#C44569', '#fff'] });
    }, 200);
    setTimeout(() => {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.7 }, colors: ['#FF6B9D', '#C44569', '#FFD93D'] });
    }, 500);
  }

  function rain() {
    if (typeof confetti === 'undefined') return;
    const end = Date.now() + 2000;
    const interval = setInterval(() => {
      if (Date.now() > end) { clearInterval(interval); return; }
      confetti({ particleCount: 5, angle: 60, spread: 40, origin: { x: 0 }, colors: ['#FF6B9D', '#FFD93D'] });
      confetti({ particleCount: 5, angle: 120, spread: 40, origin: { x: 1 }, colors: ['#C44569', '#fff'] });
    }, 100);
  }

  return { burst, megaBurst, rain };
})();
