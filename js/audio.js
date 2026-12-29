/* ==========================================================================
   Interwoven — Universal PCM WAV Audio Engine (Male & Female Voice Support)
   - Supports Qwen3-TTS per-character voices (Roy, Ethan, Kai, Serena, Cherry)
     and dual Female (_f.wav) / Male (_m.wav) clips for vocabulary & player lines
   - Plays universal 16kHz PCM .wav via HTML5 <audio> + Web Audio API backup
   ========================================================================== */

window.Interwoven = window.Interwoven || {};

window.Interwoven.Audio = (function () {
  const GENDER_KEY = "interwoven_voice_gender_v1";
  let voiceGender = "female"; // "female" | "male"
  let sharedAudio = null;
  let activeSourceNode = null;
  let activeListeners = new Set();
  let audioCtx = null;

  try {
    const saved = localStorage.getItem(GENDER_KEY);
    if (saved === "male" || saved === "female") voiceGender = saved;
  } catch (e) {}

  function assetBase() {
    return window.INTERWOVEN_BASE || "";
  }

  function getVoiceGender() {
    return voiceGender;
  }

  function setVoiceGender(gender) {
    if (gender !== "male" && gender !== "female") return;
    voiceGender = gender;
    try {
      localStorage.setItem(GENDER_KEY, gender);
    } catch (e) {}
  }

  function getAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getPlayer() {
    if (!sharedAudio) {
      sharedAudio = new Audio();
      sharedAudio.preload = "auto";
    }
    return sharedAudio;
  }

  function notifySpeaking(isSpeaking) {
    activeListeners.forEach((fn) => {
      try {
        fn(isSpeaking);
      } catch (e) {}
    });
  }

  function stop() {
    if (sharedAudio) {
      try {
        sharedAudio.pause();
        sharedAudio.currentTime = 0;
      } catch (e) {}
    }
    if (activeSourceNode) {
      try {
        activeSourceNode.stop();
        activeSourceNode.disconnect();
      } catch (e) {}
      activeSourceNode = null;
    }
    if ("speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    }
    notifySpeaking(false);
  }

  function playViaWebAudio(url, slow) {
    const ctx = getAudioContext();
    if (!ctx) {
      notifySpeaking(false);
      return;
    }
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.arrayBuffer();
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((audioBuf) => {
        if (activeSourceNode) {
          try { activeSourceNode.stop(); } catch (e) {}
        }
        const src = ctx.createBufferSource();
        src.buffer = audioBuf;
        src.playbackRate.value = slow ? 0.78 : 1.0;
        src.connect(ctx.destination);
        activeSourceNode = src;
        src.onended = () => {
          if (activeSourceNode === src) activeSourceNode = null;
          notifySpeaking(false);
        };
        notifySpeaking(true);
        src.start(0);
      })
      .catch(() => {
        notifySpeaking(false);
      });
  }

  function resolveClipFile(clipId, gender) {
    const manifest = window.Interwoven.CUSTOM_AUDIO_FILES || {};
    if (!clipId) return null;
    const suffix = gender === "male" ? "_m" : "_f";
    if (manifest[`${clipId}${suffix}`]) return manifest[`${clipId}${suffix}`];
    if (manifest[clipId]) return manifest[clipId];
    return null;
  }

  function speak(text, options = {}) {
    const { clipId = null, slow = false, gender = null } = options;
    stop();
    if (!text && !clipId) return false;

    const targetGender = gender || voiceGender;
    const file = resolveClipFile(clipId, targetGender);

    if (file) {
      const url = `${assetBase()}assets/audio/${file}?v=21`;
      const player = getPlayer();

      player.onended = () => notifySpeaking(false);
      player.onerror = () => playViaWebAudio(url, slow);

      player.muted = false;
      player.volume = 1.0;
      player.src = url;
      player.preservesPitch = true;
      player.mozPreservesPitch = true;
      player.webkitPreservesPitch = true;
      player.playbackRate = slow ? 0.74 : 1.0;

      notifySpeaking(true);
      const p = player.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => playViaWebAudio(url, slow));
      }
      return true;
    }

    if (text && "speechSynthesis" in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "zh-TW";
        utter.rate = slow ? 0.7 : 0.96;
        utter.onend = () => notifySpeaking(false);
        utter.onerror = () => notifySpeaking(false);
        notifySpeaking(true);
        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) {}
    }

    notifySpeaking(false);
    return false;
  }

  function playChime(type = "good") {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes =
        type === "complete"
          ? [440, 554.37, 659.25, 880]
          : type === "discover"
          ? [523.25, 783.99]
          : type === "retry"
          ? [293.66, 261.63]
          : [440, 554.37];

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.05, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } catch (e) {}
  }

  function onSpeakingChange(fn) {
    activeListeners.add(fn);
    return () => activeListeners.delete(fn);
  }

  function getStatusLabel() {
    const manifest = window.Interwoven.CUSTOM_AUDIO_FILES || {};
    const count = Object.keys(manifest).length;
    const provider = window.Interwoven.AUDIO_PROVIDER || "Taiwan Mandarin WAV";
    if (count > 0) return `${provider} · ${count} clips`;
    return "zh-TW";
  }

  return {
    speak,
    stop,
    playChime,
    onSpeakingChange,
    getStatusLabel,
    getVoiceGender,
    setVoiceGender
  };
})();
