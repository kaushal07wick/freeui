function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
}

function connectVinylPlayer(player) {
  const audio = player.querySelector("audio");
  const toggle = player.querySelector(".play-toggle");
  const seek = player.querySelector(".seek");
  const elapsed = player.querySelector(".elapsed");
  const duration = player.querySelector(".duration");
  const title = player.querySelector("h1").textContent;
  const message = player.querySelector(".playback-message");
  let playing = false;

  function syncPlayback() {
    const active = !audio.paused && !audio.ended && !audio.error;
    player.dataset.active = String(active);
    player.dataset.playing = String(active && playing);
    toggle.setAttribute("aria-label", (active ? "Pause " : "Play ") + title);
  }

  function syncTime() {
    const hasDuration = Number.isFinite(audio.duration) && audio.duration > 0;
    const position = audio.currentTime || 0;
    elapsed.textContent = formatTime(position);
    duration.textContent = hasDuration ? formatTime(audio.duration) : "–:––";
    seek.disabled = !hasDuration;
    seek.max = hasDuration ? String(audio.duration) : "0";
    seek.value = String(position);
    seek.style.setProperty("--progress", (hasDuration ? position / audio.duration * 100 : 0) + "%");
    seek.setAttribute("aria-valuetext", elapsed.textContent + (hasDuration ? " of " + duration.textContent : ""));
  }

  function showError() {
    playing = false;
    message.textContent = "This track could not be played.";
    syncPlayback();
  }

  toggle.addEventListener("click", async () => {
    if (!audio.paused && !audio.ended) {
      audio.pause();
      return;
    }
    if (audio.ended) audio.currentTime = 0;
    message.textContent = "";
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "AbortError") showError();
    }
  });

  seek.addEventListener("input", () => {
    if (!seek.disabled) audio.currentTime = seek.valueAsNumber;
    syncTime();
  });

  audio.addEventListener("play", syncPlayback);
  audio.addEventListener("playing", () => {
    playing = true;
    message.textContent = "";
    syncPlayback();
  });
  for (const event of ["waiting", "pause", "ended", "emptied"]) {
    audio.addEventListener(event, () => {
      playing = false;
      syncPlayback();
      syncTime();
    });
  }
  for (const event of ["loadedmetadata", "durationchange", "timeupdate", "seeked"]) {
    audio.addEventListener(event, syncTime);
  }
  audio.addEventListener("error", showError);
  if (audio.error) showError();
  syncTime();
  syncPlayback();
  toggle.hidden = false;
  player.querySelector(".seek-controls").hidden = false;
  audio.hidden = true;
}

document.querySelectorAll(".vinyl-player").forEach(connectVinylPlayer);
