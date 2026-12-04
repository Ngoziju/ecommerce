document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('bgVideo');
  const toggleBtn = document.getElementById('toggleBtn');

  if (!video) return;

  const playPromise = video.play();

  if (playPromise !== undefined) {
    playPromise.catch(error => {
      console.log("Autoplay was prevented by the browser.", error);
      video.style.display = 'none';
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        toggleBtn.textContent = 'Pause Video';
      } else {
        video.pause();
        toggleBtn.textContent = 'Play Video';
      }
    });

    window.addEventListener('scroll', () => {
      const rect = video.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        if (!video.paused) video.pause();
      } else if (video.paused && toggleBtn.textContent === 'Pause Video') {
        video.play();
      }
    });
  }
});