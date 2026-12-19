/* ============================================================
   CONFIG TERPUSAT — Edit seluruh link & data di sini saja
   ============================================================ */
const CONFIG = {
  eventDate: "Rabu, 23 Desember 2026",
  venueName: "La-Maja Coffee & Eatery",
  mapsUrl: "https://share.google/mGjWVrn0MgNS7DOzI",
  menuDriveUrl: "https://drive.google.com/drive/folders/1jsOeoAqsPX238uTS6fmVijXCavh_sUOZ?usp=drive_link",
  photoUrl: "assets/nadira-hero.jpg",

  // Tempel direct link file .mp3 online di sini (contoh: "https://domain.com/lagu.mp3").
  // Jika dibiarkan kosong, sistem otomatis memutar melodi instrumental lembut bawaan browser.
  audioUrl: "",

  // Tempel URL Web App Google Apps Script (berakhiran /exec) di antara tanda kutip.
  // Contoh: "https://script.google.com/macros/s/AKfycb.../exec"
  // Panduan langkah demi langkah: GOOGLE_SHEETS_SETUP.md
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbzhPem4o_3As_UDy0cl3PGvEksuO9g-9mUmD6FZq1xW2NRCNOG9yUZ8iuwHEsWI2pI/exec"
};

/* ============================================================
   STORAGE KEY (untuk fallback uji lokal saat rsvpEndpoint kosong)
   ============================================================ */
const LOCAL_RSVP_KEY = "nadira_btb_rsvp_entries";

/* ============================================================
   DOM REFERENCES
   ============================================================ */
const coverOverlay = document.getElementById("coverOverlay");
const envelopeBtn = document.getElementById("envelopeBtn");
const openBtn = document.getElementById("openBtn");

const heroPhoto = document.getElementById("heroPhoto");
const photoFrame = document.getElementById("photoFrame");
const mapsBtn = document.getElementById("mapsBtn");
const venueNameDisplay = document.getElementById("venueNameDisplay");
const menuDriveBtn = document.getElementById("menuDriveBtn");

const bgAudio = document.getElementById("bgAudio");
const audioToggleBtn = document.getElementById("audioToggleBtn");

const rsvpForm = document.getElementById("rsvpForm");
const guestNameInput = document.getElementById("guestName");
const nameError = document.getElementById("nameError");
const presenceToggleGroup = document.querySelector(".presence-toggle");
const toggleButtons = document.querySelectorAll(".toggle-option");
const attendanceInput = document.getElementById("attendanceInput");
const attendanceError = document.getElementById("attendanceError");
const conditionalMenu = document.getElementById("conditionalMenu");
const menuOrderInput = document.getElementById("menuOrder");
const networkErrorBanner = document.getElementById("networkErrorBanner");
const submitBtn = document.getElementById("submitBtn");
const submitBtnText = submitBtn.querySelector(".btn-text");

const rsvpSuccess = document.getElementById("rsvpSuccess");
const successTitle = document.getElementById("successTitle");
const successMessage = document.getElementById("successMessage");
const successMeta = document.getElementById("successMeta");
const localModeNote = document.getElementById("localModeNote");
const resetRsvpBtn = document.getElementById("resetRsvpBtn");

/* ============================================================
   APPLY CENTRALIZED CONFIG TO DOM
   ============================================================ */
function applyConfig() {
  if (venueNameDisplay) venueNameDisplay.textContent = CONFIG.venueName;
  if (mapsBtn) mapsBtn.href = CONFIG.mapsUrl;
  if (menuDriveBtn) menuDriveBtn.href = CONFIG.menuDriveUrl;
  if (heroPhoto && CONFIG.photoUrl) heroPhoto.src = CONFIG.photoUrl;
}

/* ============================================================
   PHOTO FALLBACK HANDLER (01-Photo-Fallback)
   ============================================================ */
function setupPhotoFallback() {
  if (!heroPhoto || !photoFrame) return;

  const showFallback = () => photoFrame.classList.add("is-fallback");
  const showPhoto = () => photoFrame.classList.remove("is-fallback");

  heroPhoto.addEventListener("error", showFallback);
  heroPhoto.addEventListener("load", () => {
    if (heroPhoto.naturalWidth === 0) {
      showFallback();
    } else {
      showPhoto();
    }
  });

  if (heroPhoto.complete && heroPhoto.naturalWidth === 0) {
    showFallback();
  }
}

/* ============================================================
   AUDIO CONTROLLER (Supports direct .mp3 URL + gentle Web Audio fallback)
   ============================================================ */
