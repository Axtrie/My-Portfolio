
(function () {
    const STORAGE_KEY = "axtrie_music_state";
  
    let saved = {};
  
    try {
      saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
    } catch (error) {}
  
    const audio = new Audio("audio/hush.mp3");
  
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = Math.min(0.1, Math.max(0, saved.volume ?? 0.05));
    audio.muted = saved.muted ?? false;
  
    window.axtrieAudio = audio;
  
    function saveState() {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
          time: audio.currentTime,
          volume: audio.volume,
          muted: audio.muted,
          playing: !audio.paused
        }));
      } catch (error) {}
    }
  
    function startMusic() {
      if (!audio.paused) return;
  
      audio.play().catch(() => {});
    }
  
    audio.addEventListener("loadedmetadata", function () {
      if (
        Number.isFinite(saved.time) &&
        saved.time >= 0 &&
        saved.time < audio.duration
      ) {
        audio.currentTime = saved.time;
      }
  
      if (saved.playing !== false) {
        startMusic();
      }
    }, { once: true });
  
    audio.addEventListener("timeupdate", saveState);
    audio.addEventListener("volumechange", saveState);
    window.addEventListener("pagehide", saveState);
  
    window.addEventListener("pageshow", function () {
      if (saved.playing !== false) {
        startMusic();
      }
    });
  
    document.addEventListener("click", startMusic, { once: true });
  
    if (audio.readyState >= 1 && saved.playing !== false) {
      startMusic();
    }
  })();  