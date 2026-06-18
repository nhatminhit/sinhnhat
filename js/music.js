/**
 * Music control — auto-start on user interaction, fade in/out
 */
const Music = (() => {
  let audio;
  let playing = false;

  function init() {
    audio = document.getElementById('bgMusic');
    if (!audio) return;
    const btn = document.getElementById('musicBtn');
    if (btn) btn.addEventListener('click', toggle);
  }

  function play() {
    if (!audio) return;
    audio.volume = 0;
    audio.play().then(() => {
      playing = true;
      updateBtn(true);
      fadeIn();
    }).catch(e => console.log('Music error:', e));
  }

  function pause() {
    fadeOut().then(() => {
      audio.pause();
      playing = false;
      updateBtn(false);
    });
  }

  function toggle() {
    if (playing) pause(); else play();
  }

  function fadeIn() {
    const target = 0.5;
    const step = () => {
      audio.volume = Math.min(audio.volume + 0.03, target);
      if (audio.volume < target) requestAnimationFrame(step);
    };
    step();
  }

  function fadeOut() {
    return new Promise(resolve => {
      const step = () => {
        audio.volume = Math.max(audio.volume - 0.05, 0);
        if (audio.volume > 0) requestAnimationFrame(step); else resolve();
      };
      step();
    });
  }

  function updateBtn(isPlaying) {
    const btn = document.getElementById('musicBtn');
    if (!btn) return;
    btn.classList.toggle('playing', isPlaying);
  }

  return { init, play, toggle };
})();
