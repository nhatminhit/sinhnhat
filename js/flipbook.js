/**
 * Flipbook core — page flip, navigation, stars, hearts, init
 */
document.addEventListener('DOMContentLoaded', () => {
  const book = document.getElementById('book');
  const pages = Array.from(book.querySelectorAll('.page'));
  const navPrev = document.getElementById('navPrev');
  const navNext = document.getElementById('navNext');
  const pageIndicator = document.getElementById('pageIndicator');
  const startOverlay = document.getElementById('startOverlay');
  const startBtn = document.getElementById('startBtn');
  const replayBtn = document.getElementById('replayBtn');

  let currentPage = -1; // -1 = cover closed
  const totalPages = pages.length;

  // === STARS BACKGROUND ===
  function createStars() {
    const container = document.getElementById('starsBg');
    if (!container) return;
    for (let i = 0; i < 60; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 3 + 1;
      star.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        --dur: ${Math.random() * 3 + 2}s;
        animation-delay: ${Math.random() * 3}s;
      `;
      container.appendChild(star);
    }
  }

  // === PAGE DOTS ===
  function createDots() {
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('div');
      dot.className = 'page-dot';
      dot.addEventListener('click', () => goToPage(i));
      pageIndicator.appendChild(dot);
    }
  }

  function updateDots() {
    const dots = pageIndicator.querySelectorAll('.page-dot');
    dots.forEach((d, i) => d.classList.toggle('active', i === currentPage));
  }

  // === FLIP LOGIC ===
  function goToPage(index) {
    if (index < 0 || index >= totalPages) return;
    if (index === currentPage) return;

    // Flip pages
    pages.forEach((page, i) => {
      page.classList.remove('page-active', 'flipping');

      if (i < index) {
        // Pages before target: already flipped
        page.style.transform = 'rotateY(-180deg)';
        page.style.zIndex = totalPages - i;
      } else if (i === index) {
        // Current page: face up
        page.style.transform = 'rotateY(0deg)';
        page.style.zIndex = totalPages + 1;
        page.classList.add('page-active');
      } else {
        // Pages after target: face up, behind
        page.style.transform = 'rotateY(0deg)';
        page.style.zIndex = totalPages - i;
      }
    });

    currentPage = index;
    updateDots();
    updateArrows();
    onPageEnter(index);
  }

  function flipNext() {
    if (currentPage < totalPages - 1) {
      pages[currentPage]?.classList.add('flipping');
      goToPage(currentPage + 1);
    }
  }

  function flipPrev() {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  }

  function updateArrows() {
    navPrev.classList.toggle('disabled', currentPage <= 0);
    navNext.classList.toggle('disabled', currentPage >= totalPages - 1);
  }

  // === PAGE ENTER EFFECTS ===
  function onPageEnter(index) {
    // Cover page: open the book
    if (index === 0) {
      // Book opening animation
      book.style.transition = 'transform 0.8s ease';
      book.style.transform = 'rotateY(-5deg)';
      setTimeout(() => book.style.transform = '', 800);
    }

    // First page after cover: confetti
    if (index === 1) {
      setTimeout(() => Confetti.burst(), 400);
    }

    // Candle page: auto blow after 1.5s
    if (pages[index]?.id === 'page8') {
      setTimeout(() => Candle.blowAll(), 3500);
    }

    // Final page: hearts + fireworks
    if (pages[index]?.id === 'pageFinal') {
      spawnHearts();
      setTimeout(() => {
        Fireworks.burst();
        Confetti.rain();
      }, 800);
    }
  }

  // === HEARTS ===
  function spawnHearts() {
    const container = document.getElementById('heartsContainer');
    if (!container) return;
    container.innerHTML = '';
    const emojis = ['❤️', '💕', '💖', '💗', '💘', '🌸', '✨'];

    for (let i = 0; i < 25; i++) {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      heart.style.cssText = `
        left: ${Math.random() * 100}%;
        --size: ${Math.random() * 20 + 16}px;
        --dur: ${Math.random() * 3 + 4}s;
        --delay: ${Math.random() * 3}s;
        --rot: ${Math.random() * 60 - 30}deg;
      `;
      container.appendChild(heart);
    }
  }

  // === NAVIGATION ===
  navPrev.addEventListener('click', flipPrev);
  navNext.addEventListener('click', flipNext);

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); flipNext(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); flipPrev(); }
  });

  // Touch/swipe
  let touchStartX = 0;
  let touchStartY = 0;
  book.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  book.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0) flipNext(); else flipPrev();
    }
  }, { passive: true });

  // Mouse wheel
  let wheelTimeout;
  book.addEventListener('wheel', (e) => {
    e.preventDefault();
    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => {
      if (e.deltaY > 0 || e.deltaX > 0) flipNext(); else flipPrev();
    }, 50);
  }, { passive: false });

  // Click on cover to open
  pages[0]?.addEventListener('click', () => {
    if (currentPage === 0) flipNext();
  });

  // Replay
  replayBtn?.addEventListener('click', () => {
    goToPage(0);
  });

  // === START OVERLAY ===
  startBtn?.addEventListener('click', () => {
    startOverlay.classList.add('hidden');
    Music.play();
    Fireworks.start();
    goToPage(0);
  });

  // === INIT ===
  function init() {
    createStars();
    createDots();

    // Hide all pages initially
    pages.forEach(page => {
      page.style.transform = 'rotateY(0deg)';
      page.classList.remove('page-active');
    });

    Fireworks.init();
    Candle.init();
    Music.init();
    updateArrows();
  }

  init();
});