const AudioController = (() => {
  let isPlaying = false;
  let usingMp3 = false;
  let audioCtx = null;
  let melodyTimer = null;
  let noteStep = 0;

  // Romantic soft arpeggio progression in F major (Hz)
  const melody = [
    349.23, 440.00, 523.25, 659.25, 523.25, 440.00, // Fmaj7
    329.63, 392.00, 493.88, 587.33, 493.88, 392.00, // Em7
    293.66, 349.23, 440.00, 523.25, 440.00, 349.23, // Dm7
    261.63, 329.63, 392.00, 523.25, 392.00, 329.63  // Cmaj7
  ];

  function init() {
    const cleanUrl = (CONFIG.audioUrl || "").trim();
    if (cleanUrl) {
      usingMp3 = true;
      bgAudio.src = cleanUrl;
      bgAudio.volume = 0.65;
    } else {
      usingMp3 = false;
    }
  }

  function updateButtonUI() {
    if (!audioToggleBtn) return;
    audioToggleBtn.hidden = false;
    audioToggleBtn.setAttribute("aria-pressed", String(isPlaying));
    audioToggleBtn.classList.toggle("is-playing", isPlaying);
    audioToggleBtn.classList.toggle("is-paused", !isPlaying);
  }

  function playSoftNote(freq) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const harmonic = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const harmonicGain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.linearRampToValueAtTime(0.012, now + 0.03);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.0);
    harmonic.stop(now + 1.0);
  }

  function startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    if (melodyTimer) clearInterval(melodyTimer);
    playSoftNote(melody[noteStep % melody.length]);
    noteStep += 1;

    melodyTimer = setInterval(() => {
      if (!isPlaying) return;
      playSoftNote(melody[noteStep % melody.length]);
      noteStep += 1;
    }, 620);

    return true;
  }

  function stopSynth() {
    if (melodyTimer) {
      clearInterval(melodyTimer);
      melodyTimer = null;
    }
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    }
  }

  async function play() {
    if (usingMp3) {
      try {
        await bgAudio.play();
        isPlaying = true;
      } catch (err) {
        // Browser blocked autoplay or invalid URL — fail silently without breaking UX
        isPlaying = false;
      }
    } else {
      isPlaying = startSynth();
    }
    updateButtonUI();
  }

  function pause() {
    if (usingMp3) {
      bgAudio.pause();
    } else {
      stopSynth();
    }
    isPlaying = false;
    updateButtonUI();
  }

  function toggle() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }

  return { init, play, pause, toggle };
})();

/* ============================================================
   COVER ENVELOPE OPENING (00-Cover -> 00-Open -> 01-Hero)
   ============================================================ */
function setupCover() {
  let hasOpened = false;

  const openInvitation = () => {
    if (hasOpened) return;
    hasOpened = true;

    // Trigger flap & wax seal animation
    coverOverlay.classList.add("is-opening");

    // Start music inside user gesture handler
    AudioController.play();

    // Slide cover away & unlock scroll
    setTimeout(() => {
      coverOverlay.classList.add("is-opened");
      document.body.classList.remove("is-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
      revealVisibleElements();
    }, 620);
  };

  envelopeBtn?.addEventListener("click", openInvitation);
  openBtn?.addEventListener("click", openInvitation);
  audioToggleBtn?.addEventListener("click", () => AudioController.toggle());
}

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */
let revealObserver = null;

function setupScrollReveal() {
  const targets = document.querySelectorAll(".reveal, .reveal-item");

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => revealObserver.observe(el));
}

function revealVisibleElements() {
  document.querySelectorAll(".reveal, .reveal-item").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add("is-visible");
    }
  });
}

/* ============================================================
   RSVP & CONDITIONAL MENU (05A / 05B / 05C / Errors / Done)
   ============================================================ */
function setAttendance(value) {
  attendanceInput.value = value;

  toggleButtons.forEach((btn) => {
    const selected = btn.dataset.value === value;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-checked", String(selected));
  });

  // Clear attendance error
  presenceToggleGroup.classList.remove("is-invalid");
  attendanceError.hidden = true;
  attendanceError.textContent = "";

  // Toggle conditional menu block (visible ONLY when "Hadir")
  const showMenu = value === "Hadir";
  conditionalMenu.classList.toggle("is-open", showMenu);
  conditionalMenu.setAttribute("aria-hidden", String(!showMenu));
  // inert: link & textarea di dalam menu tidak bisa difokus lewat Tab saat tertutup
  conditionalMenu.toggleAttribute("inert", !showMenu);
}

