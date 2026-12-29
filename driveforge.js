(() => {
  const demo = document.querySelector('.driveforge-demo');
  const video = demo.querySelector('video');
  const button = demo.querySelector('button');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Scrolling away should pause playback without losing the visitor's choice.
  let wantsPlayback = !reducedMotion.matches;
  let inView = !('IntersectionObserver' in window);

  function updateButton() {
    button.classList.toggle('playing', !video.paused);
    button.setAttribute('aria-label', video.paused ? button.dataset.play : button.dataset.pause);
  }

  function syncPlayback() {
    if (wantsPlayback && inView && !document.hidden) {
      video.play().catch(updateButton);
    } else {
      video.pause();
    }
  }

  video.muted = true;
  video.controls = false;
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
  updateButton();
  button.hidden = false;
  button.addEventListener('click', () => {
    wantsPlayback = video.paused;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener?.('change', () => {
    wantsPlayback = !reducedMotion.matches;
    syncPlayback();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }).observe(video);
  } else {
    syncPlayback();
  }
})();
