/**
 * Candle — auto blow on page enter, no mic needed
 */
const Candle = (() => {
  let blown = false;

  function init() {
    addSprinkles();
  }

  function addSprinkles() {
    const container = document.querySelector('.sprinkles');
    if (!container) return;
    const colors = ['#FF6B9D', '#FFD93D', '#C44569', '#87CEEB', '#98FB98', '#DDA0DD'];
    for (let i = 0; i < 20; i++) {
      const s = document.createElement('div');
      s.className = 'sprinkle';
      s.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        transform: rotate(${Math.random() * 360}deg);
      `;
      container.appendChild(s);
    }
  }

  function blowAll() {
    if (blown) return;
    blown = true;

    const flames = document.querySelectorAll('.flame');
    flames.forEach((flame, i) => {
      setTimeout(() => {
        flame.classList.add('blown');
        const smoke = flame.parentElement.querySelector('.smoke');
        if (smoke) smoke.classList.add('visible');
      }, i * 250);
    });

    setTimeout(() => {
      Fireworks.burst();
      Confetti.megaBurst();
    }, flames.length * 250 + 300);
  }

  return { init, blowAll };
})();