function clearNameError() {
  guestNameInput.classList.remove("is-invalid");
  nameError.hidden = true;
  nameError.textContent = "";
}

function setLoadingState(loading) {
  submitBtn.disabled = loading;
  submitBtn.classList.toggle("is-loading", loading);
  submitBtnText.textContent = loading ? "Mengirim..." : "Kirim Konfirmasi";
}

function saveToLocalFallback(payload) {
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_RSVP_KEY) || "[]");
    existing.push({ ...payload, timestamp: new Date().toISOString() });
    localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(existing));
  } catch (err) {
    console.warn("Tidak dapat menyimpan ke localStorage:", err);
  }
  console.info("[RSVP Mode Uji Lokal] Data tersimpan:", payload);
}

async function submitToGoogleSheets(payload) {
  const endpoint = (CONFIG.rsvpEndpoint || "").trim();

  if (!endpoint) {
    // Mode uji lokal HANYA di localhost / file://. Di domain publik, jangan pura-pura sukses.
    const isLocalEnv = ["localhost", "127.0.0.1", "[::1]", ""].includes(location.hostname);
    if (!isLocalEnv) throw new Error("rsvpEndpoint belum diisi di CONFIG");
    await new Promise((resolve) => setTimeout(resolve, 450));
    saveToLocalFallback(payload);
    return { mode: "local" };
  }

  const body = new URLSearchParams({
    nama: payload.nama,
    kehadiran: payload.kehadiran,
    menu: payload.menu
  });

  const isAppsScript = endpoint.includes("script.google.com");

  // Google Apps Script Web Apps redirect POST responses without CORS headers on some browsers;
  // using mode: "no-cors" with URLSearchParams guarantees the row arrives reliably.
  if (isAppsScript) {
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      body
    });
    return { mode: "sheets" };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    body
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return { mode: "sheets" };
}

function showSuccessCard(payload, mode) {
  rsvpForm.hidden = true;
  rsvpSuccess.hidden = false;

  if (payload.kehadiran === "Hadir") {
    successTitle.textContent = "Terima Kasih!";
    successMessage.textContent = `Terima kasih, ${payload.nama}! Kehadiranmu kami tunggu di ${CONFIG.venueName} pada ${CONFIG.eventDate}.`;
    successMeta.textContent = `Menu: ${payload.menu}`;
    successMeta.hidden = false;
  } else {
    successTitle.textContent = "Terima Kasih!";
    successMessage.textContent = `Terima kasih sudah memberi kabar, ${payload.nama}. Doakan kelancaran acara Nadira, ya!`;
    successMeta.hidden = true;
  }

  localModeNote.hidden = mode !== "local";
}

function setupRsvpForm() {
  if (!rsvpForm) return;

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => setAttendance(btn.dataset.value));
  });

  guestNameInput.addEventListener("input", () => {
    if (guestNameInput.value.trim()) clearNameError();
  });

  rsvpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    networkErrorBanner.hidden = true;

    const nama = guestNameInput.value.trim();
    const kehadiran = attendanceInput.value;
    let firstInvalidEl = null;

    if (!nama) {
      guestNameInput.classList.add("is-invalid");
      nameError.textContent = "Nama wajib diisi.";
      nameError.hidden = false;
      firstInvalidEl = guestNameInput;
    } else {
      clearNameError();
    }

    if (!kehadiran) {
      presenceToggleGroup.classList.add("is-invalid");
      attendanceError.textContent = "Pilih status kehadiran terlebih dahulu.";
      attendanceError.hidden = false;
      if (!firstInvalidEl) firstInvalidEl = toggleButtons[0];
    }

    if (firstInvalidEl) {
      firstInvalidEl.focus();
      return;
    }

    const rawMenu = menuOrderInput.value.trim();
    const menu = kehadiran === "Hadir"
      ? (rawMenu || "pesan sendiri saat sampai")
      : "-";

    const payload = { nama, kehadiran, menu };

    setLoadingState(true);
    try {
      const result = await submitToGoogleSheets(payload);
      showSuccessCard(payload, result.mode);
    } catch (err) {
      console.error("Gagal mengirim RSVP:", err);
      networkErrorBanner.hidden = false;
    } finally {
      setLoadingState(false);
    }
  });

  resetRsvpBtn?.addEventListener("click", () => {
    rsvpSuccess.hidden = true;
    rsvpForm.hidden = false;
    networkErrorBanner.hidden = true;
    guestNameInput.focus();
  });
}

/* ============================================================
   INIT APP
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  setupPhotoFallback();
  AudioController.init();
  setupCover();
  setupScrollReveal();
  setupRsvpForm();
});
