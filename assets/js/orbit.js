// Keep the binary below the fixed navigation bar, including the expanded menu.
(() => {
  const hero = document.getElementById('hero');
  const video = hero.querySelector('.orbit video');
  const navbar = document.getElementById('navbar');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (navbar) {
    const fit = () => hero.style.setProperty('--nav-height', navbar.getBoundingClientRect().height + 'px');
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(navbar);
  }

  function showPoster() {
    video.hidden = true;
  }

  function playback() {
    if (reduced.matches || navigator.connection?.saveData) {
      video.pause();
      video.replaceChildren();
      video.load();
      showPoster();
      return;
    }

    // Add sources only when motion is enabled. The poster also works without JS.
    if (!video.childElementCount) {
      const formats = [['webm', 'video/webm; codecs="vp9"'], ['mp4', 'video/mp4']];
      for (const [format, type] of formats) {
        const source = document.createElement('source');
        source.type = type;
        source.src = video.dataset[format];
        if (format === 'mp4') source.addEventListener('error', showPoster);
        video.appendChild(source);
      }
    }

    video.hidden = false;
    video.play().catch(error => {
      if (error.name === 'NotAllowedError') {
        document.addEventListener('pointerdown', playback, {once: true});
      } else if (error.name !== 'AbortError') {
        showPoster();
      }
    });
  }

  video.muted = true;
  video.playsInline = true;
  video.addEventListener('error', showPoster);
  reduced.addEventListener('change', playback);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && video.paused && !video.hidden) playback();
  });
  playback();
})();
