/* ==========================================================================
   English Island Adventure (SD Kelas 1-6)
   Interactive Game Engine, Audio TTS, Multi-Profile Storage & Modals
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'english_island_adventure_v1';

  // ---- STATE ----
  let store = loadStore();
  let activeIslandId = window.ISLANDS[0].id;
  let soundEnabled = true;
  let preferredAccent = 'en-GB';
  let cachedVoices = [];
  let difficulty = 'normal'; // 'easy' | 'normal' | 'hard'
  let sessionNameConfirmed = false;
  let audioCtx = null;

  // Active game session state
  let session = null;

  // ---- DOM REFERENCES ----
  const els = {
    globalStars: document.getElementById('global-stars'),
    globalStarsMax: document.getElementById('global-stars-max'),
    btnSound: document.getElementById('btn-sound'),
    soundIcon: document.getElementById('sound-icon'),
    btnDictionary: document.getElementById('btn-dictionary'),
    btnPassport: document.getElementById('btn-passport'),
    btnReport: document.getElementById('btn-report'),
    btnQr: document.getElementById('btn-qr'),

    currentAvatar: document.getElementById('current-avatar'),
    nameInput: document.getElementById('player-name-input'),
    btnSaveName: document.getElementById('btn-save-name'),
    profileNameError: document.getElementById('profile-name-error'),
    avatarPicker: document.querySelector('.avatar-picker'),
    profileSwitcherWrap: document.getElementById('profile-switcher-wrap'),
    profileSelect: document.getElementById('profile-select'),
    mobileAvatar: document.getElementById('mobile-avatar'),
    mobilePlayerName: document.getElementById('mobile-player-name'),
    btnMobileEditProfile: document.getElementById('btn-mobile-edit-profile'),

    mobBtnMap: document.getElementById('mob-btn-map'),
    mobBtnDict: document.getElementById('mob-btn-dict'),
    mobBtnPassport: document.getElementById('mob-btn-passport'),
    mobBtnReport: document.getElementById('mob-btn-report'),
    mobBtnQr: document.getElementById('mob-btn-qr'),

    nameGateDialog: document.getElementById('name-gate-dialog'),
    nameGateForm: document.getElementById('name-gate-form'),
    gateNameInput: document.getElementById('gate-name-input'),
    gateNameError: document.getElementById('gate-name-error'),
    gateAvatarPicker: document.getElementById('gate-avatar-picker'),

    mapView: document.getElementById('map-view'),
    islandTabs: document.getElementById('island-tabs'),
    islandGradePill: document.getElementById('island-grade-pill'),
    islandModePill: document.getElementById('island-mode-pill'),
    islandTitle: document.getElementById('island-title'),
    islandDesc: document.getElementById('island-desc'),
    islandStars: document.getElementById('island-stars'),
    difficultyPicker: document.getElementById('difficulty-picker'),
    difficultyHint: document.getElementById('difficulty-hint'),
    postGrid: document.getElementById('post-grid'),
    pronInlineStage: document.getElementById('pron-inline-stage'),

    gameView: document.getElementById('game-view'),
    btnExitGame: document.getElementById('btn-exit-game'),
    gamePosTitle: document.getElementById('game-pos-title'),
    gameProgressFill: document.getElementById('game-progress-fill'),
    gameStepText: document.getElementById('game-step-text'),
    difficultyPill: document.getElementById('difficulty-pill'),
    comboPill: document.getElementById('combo-pill'),
    timerPill: document.getElementById('timer-pill'),
    questionCard: document.getElementById('question-card'),
    feedbackBanner: document.getElementById('feedback-banner'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackDetail: document.getElementById('feedback-detail'),
    btnNextQuestion: document.getElementById('btn-next-question'),

    confettiContainer: document.getElementById('confetti-container'),

    // Modals
    resultDialog: document.getElementById('result-dialog'),
    resultStars: document.getElementById('result-stars'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    resultCorrect: document.getElementById('result-correct'),
    resultAccuracy: document.getElementById('result-accuracy'),
    resultCombo: document.getElementById('result-combo'),
    resultUnlock: document.getElementById('result-unlock'),
    resultEvalBox: document.getElementById('result-eval-box'),
    resultReview: document.getElementById('result-review'),
    resultReviewList: document.getElementById('result-review-list'),
    btnDownloadEvalPdf: document.getElementById('btn-download-eval-pdf'),
    btnReplayStage: document.getElementById('btn-replay-stage'),

    dictionaryDialog: document.getElementById('dictionary-dialog'),
    btnDictTabUk: document.getElementById('btn-dict-tab-uk'),
    btnDictTabIsland: document.getElementById('btn-dict-tab-island'),
    btnDictAccentGb: document.getElementById('btn-dict-accent-gb'),
    btnDictAccentUs: document.getElementById('btn-dict-accent-us'),
    dictVoiceInfo: document.getElementById('dict-voice-info'),
    dictUkView: document.getElementById('dict-uk-view'),
    dictIslandView: document.getElementById('dict-island-view'),
    dictUkSearch: document.getElementById('dict-uk-search'),
    dictUkCount: document.getElementById('dict-uk-count'),
    dictUkAz: document.getElementById('dict-uk-az'),
    dictUkToast: document.getElementById('dict-uk-toast'),
    dictUkGrid: document.getElementById('dict-uk-grid'),
    dictUkMoreWrap: document.getElementById('dict-uk-more-wrap'),
    btnDictUkMore: document.getElementById('btn-dict-uk-more'),
    dictFilter: document.getElementById('dict-filter'),
    dictCount: document.getElementById('dict-count'),
    dictGrid: document.getElementById('dict-grid'),

    passportDialog: document.getElementById('passport-dialog'),
    passportHero: document.getElementById('passport-hero'),
    badgeGrid: document.getElementById('badge-grid'),

    reportDialog: document.getElementById('report-dialog'),
    reportContent: document.getElementById('report-content'),
    btnDownloadReportPdf: document.getElementById('btn-download-report-pdf'),
    btnNewStudent: document.getElementById('btn-new-student'),
    btnResetProgress: document.getElementById('btn-reset-progress'),

    qrDialog: document.getElementById('qr-dialog'),
    qrGradeSelect: document.getElementById('qr-grade-select'),
    qrUrlInput: document.getElementById('qr-url-input'),
    btnCopyUrl: document.getElementById('btn-copy-url'),
    qrLocalTip: document.getElementById('qr-local-tip'),
    qrPosterSub: document.getElementById('qr-poster-sub'),
    qrCanvas: document.getElementById('qr-canvas'),
    qrPosterUrl: document.getElementById('qr-poster-url'),
    btnDownloadQr: document.getElementById('btn-download-qr'),
    btnPrintQr: document.getElementById('btn-print-qr'),

    btnPronModeList: document.getElementById('btn-pron-mode-list'),
    btnPronModeQuiz: document.getElementById('btn-pron-mode-quiz'),
    btnAccentGb: document.getElementById('btn-accent-gb'),
    btnAccentUs: document.getElementById('btn-accent-us'),
    pronVoiceInfo: document.getElementById('pron-voice-info'),
    pronScorePill: document.getElementById('pron-score-pill'),
    pronMicNotice: document.getElementById('pron-mic-notice'),
    pronListView: document.getElementById('pron-list-view'),
    pronSearchInput: document.getElementById('pron-search-input'),
    pronCount: document.getElementById('pron-count'),
    pronAzBar: document.getElementById('pron-az-bar'),
    pronStatusToast: document.getElementById('pron-status-toast'),
    pronGrid: document.getElementById('pron-grid'),
    pronMoreWrap: document.getElementById('pron-more-wrap'),
    btnPronLoadMore: document.getElementById('btn-pron-load-more'),
    pronQuizView: document.getElementById('pron-quiz-view'),
    pronQuizStep: document.getElementById('pron-quiz-step'),
    pronQuizHits: document.getElementById('pron-quiz-hits'),
    pronQuizWord: document.getElementById('pron-quiz-word'),
    pronQuizIpa: document.getElementById('pron-quiz-ipa'),
    pronQuizMeaning: document.getElementById('pron-quiz-meaning'),
    btnPqNormal: document.getElementById('btn-pq-normal'),
    btnPqSlow: document.getElementById('btn-pq-slow'),
    btnPqSpeak: document.getElementById('btn-pq-speak'),
    pronQuizFeedback: document.getElementById('pron-quiz-feedback'),
    btnPqSkip: document.getElementById('btn-pq-skip'),
    btnPqRestart: document.getElementById('btn-pq-restart')
  };

  // =========================================================================
  // STORAGE & MULTI-PROFILE MANAGEMENT
  // =========================================================================
  function createProfile(name, avatar) {
    return {
      id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: name || 'Penjelajah',
      avatar: avatar || window.AVATARS[0].emoji,
      stars: {}, // { [postId]: 0..3 }
      playedPosts: {}, // { [postId]: true }
      mistakes: [], // [{ postTitle, islandName, detail }]
      history: [], // recent session evaluations
      sessionsCount: 0
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          return parsed;
        }
      }
    } catch (_) {
      // ignore storage errors
    }
    const initial = createProfile('Penjelajah', '🧭');
    return {
      activeProfileId: initial.id,
      profiles: [initial]
    };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // ignore quota errors
    }
  }

  function getActiveProfile() {
    return store.profiles.find((p) => p.id === store.activeProfileId) || store.profiles[0];
  }

  function hasValidPlayerName(profile) {
    if (!sessionNameConfirmed) return false;
    if (!profile || !profile.name) return false;
    const trimmed = profile.name.trim();
    return trimmed.length >= 2 && trimmed.toLowerCase() !== 'penjelajah';
  }

  function activateOrCreateProfileByName(nameStr, avatarEmoji) {
    const clean = nameStr.trim();
    const existing = store.profiles.find(
      (p) => p.name && p.name.trim().toLowerCase() === clean.toLowerCase()
    );
    if (existing) {
      if (avatarEmoji) existing.avatar = avatarEmoji;
      store.activeProfileId = existing.id;
    } else {
      const active = getActiveProfile();
      // If active profile is still the unused default placeholder, reuse it
      if (active && active.name === 'Penjelajah' && getTotalStars(active) === 0) {
        active.name = clean;
        if (avatarEmoji) active.avatar = avatarEmoji;
        store.activeProfileId = active.id;
      } else {
        const created = createProfile(clean, avatarEmoji || window.AVATARS[0].emoji);
        store.profiles.push(created);
        store.activeProfileId = created.id;
      }
    }
    sessionNameConfirmed = true;
    saveStore();
  }

  function renderGateAvatars() {
    const profile = getActiveProfile();
    if (!els.gateAvatarPicker) return;
    els.gateAvatarPicker.innerHTML = '';
    window.AVATARS.forEach((av) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-opt';
      btn.textContent = av.emoji;
      btn.setAttribute('aria-label', 'Pilih avatar ' + av.label);
      btn.setAttribute('aria-pressed', String(profile.avatar === av.emoji));
      btn.addEventListener('click', () => {
        profile.avatar = av.emoji;
        saveStore();
        renderGateAvatars();
        renderProfile();
      });
      els.gateAvatarPicker.appendChild(btn);
    });
  }

  function openNameGate(message) {
    renderGateAvatars();
    els.gateNameInput.value = '';
    els.gateNameInput.classList.remove('is-invalid');
    els.gateNameInput.removeAttribute('aria-invalid');
    els.gateNameError.textContent = message || '';
    if (!els.nameGateDialog.open) {
      els.nameGateDialog.showModal();
    }
    els.gateNameInput.focus();
  }

  function getTotalStars(profile) {
    return Object.values(profile.stars).reduce((sum, val) => sum + (Number(val) || 0), 0);
  }

  function getMaxTotalStars() {
    return window.ISLANDS.reduce((sum, isl) => sum + isl.posts.length * 3, 0);
  }

  function getIslandMaxStars(island) {
    return island.posts.length * 3;
  }

  function getIslandStars(profile, island) {
    return island.posts.reduce((sum, post) => sum + (profile.stars[post.id] || 0), 0);
  }

  function isPostUnlocked(profile, island, postIndex) {
    if (postIndex === 0) return true;
    const prevPost = island.posts[postIndex - 1];
    return (profile.stars[prevPost.id] || 0) >= 1;
  }

  function isIslandCompleted(profile, island) {
    return island.posts.every((post) => (profile.stars[post.id] || 0) >= 1);
  }

  // =========================================================================
  // AUDIO (WEB SPEECH API en-GB BRITISH + SOFT WEB AUDIO CHIMES)
  // =========================================================================
  function refreshVoices() {
    if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') return;
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
      updateVoiceStatusUI();
    } catch (_) {
      cachedVoices = [];
    }
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickVoice(langCode) {
    if (!cachedVoices.length) refreshVoices();
    if (!cachedVoices.length) return null;
    const target = (langCode || 'en-GB').toLowerCase().replace('_', '-');
    const exact = cachedVoices.filter(
      (v) => v.lang && v.lang.toLowerCase().replace('_', '-') === target
    );
    if (exact.length) {
      return (
        exact.find((v) => /libby|sonia|ryan|george|hazel|daniel|kate|serena|uk|british|natural/i.test(v.name)) ||
        exact[0]
      );
    }
    const prefix = target.split('-')[0];
    return cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function updateVoiceStatusUI() {
    const targets = [els.pronVoiceInfo, els.dictVoiceInfo].filter(Boolean);
    if (!targets.length) return;
    if (!('speechSynthesis' in window)) {
      targets.forEach((el) => {
        el.className = 'voice-status-bar is-fallback';
        el.textContent = 'ℹ️ Browser ini belum mendukung pemutar suara (Speech Synthesis).';
      });
      return;
    }
    const voice = pickVoice(preferredAccent);
    const wanted = preferredAccent.toLowerCase();
    const voiceLang = voice && voice.lang ? voice.lang.toLowerCase().replace('_', '-') : '';
    const isExactMatch = voice && voiceLang === wanted;

    targets.forEach((el) => {
      if (isExactMatch) {
        el.className = 'voice-status-bar';
        el.textContent = `🔊 Suara aktif: ${voice.name} (${voice.lang})`;
      } else if (voice) {
        el.className = 'voice-status-bar is-fallback';
        el.textContent =
          preferredAccent === 'en-GB'
            ? `ℹ️ Suara en-GB belum terpasang di perangkat ini — memakai suara Inggris bawaan perangkat (${voice.name}, ${voice.lang})`
            : `ℹ️ Suara en-US belum terpasang — memakai ${voice.name} (${voice.lang})`;
      } else {
        el.className = 'voice-status-bar is-fallback';
        el.textContent =
          preferredAccent === 'en-GB'
            ? 'ℹ️ Suara en-GB belum terpasang di perangkat ini — memakai suara Inggris bawaan perangkat'
            : 'ℹ️ Memakai suara bahasa Inggris bawaan perangkat';
      }
    });
  }

  function speakEnglish(text, rate = 0.88, langCode = preferredAccent) {
    if (!soundEnabled || !text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode;
      const voice = pickVoice(langCode);
      if (voice) utter.voice = voice;
      utter.rate = rate;
      utter.pitch = 1.02;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // ignore speech errors
    }
  }

  function playTone(type) {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const playNote = (freq, start, dur, gainVal, wave = 'sine') => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(gainVal, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };

      if (type === 'correct') {
        playNote(523.25, now, 0.14, 0.14);
        playNote(659.25, now + 0.09, 0.2, 0.14);
      } else if (type === 'wrong') {
        playNote(240, now, 0.18, 0.12, 'triangle');
        playNote(200, now + 0.12, 0.22, 0.1, 'triangle');
      } else if (type === 'win') {
        playNote(523.25, now, 0.15, 0.14);
        playNote(659.25, now + 0.12, 0.15, 0.14);
        playNote(783.99, now + 0.24, 0.18, 0.14);
        playNote(1046.5, now + 0.36, 0.35, 0.16);
      }
    } catch (_) {
      // ignore audio errors
    }
  }

  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#f59e0b', '#ec4899', '#06b6d4', '#10b981', '#8b5cf6', '#f43f5e'];
    els.confettiContainer.innerHTML = '';
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.45).toFixed(2) + 's';
      els.confettiContainer.appendChild(piece);
    }
    setTimeout(() => {
      els.confettiContainer.innerHTML = '';
    }, 2400);
  }

  // =========================================================================
  // RENDERING: PROFILE, ISLAND TABS, ACTIVE ISLAND
  // =========================================================================
  function renderProfile() {
    const profile = getActiveProfile();
    els.currentAvatar.textContent = profile.avatar;
    els.nameInput.value = sessionNameConfirmed && profile.name !== 'Penjelajah' ? profile.name : '';
    els.globalStars.textContent = sessionNameConfirmed ? getTotalStars(profile) : 0;
    if (els.globalStarsMax) els.globalStarsMax.textContent = `/ ${getMaxTotalStars()}`;
    if (els.mobileAvatar) els.mobileAvatar.textContent = profile.avatar;
    if (els.mobilePlayerName) {
      els.mobilePlayerName.textContent =
        sessionNameConfirmed && profile.name !== 'Penjelajah' ? profile.name : 'Tulis namamu...';
    }

    // Avatar picker buttons
    els.avatarPicker.innerHTML = '';
    window.AVATARS.forEach((av) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-opt';
      btn.textContent = av.emoji;
      btn.setAttribute('aria-label', 'Pilih avatar ' + av.label);
      btn.setAttribute('aria-pressed', String(profile.avatar === av.emoji));
      btn.addEventListener('click', () => {
        profile.avatar = av.emoji;
        saveStore();
        renderProfile();
      });
      els.avatarPicker.appendChild(btn);
    });

    // Multi-profile switcher
    if (store.profiles.length > 1) {
      els.profileSwitcherWrap.hidden = false;
      els.profileSelect.innerHTML = '';
      store.profiles.forEach((p) => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `${p.avatar} ${p.name} (⭐${getTotalStars(p)})`;
        opt.selected = p.id === profile.id;
        els.profileSelect.appendChild(opt);
      });
    } else {
      els.profileSwitcherWrap.hidden = true;
    }
  }

  function applyIslandTheme(island) {
    const root = document.documentElement.style;
    root.setProperty('--island-accent', island.theme.accent);
    root.setProperty('--island-accent-dark', island.theme.accentDark);
    root.setProperty('--island-bg', island.theme.bg);
    root.setProperty('--island-soft', island.theme.soft);
    root.setProperty('--island-border', island.theme.border);
  }

  function renderIslandTabs() {
    const profile = getActiveProfile();
    els.islandTabs.innerHTML = '';

    window.ISLANDS.forEach((island) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'island-tab-btn' + (island.id === activeIslandId ? ' active' : '');
      btn.style.setProperty('--tab-accent', island.theme.accent);
      btn.style.setProperty('--tab-soft', island.theme.soft);
      btn.setAttribute('aria-current', island.id === activeIslandId ? 'page' : 'false');

      const stars = getIslandStars(profile, island);
      const badgeMark = isIslandCompleted(profile, island) ? ' 🏅' : '';

      btn.innerHTML = `
        <div class="tab-top">
          <span class="tab-grade">Kelas ${island.grade}</span>
          <span class="tab-icon" aria-hidden="true">${island.icon}</span>
        </div>
        <span class="tab-name">${island.name}${badgeMark}</span>
        <span class="tab-stars">⭐ ${stars} / ${getIslandMaxStars(island)}</span>
      `;

      btn.addEventListener('click', () => {
        activeIslandId = island.id;
        renderMap();
      });

      li.appendChild(btn);
      els.islandTabs.appendChild(li);
    });

    // Special Tab: Pulau Ucapan (British Pronunciation Lab A-Z 10,000 Kata)
    const pronLi = document.createElement('li');
    const pronBtn = document.createElement('button');
    pronBtn.type = 'button';
    pronBtn.className = 'island-tab-btn' + (activeIslandId === 'ucapan' ? ' active' : '');
    pronBtn.style.setProperty('--tab-accent', '#2563eb');
    pronBtn.style.setProperty('--tab-soft', '#dbeafe');
    pronBtn.setAttribute('aria-current', activeIslandId === 'ucapan' ? 'page' : 'false');
    const vocabCount = Array.isArray(window.BRITISH_DICT) ? window.BRITISH_DICT.length : 0;
    pronBtn.innerHTML = `
      <div class="tab-top">
        <span class="tab-grade">British A–Z</span>
        <span class="tab-icon" aria-hidden="true">🎙️</span>
      </div>
      <span class="tab-name">Pulau Ucapan</span>
      <span class="tab-stars">🇬🇧 ${vocabCount.toLocaleString('id-ID')} Kata</span>
    `;
    pronBtn.addEventListener('click', () => {
      activeIslandId = 'ucapan';
      renderMap();
    });
    pronLi.appendChild(pronBtn);
    els.islandTabs.appendChild(pronLi);
  }

  function formatStarsVisual(count) {
    const filled = Math.max(0, Math.min(3, count || 0));
    return '⭐'.repeat(filled) + '☆'.repeat(3 - filled);
  }

  function renderActiveIsland() {
    const profile = getActiveProfile();
    const diffWrap = els.difficultyPicker ? els.difficultyPicker.closest('.difficulty-wrap') : null;

    if (activeIslandId === 'ucapan') {
      applyIslandTheme({
        theme: {
          accent: '#2563eb',
          accentDark: '#1d4ed8',
          bg: '#eff6ff',
          soft: '#dbeafe',
          border: '#bfdbfe'
        }
      });
      document.title = '🎙️ Pulau Ucapan — Kamus British 10.000 Kata | English Island';
      els.islandGradePill.textContent = 'British English (UK) · A–Z';
      els.islandModePill.textContent = '10.000 Kosakata + IPA & Audio en-GB';
      els.islandTitle.textContent = '🎙️ Pulau Ucapan (British)';
      els.islandDesc.textContent =
        'Kamus lengkap 10.000 kosakata Bahasa Inggris British A–Z lengkap dengan transkripsi cara baca (IPA), audio aksen British 🇬🇧, dan tes mikrofon!';
      els.islandStars.textContent = `✅ ${pronMastered.size} Kata Tepat`;
      if (diffWrap) diffWrap.hidden = true;
      els.postGrid.hidden = true;
      if (els.pronInlineStage) els.pronInlineStage.hidden = false;

      if (els.pronMicNotice) els.pronMicNotice.hidden = Boolean(SpeechRecClass);
      updateAccentButtons();
      updatePronScorePill();
      renderPronAzBar();
      renderPronList();
      return;
    }

    if (diffWrap) diffWrap.hidden = false;
    els.postGrid.hidden = false;
    if (els.pronInlineStage) els.pronInlineStage.hidden = true;

    const island = window.ISLANDS.find((i) => i.id === activeIslandId) || window.ISLANDS[0];
    applyIslandTheme(island);

    document.title = `${island.icon} ${island.name} (Kelas ${island.grade}) | English Island`;

    els.islandGradePill.textContent = `Kelas ${island.grade} · ${island.phase}`;
    els.islandModePill.textContent = island.modeLabel;
    els.islandTitle.textContent = `${island.icon} ${island.name}`;
    els.islandDesc.textContent = island.description;
    els.islandStars.textContent = `⭐ ${getIslandStars(profile, island)} / ${getIslandMaxStars(island)}`;

    // Difficulty selector state
    const isJuara = island.id === 'juara';
    const countLabel = isJuara ? '20/20' : '15/15';
    const diffDescriptions = {
      easy: `${countLabel} soal acak · Tanpa timer + petunjuk penuh`,
      normal: `${countLabel} soal acak · Campuran seimbang tanpa timer`,
      hard: `${countLabel} soal acak · Timer aktif (${isJuara ? 140 : 105} dtk) & tanpa petunjuk`
    };
    if (els.difficultyPicker) {
      els.difficultyPicker.querySelectorAll('.diff-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.diff === difficulty));
      });
    }
    if (els.difficultyHint) {
      els.difficultyHint.textContent = diffDescriptions[difficulty];
    }

    // Render Pos cards
    els.postGrid.innerHTML = '';
    island.posts.forEach((post, idx) => {
      const unlocked = isPostUnlocked(profile, island, idx);
      const stars = profile.stars[post.id] || 0;
      const stageTotal = isJuara ? post.questions.length : 15;

      const li = document.createElement('li');
      li.className = 'post-card' + (unlocked ? '' : ' locked');

      li.innerHTML = `
        <div>
          <div class="post-header">
            <span class="post-icon" aria-hidden="true">${post.icon}</span>
            <span class="post-stars" aria-label="${stars} dari 3 bintang">${formatStarsVisual(stars)}</span>
          </div>
          <h3 class="post-title">${post.number}. ${post.title}</h3>
          <p class="post-en" lang="en">${post.enTitle} · ${stageTotal} Soal Acak</p>
        </div>
      `;

      const footer = document.createElement('div');
      if (unlocked) {
        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'btn btn-primary';
        playBtn.style.width = '100%';
        playBtn.textContent = stars > 0 ? '🔄 Main Lagi' : '▶️ Mulai Petualangan';
        playBtn.addEventListener('click', () => startStage(island, post));
        footer.appendChild(playBtn);
      } else {
        const lock = document.createElement('div');
        lock.className = 'lock-notice';
        lock.textContent = '🔒 Butuh ⭐ pos sebelumnya';
        footer.appendChild(lock);
      }

      li.appendChild(footer);
      els.postGrid.appendChild(li);
    });
  }

  function renderMap() {
    els.gameView.hidden = true;
    els.mapView.hidden = false;
    renderProfile();
    renderIslandTabs();
    renderActiveIsland();
  }

  // =========================================================================
  // GAME ENGINE (SHUFFLED 15/15 DECK + EASY / NORMAL / HARD)
  // =========================================================================
  function getQuestionWeight(q, diff) {
    const easyTypes = new Set(['listen-tap', 'match-pair', 'spell-fill']);
    const hardTypes = new Set(['word-scramble', 'step-order', 'mini-reading', 'dialog-chat']);
    if (diff === 'easy') return easyTypes.has(q.type) ? 0 : 1;
    if (diff === 'hard') return hardTypes.has(q.type) ? 0 : 1;
    return 0;
  }

  function buildShuffledDeck(island, post, diff) {
    if (island.id === 'juara') {
      return shuffleArray(post.questions);
    }

    const targetCount = 15;
    const primary = shuffleArray(post.questions);
    const othersRaw = island.posts
      .filter((p) => p.id !== post.id)
      .flatMap((p) => p.questions);

    // Prioritize extra questions based on chosen difficulty
    const preferred = shuffleArray(othersRaw.filter((q) => getQuestionWeight(q, diff) === 0));
    const secondary = shuffleArray(othersRaw.filter((q) => getQuestionWeight(q, diff) !== 0));
    const extras = [...preferred, ...secondary].slice(0, Math.max(0, targetCount - primary.length));

    return shuffleArray([...primary, ...extras]).slice(0, targetCount);
  }

  let lastEvaluation = null;
  let cachedLogoDataUrl = null;

  function getSkillCategory(type) {
    const map = {
      'listen-tap': 'Listening',
      'match-pair': 'Vocabulary',
      'spell-fill': 'Spelling',
      'word-scramble': 'Sentence Structure',
      'step-order': 'Sequencing / Procedure',
      'fill-blank': 'Grammar & Vocab',
      'mini-reading': 'Reading',
      'dialog-chat': 'Dialog / Communication'
    };
    return map[type] || 'General English';
  }

  function getGradePredicate(accuracy) {
    if (accuracy >= 90) {
      return {
        letter: 'A',
        label: 'Sangat Baik',
        cssClass: '',
        advice: 'Penguasaan materi luar biasa! Siap lanjut ke pos berikutnya atau tantang diri di level Hard.'
      };
    }
    if (accuracy >= 80) {
      return {
        letter: 'B',
        label: 'Baik',
        cssClass: '',
        advice: 'Pemahaman sudah baik. Tinjau kembali poin yang terlewat agar bisa meraih 3 bintang penuh.'
      };
    }
    if (accuracy >= 60) {
      return {
        letter: 'C',
        label: 'Cukup',
        cssClass: 'grade-c',
        advice: 'Sudah lulus pos ini. Latih lagi kosakata di Buku Kamus Mini dan ulangi kuis untuk hasil maksimal.'
      };
    }
    return {
      letter: 'D',
      label: 'Perlu Bimbingan',
      cssClass: 'grade-d',
      advice: 'Ayo berlatih santai bersama guru/orang tua menggunakan level Easy dan tombol audio pengucapan.'
    };
  }

  function buildSkillBreakdown(answerLog) {
    const stats = {};
    (answerLog || []).forEach((item) => {
      const key = item.skill;
      if (!stats[key]) stats[key] = { skill: key, correct: 0, total: 0 };
      stats[key].total += 1;
      if (item.isCorrect) stats[key].correct += 1;
    });
    return Object.values(stats);
  }

  function loadLogoDataUrl() {
    if (cachedLogoDataUrl) return Promise.resolve(cachedLogoDataUrl);
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 128;
          canvas.height = img.naturalHeight || 128;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          cachedLogoDataUrl = canvas.toDataURL('image/png');
          resolve(cachedLogoDataUrl);
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = 'logo-mfs.png';
    });
  }

  function formatDateId(dateObj) {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }).format(dateObj || new Date());
    } catch (_) {
      return new Date().toLocaleDateString();
    }
  }

  function sanitizeFilename(str) {
    return String(str || 'siswa')
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || 'siswa';
  }

  function startStage(island, post) {
    const profile = getActiveProfile();
    if (!hasValidPlayerName(profile)) {
      openNameGate('Silakan tulis namamu dulu ya (minimal 2 huruf) sebelum mulai bermain!');
      return;
    }

    stopTimer();
    const deck = buildShuffledDeck(island, post, difficulty);
    const hardSeconds = island.id === 'juara' ? 140 : 105;

    session = {
      island,
      post,
      difficulty,
      questions: deck,
      index: 0,
      correctCount: 0,
      combo: 0,
      bestCombo: 0,
      answered: false,
      wrongItems: [],
      answerLog: [],
      timeLeft: difficulty === 'hard' ? hardSeconds : 0,
      timerId: null
    };

    els.mapView.hidden = true;
    els.gameView.hidden = false;
    els.gamePosTitle.textContent = `${island.icon} Pos ${post.number}: ${post.title}`;
    document.title = `Pos ${post.number}: ${post.title} | English Island`;

    if (els.difficultyPill) {
      const diffLabels = { easy: '🟢 Easy', normal: '🟡 Normal', hard: '🔴 Hard' };
      els.difficultyPill.textContent = diffLabels[difficulty];
      els.difficultyPill.className = 'difficulty-pill is-' + difficulty;
    }

    if (session.timeLeft > 0) {
      els.timerPill.hidden = false;
      updateTimerDisplay();
      session.timerId = setInterval(() => {
        session.timeLeft -= 1;
        updateTimerDisplay();
        if (session.timeLeft <= 0) {
          stopTimer();
          finishStage(true);
        }
      }, 1000);
    } else {
      els.timerPill.hidden = true;
    }

    renderQuestion();
  }

  function stopTimer() {
    if (session && session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function updateTimerDisplay() {
    if (!session) return;
    const mins = Math.floor(session.timeLeft / 60);
    const secs = session.timeLeft % 60;
    els.timerPill.textContent = `⏱️ ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    els.timerPill.classList.toggle('warning', session.timeLeft <= 15);
  }

  function updateProgressUI() {
    const total = session.questions.length;
    const current = session.index + 1;
    els.gameStepText.textContent = `Soal ${current} / ${total}`;
    els.gameProgressFill.style.width = `${Math.round((session.index / total) * 100)}%`;

    if (session.combo >= 2) {
      els.comboPill.hidden = false;
      els.comboPill.textContent = `🔥 Kombo x${session.combo}`;
    } else {
      els.comboPill.hidden = true;
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getTypeLabel(type) {
    const map = {
      'listen-tap': '🔊 Dengar & Pilih Gambar',
      'match-pair': '🧩 Cocokkan Pasangan',
      'spell-fill': '🔤 Lengkapi Huruf',
      'word-scramble': '🧱 Susun Kalimat',
      'step-order': '📋 Susun Urutan Langkah',
      'fill-blank': '✍️ Isi Bagian Kosong',
      'mini-reading': '📖 Bacaan Pendek',
      'dialog-chat': '💬 Lengkapi Percakapan'
    };
    return map[type] || '🎯 Tantangan';
  }

  function renderQuestion() {
    session.answered = false;
    els.feedbackBanner.hidden = true;
    els.feedbackBanner.className = 'feedback-banner';
    updateProgressUI();

    const q = session.questions[session.index];
    els.questionCard.innerHTML = '';

    const tag = document.createElement('span');
    tag.className = 'q-type-tag';
    tag.textContent = getTypeLabel(q.type);
    els.questionCard.appendChild(tag);

    const prompt = document.createElement('h2');
    prompt.className = 'q-prompt';
    prompt.textContent = q.prompt;
    els.questionCard.appendChild(prompt);

    if (q.type === 'listen-tap') renderListenTap(q);
    else if (q.type === 'match-pair') renderMatchPair(q);
    else if (q.type === 'spell-fill') renderSpellFill(q);
    else if (q.type === 'word-scramble') renderWordScramble(q);
    else if (q.type === 'step-order') renderStepOrder(q);
    else if (q.type === 'fill-blank') renderFillBlank(q);
    else if (q.type === 'mini-reading') renderMiniReading(q);
    else if (q.type === 'dialog-chat') renderDialogChat(q);
  }

  function handleAnswer(isCorrect, q) {
    if (session.answered) return;
    session.answered = true;

    session.answerLog.push({
      num: session.index + 1,
      skill: getSkillCategory(q.type),
      prompt: q.prompt || q.sentence || q.question || 'Soal',
      isCorrect: Boolean(isCorrect),
      explanation: q.explanation || ''
    });

    if (isCorrect) {
      session.correctCount += 1;
      session.combo += 1;
      if (session.combo > session.bestCombo) session.bestCombo = session.combo;
      playTone('correct');
      els.feedbackBanner.className = 'feedback-banner is-correct';
      els.feedbackIcon.textContent = '🎉';
      els.feedbackTitle.textContent = session.combo >= 3 ? `Luar biasa! Kombo x${session.combo}!` : 'Benar sekali!';
      els.feedbackDetail.textContent = q.explanation;
    } else {
      session.combo = 0;
      playTone('wrong');
      session.wrongItems.push(q.explanation);
      els.feedbackBanner.className = 'feedback-banner is-wrong';
      els.feedbackIcon.textContent = '💡';
      els.feedbackTitle.textContent = session.difficulty === 'hard' ? 'Belum tepat! (Mode Hard)' : 'Hampir tepat! Yuk ingat lagi:';
      els.feedbackDetail.textContent =
        session.difficulty === 'hard' ? q.explanation : `${q.hint} (${q.explanation})`;
    }

    updateProgressUI();
    els.btnNextQuestion.textContent =
      session.index === session.questions.length - 1 ? 'Lihat Hasil 🏆' : 'Lanjut ➡️';
    els.feedbackBanner.hidden = false;
    els.btnNextQuestion.focus();
  }

  // ---- MECHANIC 1: LISTEN & TAP ----
  function renderListenTap(q) {
    const hero = document.createElement('div');
    hero.className = 'audio-hero';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn-audio-big';
    playBtn.innerHTML = '<span aria-hidden="true">🔊</span> Putar Suara';
    playBtn.addEventListener('click', () => speakEnglish(q.audioText));

    const wordChip = document.createElement('span');
    wordChip.className = 'audio-word-chip';
    wordChip.lang = 'en';
    wordChip.textContent = q.displayWord;

    hero.append(playBtn, wordChip);
    els.questionCard.appendChild(hero);

    // Auto-speak word for Grade 1-2 friendliness
    speakEnglish(q.audioText);

    const grid = document.createElement('div');
    grid.className = 'options-grid';

    const shuffledOpts = shuffleArray(q.options);
    shuffledOpts.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';
      btn.innerHTML = `
        <span class="option-emoji" aria-hidden="true">${opt.emoji}</span>
        <span>${opt.label}</span>
      `;
      btn.addEventListener('click', () => {
        if (session.answered) return;
        grid.querySelectorAll('button').forEach((b) => (b.disabled = true));
        btn.classList.add(opt.correct ? 'correct' : 'wrong');
        if (!opt.correct) {
          const correctIdx = shuffledOpts.findIndex((o) => o.correct);
          if (correctIdx >= 0) grid.children[correctIdx].classList.add('correct');
        }
        handleAnswer(opt.correct, q);
      });
      grid.appendChild(btn);
    });

    els.questionCard.appendChild(grid);
  }

  // ---- MECHANIC 2: MATCH PAIR ----
  function renderMatchPair(q) {
    const board = document.createElement('div');
    board.className = 'match-board';

    const leftCol = document.createElement('div');
    leftCol.className = 'match-col';
    const rightCol = document.createElement('div');
    rightCol.className = 'match-col';

    const leftItems = shuffleArray(q.pairs.map((p, idx) => ({ idx, text: p.left, audio: p.leftAudio })));
    const rightItems = shuffleArray(q.pairs.map((p, idx) => ({ idx, text: p.right })));

    let selectedLeft = null;
    let matchedCount = 0;
    let hadMistake = false;

    const leftButtons = new Map();
    const rightButtons = new Map();

    leftItems.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-item';
      btn.innerHTML = `<span lang="en">${item.text}</span><span aria-hidden="true">🔊</span>`;
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched') || session.answered) return;
        speakEnglish(item.audio);
        leftButtons.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedLeft = item.idx;
      });
      leftButtons.set(item.idx, btn);
      leftCol.appendChild(btn);
    });

    rightItems.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-item';
      btn.textContent = item.text;
      btn.addEventListener('click', () => {
        if (btn.classList.contains('matched') || session.answered || selectedLeft === null) return;
        const lBtn = leftButtons.get(selectedLeft);

        if (selectedLeft === item.idx) {
          lBtn.classList.remove('selected');
          lBtn.classList.add('matched');
          btn.classList.add('matched');
          lBtn.disabled = true;
          btn.disabled = true;
          selectedLeft = null;
          matchedCount += 1;
          playTone('correct');

          if (matchedCount === q.pairs.length) {
            handleAnswer(!hadMistake, q);
          }
        } else {
          hadMistake = true;
          playTone('wrong');
          btn.classList.add('wrong-flash');
          lBtn.classList.add('wrong-flash');
          setTimeout(() => {
            btn.classList.remove('wrong-flash');
            lBtn.classList.remove('wrong-flash', 'selected');
          }, 420);
          selectedLeft = null;
        }
      });
      rightButtons.set(item.idx, btn);
      rightCol.appendChild(btn);
    });

    board.append(leftCol, rightCol);
    els.questionCard.appendChild(board);
  }

  // ---- MECHANIC 3: SPELL FILL ----
  function renderSpellFill(q) {
    const display = document.createElement('div');
    display.className = 'spell-display';

    const topRow = document.createElement('div');
    topRow.style.display = 'flex';
    topRow.style.alignItems = 'center';
    topRow.style.gap = '12px';

    const emojiSpan = document.createElement('span');
    emojiSpan.style.fontSize = '2.6rem';
    emojiSpan.setAttribute('aria-hidden', 'true');
    emojiSpan.textContent = q.emoji;

    const audioBtn = document.createElement('button');
    audioBtn.type = 'button';
    audioBtn.className = 'btn btn-secondary btn-sm';
    audioBtn.textContent = '🔊 Dengarkan';
    audioBtn.addEventListener('click', () => speakEnglish(q.audioText));

    topRow.append(emojiSpan, audioBtn);

    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'spell-letters';
    slotsWrap.lang = 'en';

    q.masked.forEach((ch, idx) => {
      const slot = document.createElement('div');
      slot.className = 'letter-slot' + (idx === q.missingIndex ? ' blank' : '');
      slot.textContent = ch === '_' ? '?' : ch;
      if (idx === q.missingIndex) slot.id = 'spell-missing-slot';
      slotsWrap.appendChild(slot);
    });

    display.append(topRow, slotsWrap);
    els.questionCard.appendChild(display);

    const choicesWrap = document.createElement('div');
    choicesWrap.className = 'letter-choices';

    shuffleArray(q.choices).forEach((letter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-btn';
      btn.textContent = letter;
      btn.addEventListener('click', () => {
        if (session.answered) return;
        const isCorrect = letter === q.answer;
        const missingSlot = document.getElementById('spell-missing-slot');
        if (missingSlot) {
          missingSlot.textContent = q.answer;
          missingSlot.classList.remove('blank');
        }
        choicesWrap.querySelectorAll('button').forEach((b) => (b.disabled = true));
        btn.classList.add(isCorrect ? 'correct' : 'wrong');
        speakEnglish(q.audioText);
        handleAnswer(isCorrect, q);
      });
      choicesWrap.appendChild(btn);
    });

    els.questionCard.appendChild(choicesWrap);
  }

  // ---- MECHANIC 4: WORD SCRAMBLE ----
  function renderWordScramble(q) {
    const hintBar = document.createElement('div');
    hintBar.className = 'sentence-box';
    hintBar.innerHTML = `
      <span class="sentence-emoji" aria-hidden="true">${q.emoji || '🧱'}</span>
      <p class="sentence-text">Ketuk kata-kata di bawah secara berurutan!</p>
    `;
    els.questionCard.appendChild(hintBar);

    const answerZone = document.createElement('div');
    answerZone.className = 'scramble-answer-zone';
    answerZone.lang = 'en';
    answerZone.setAttribute('aria-label', 'Area susunan kalimat');

    const bankZone = document.createElement('div');
    bankZone.className = 'scramble-bank';
    bankZone.lang = 'en';

    const pool = shuffleArray(q.target.map((word, idx) => ({ id: idx, word })));
    const selected = [];

    function renderZones() {
      answerZone.innerHTML = '';
      if (selected.length === 0) {
        const placeholder = document.createElement('span');
        placeholder.style.color = '#64748b';
        placeholder.style.fontWeight = '700';
        placeholder.textContent = 'Ketuk kata di bawah untuk menyusun kalimat...';
        answerZone.appendChild(placeholder);
      } else {
        selected.forEach((item, pos) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'word-chip placed';
          chip.textContent = item.word;
          chip.disabled = session.answered;
          chip.addEventListener('click', () => {
            if (session.answered) return;
            selected.splice(pos, 1);
            renderZones();
          });
          answerZone.appendChild(chip);
        });
      }

      bankZone.innerHTML = '';
      pool.forEach((item) => {
        const used = selected.some((s) => s.id === item.id);
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'word-chip';
        chip.textContent = item.word;
        chip.disabled = used || session.answered;
        chip.addEventListener('click', () => {
          if (session.answered) return;
          selected.push(item);
          speakEnglish(item.word);
          renderZones();
        });
        bankZone.appendChild(chip);
      });

      checkBtn.disabled = selected.length !== q.target.length || session.answered;
    }

    const actions = document.createElement('div');
    actions.className = 'scramble-actions';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-secondary btn-sm';
    resetBtn.textContent = '🔄 Ulangi Susunan';
    resetBtn.addEventListener('click', () => {
      if (session.answered) return;
      selected.length = 0;
      renderZones();
    });

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'btn btn-primary btn-sm';
    checkBtn.textContent = '✅ Periksa Kalimat';
    checkBtn.addEventListener('click', () => {
      if (session.answered) return;
      const built = selected.map((s) => s.word).join(' ');
      const expected = q.target.join(' ');
      speakEnglish(q.audioText);
      handleAnswer(built === expected, q);
      renderZones();
    });

    actions.append(checkBtn, resetBtn);
    els.questionCard.append(answerZone, bankZone, actions);
    renderZones();
  }

  // ---- MECHANIC 4B: STEP ORDERING (Schedule / Instructions / Procedure) ----
  function renderStepOrder(q) {
    const headerBox = document.createElement('div');
    headerBox.className = 'sentence-box';
    headerBox.innerHTML = `
      <span class="sentence-emoji" aria-hidden="true">${q.emoji || '📋'}</span>
      <p class="sentence-text">Ketuk langkah-langkah di bawah dari urutan 1 sampai ${q.steps.length}!</p>
    `;
    els.questionCard.appendChild(headerBox);

    const answerZone = document.createElement('div');
    answerZone.className = 'step-order-zone';
    answerZone.lang = 'en';
    answerZone.setAttribute('aria-label', 'Urutan langkah terpilih');

    const bankZone = document.createElement('div');
    bankZone.className = 'step-order-bank';
    bankZone.lang = 'en';

    const pool = shuffleArray(q.steps.map((text, idx) => ({ id: idx, text })));
    const selected = [];

    function renderZones() {
      answerZone.innerHTML = '';
      if (selected.length === 0) {
        const placeholder = document.createElement('span');
        placeholder.style.color = '#64748b';
        placeholder.style.fontWeight = '700';
        placeholder.textContent = 'Ketuk langkah pertama di bawah ini...';
        answerZone.appendChild(placeholder);
      } else {
        selected.forEach((item, pos) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'step-card-btn placed';
          btn.disabled = session.answered;
          btn.innerHTML = `<span class="step-num-badge">${pos + 1}</span><span>${escapeHtml(item.text)}</span>`;
          btn.addEventListener('click', () => {
            if (session.answered) return;
            selected.splice(pos, 1);
            renderZones();
          });
          answerZone.appendChild(btn);
        });
      }

      bankZone.innerHTML = '';
      pool.forEach((item) => {
        const used = selected.some((s) => s.id === item.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'step-card-btn';
        btn.disabled = used || session.answered;
        btn.innerHTML = `<span aria-hidden="true">➕</span><span>${escapeHtml(item.text)}</span>`;
        btn.addEventListener('click', () => {
          if (session.answered) return;
          selected.push(item);
          speakEnglish(item.text);
          renderZones();
        });
        bankZone.appendChild(btn);
      });

      checkBtn.disabled = selected.length !== q.steps.length || session.answered;
    }

    const actions = document.createElement('div');
    actions.className = 'scramble-actions';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn btn-secondary btn-sm';
    resetBtn.textContent = '🔄 Ulangi Urutan';
    resetBtn.addEventListener('click', () => {
      if (session.answered) return;
      selected.length = 0;
      renderZones();
    });

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'btn btn-primary btn-sm';
    checkBtn.textContent = '✅ Periksa Urutan';
    checkBtn.addEventListener('click', () => {
      if (session.answered) return;
      const isCorrect = selected.every((item, idx) => item.id === idx);
      if (q.audioText) speakEnglish(q.audioText);
      handleAnswer(isCorrect, q);
      renderZones();
    });

    actions.append(checkBtn, resetBtn);
    els.questionCard.append(answerZone, bankZone, actions);
    renderZones();
  }

  // ---- MECHANIC 5: FILL IN THE BLANK ----
  function renderFillBlank(q) {
    const box = document.createElement('div');
    box.className = 'sentence-box';
    box.innerHTML = `
      <span class="sentence-emoji" aria-hidden="true">${q.emoji || '✍️'}</span>
      <p class="sentence-text" lang="en">${q.sentence}</p>
    `;
    els.questionCard.appendChild(box);

    renderChoiceButtons(q, q.choices, q.answer);
  }

  // ---- MECHANIC 6A: MINI READING ----
  function renderMiniReading(q) {
    const box = document.createElement('div');
    box.className = 'reading-box';

    const header = document.createElement('div');
    header.className = 'reading-header';
    const title = document.createElement('h3');
    title.className = 'reading-title';
    title.lang = 'en';
    title.textContent = q.passageTitle;

    const listenBtn = document.createElement('button');
    listenBtn.type = 'button';
    listenBtn.className = 'btn btn-secondary btn-sm';
    listenBtn.textContent = '🔊 Dengarkan Bacaan';
    listenBtn.addEventListener('click', () => speakEnglish(q.audioText));

    header.append(title, listenBtn);

    const text = document.createElement('p');
    text.className = 'reading-text';
    text.lang = 'en';
    text.textContent = q.passage;

    box.append(header, text);
    els.questionCard.appendChild(box);

    const qText = document.createElement('p');
    qText.className = 'reading-question';
    qText.lang = 'en';
    qText.textContent = '❓ ' + q.question;
    els.questionCard.appendChild(qText);

    renderChoiceButtons(q, q.choices, q.answer);
  }

  // ---- MECHANIC 6B: DIALOG CHAT ----
  function renderDialogChat(q) {
    const box = document.createElement('div');
    box.className = 'chat-box';

    q.dialogue.forEach((line) => {
      const isMe = line.speaker === 'Kamu';
      const row = document.createElement('div');
      row.className = 'chat-row' + (isMe ? ' me' : '');

      row.innerHTML = `
        <span class="chat-avatar" aria-hidden="true">${line.avatar}</span>
        <div class="chat-bubble">
          <span class="chat-speaker">${line.speaker}</span>
          <span lang="en">${line.text}</span>
        </div>
      `;
      box.appendChild(row);
    });

    const audioBtn = document.createElement('button');
    audioBtn.type = 'button';
    audioBtn.className = 'btn btn-secondary btn-sm';
    audioBtn.style.marginBottom = '14px';
    audioBtn.textContent = '🔊 Dengarkan Dialog';
    audioBtn.addEventListener('click', () => speakEnglish(q.audioText));

    els.questionCard.append(box, audioBtn);
    renderChoiceButtons(q, q.choices, q.answer);
  }

  function renderChoiceButtons(q, choices, answer) {
    const list = document.createElement('div');
    list.className = 'choices-list';

    shuffleArray(choices).forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.lang = 'en';
      btn.textContent = choice;
      btn.addEventListener('click', () => {
        if (session.answered) return;
        const isCorrect = choice === answer;
        list.querySelectorAll('button').forEach((b) => {
          b.disabled = true;
          if (b.textContent === answer) b.classList.add('correct');
        });
        if (!isCorrect) btn.classList.add('wrong');
        if (q.audioText) speakEnglish(q.audioText);
        handleAnswer(isCorrect, q);
      });
      list.appendChild(btn);
    });

    els.questionCard.appendChild(list);
  }

  // =========================================================================
  // FINISH STAGE & STAR CALCULATION
  // =========================================================================
  function finishStage(timedOut = false) {
    stopTimer();
    const profile = getActiveProfile();
    const total = session.questions.length;
    const accuracy = Math.round((session.correctCount / total) * 100);

    let earnedStars = 0;
    if (accuracy >= 100) earnedStars = 3;
    else if (accuracy >= 80) earnedStars = 2;
    else if (accuracy >= 60) earnedStars = 1;

    const prevStars = profile.stars[session.post.id] || 0;
    const wasCompleted = isIslandCompleted(profile, session.island);

    if (earnedStars > prevStars) {
      profile.stars[session.post.id] = earnedStars;
    }
    profile.playedPosts[session.post.id] = true;
    profile.sessionsCount = (profile.sessionsCount || 0) + 1;

    // Record mistakes for parent/teacher report (keep last 25)
    session.wrongItems.forEach((detail) => {
      profile.mistakes.unshift({
        islandName: session.island.name,
        grade: session.island.grade,
        postTitle: session.post.title,
        detail
      });
    });
    profile.mistakes = profile.mistakes.slice(0, 25);

    const predicate = getGradePredicate(accuracy);
    const skills = buildSkillBreakdown(session.answerLog);
    const evalRecord = {
      dateStr: formatDateId(new Date()),
      studentName: profile.name,
      islandName: session.island.name,
      grade: session.island.grade,
      phase: session.island.phase,
      postNumber: session.post.number,
      postTitle: session.post.title,
      difficulty: session.difficulty,
      correctCount: session.correctCount,
      total,
      accuracy,
      bestCombo: session.bestCombo,
      earnedStars,
      timedOut,
      predicate,
      skills,
      answerLog: session.answerLog.slice()
    };
    lastEvaluation = evalRecord;

    if (!Array.isArray(profile.history)) profile.history = [];
    profile.history.unshift({
      dateStr: evalRecord.dateStr,
      grade: evalRecord.grade,
      islandName: evalRecord.islandName,
      postTitle: evalRecord.postTitle,
      difficulty: evalRecord.difficulty,
      correctCount: evalRecord.correctCount,
      total: evalRecord.total,
      accuracy: evalRecord.accuracy,
      predikat: `${predicate.letter} (${predicate.label})`
    });
    profile.history = profile.history.slice(0, 15);
    saveStore();

    // Result Modal UI
    els.resultStars.textContent = formatStarsVisual(earnedStars);
    els.resultCorrect.textContent = `${session.correctCount} / ${total}`;
    els.resultAccuracy.textContent = `${accuracy}%`;
    els.resultCombo.textContent = `${session.bestCombo}x`;

    if (timedOut) {
      els.resultTitle.textContent = 'Waktu Habis! ⏱️';
      els.resultSubtitle.textContent = 'Tidak apa-apa, kamu bisa mencoba lagi atau memakai Mode Santai.';
    } else if (earnedStars === 3) {
      els.resultTitle.textContent = 'Sempurna! Bintang Penuh! 🌟';
      els.resultSubtitle.textContent = `Hebat, ${profile.name}! Kamu menguasai materi ${session.post.title}.`;
      playTone('win');
      launchConfetti();
    } else if (earnedStars >= 1) {
      els.resultTitle.textContent = 'Kerja Bagus! 🎉';
      els.resultSubtitle.textContent = `Kamu lulus Pos ${session.post.number}: ${session.post.title}!`;
      playTone('win');
    } else {
      const minCorrect = Math.ceil(total * 0.6);
      els.resultTitle.textContent = 'Yuk Coba Lagi! 💪';
      els.resultSubtitle.textContent = `Butuh minimal 60% benar (${minCorrect}/${total}) untuk meraih ⭐1 dan membuka pos berikutnya.`;
    }

    // Unlock notification
    const nowCompleted = isIslandCompleted(profile, session.island);
    const unlockMessages = [];
    if (earnedStars >= 1 && prevStars === 0 && session.post.number < session.island.posts.length) {
      unlockMessages.push(`🔓 Pos ${session.post.number + 1} di ${session.island.name} kini terbuka!`);
    }
    if (nowCompleted && !wasCompleted) {
      unlockMessages.push(`🏅 Stempel baru terbuka di Paspor: ${session.island.badgeIcon} ${session.island.badgeName}!`);
    }
    if (unlockMessages.length > 0) {
      els.resultUnlock.hidden = false;
      els.resultUnlock.textContent = unlockMessages.join(' ');
    } else {
      els.resultUnlock.hidden = true;
    }

    // Evaluation summary inside Result Modal
    if (els.resultEvalBox) {
      const skillChips = skills
        .map((s) => `<span class="eval-skill-chip">${escapeHtml(s.skill)}: ${s.correct}/${s.total}</span>`)
        .join('');
      els.resultEvalBox.hidden = false;
      els.resultEvalBox.innerHTML = `
        <div class="eval-head-row">
          <h2 class="eval-heading">📋 Evaluasi Belajar</h2>
          <span class="eval-grade-badge ${predicate.cssClass}">Predikat ${predicate.letter} — ${predicate.label}</span>
        </div>
        <div class="eval-skills">${skillChips}</div>
        <p class="eval-advice">💡 ${escapeHtml(predicate.advice)}</p>
      `;
    }

    // Missed review
    if (session.wrongItems.length > 0) {
      els.resultReview.hidden = false;
      els.resultReviewList.innerHTML = '';
      session.wrongItems.forEach((txt) => {
        const li = document.createElement('li');
        li.textContent = txt;
        els.resultReviewList.appendChild(li);
      });
    } else {
      els.resultReview.hidden = true;
    }

    els.resultDialog.showModal();
  }

  // =========================================================================
  // MODALS: MINI DICTIONARY & 10,000-WORD BRITISH DICTIONARY, PASSPORT, REPORT
  // =========================================================================
  let dictActiveTab = 'uk';
  let dictUkLetter = 'A';
  let dictUkLimit = 40;

  function setDictTab(tab) {
    dictActiveTab = tab === 'island' ? 'island' : 'uk';
    const isUk = dictActiveTab === 'uk';
    if (els.dictUkView) els.dictUkView.hidden = !isUk;
    if (els.dictIslandView) els.dictIslandView.hidden = isUk;
    if (els.btnDictTabUk) {
      els.btnDictTabUk.setAttribute('aria-pressed', String(isUk));
      els.btnDictTabUk.className = isUk ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
    }
    if (els.btnDictTabIsland) {
      els.btnDictTabIsland.setAttribute('aria-pressed', String(!isUk));
      els.btnDictTabIsland.className = !isUk ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
    }
  }

  function showDictUkToast(text, stateClass) {
    if (!els.dictUkToast) return;
    els.dictUkToast.hidden = false;
    els.dictUkToast.className = 'pron-status-toast' + (stateClass ? ' ' + stateClass : '');
    els.dictUkToast.textContent = text;
  }

  function renderDictUkAz() {
    if (!els.dictUkAz) return;
    const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    els.dictUkAz.innerHTML = '';
    letters.forEach((lt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'az-btn';
      btn.textContent = lt === 'ALL' ? 'Semua' : lt;
      btn.setAttribute('aria-pressed', String(dictUkLetter === lt));
      btn.addEventListener('click', () => {
        dictUkLetter = lt;
        dictUkLimit = 40;
        renderDictUkAz();
        renderDictUkList();
      });
      els.dictUkAz.appendChild(btn);
    });
  }

  function getFilteredDictUkWords() {
    const query = (els.dictUkSearch ? els.dictUkSearch.value : '').trim().toLowerCase();
    if (!query && dictUkLetter !== 'ALL') {
      const byLetter = window.BRITISH_DICT_BY_LETTER || {};
      return byLetter[dictUkLetter] || [];
    }
    const all = Array.isArray(window.BRITISH_DICT) ? window.BRITISH_DICT : [];
    if (!query) return all;
    return all.filter(
      (item) => item.en.includes(query) || item.id.toLowerCase().includes(query)
    );
  }

  function renderDictUkList() {
    if (!els.dictUkGrid) return;
    const filtered = getFilteredDictUkWords();
    els.dictUkCount.textContent = `${filtered.length.toLocaleString('id-ID')} kata`;
    els.dictUkGrid.innerHTML = '';

    if (filtered.length === 0) {
      els.dictUkGrid.innerHTML = '<p class="modal-lead">Kata tidak ditemukan. Coba kata kunci lain ya!</p>';
      if (els.dictUkMoreWrap) els.dictUkMoreWrap.hidden = true;
      return;
    }

    const slice = filtered.slice(0, dictUkLimit);
    const frag = document.createDocumentFragment();
    slice.forEach((item) => {
      const card = document.createElement('div');
      const isMastered = pronMastered.has(item.en);
      card.className = 'pron-card' + (isMastered ? ' mastered' : '');
      card.innerHTML = `
        <span class="pron-word-en" lang="en-GB">${escapeHtml(item.en)}${isMastered ? ' ✅' : ''}</span>
        <span class="pron-ipa" lang="en-GB">${escapeHtml(item.ipa || '')}</span>
        <span class="pron-word-id">${escapeHtml(item.id)}</span>
        <div class="pron-card-btns">
          <button type="button" class="pron-mini-btn btn-norm" aria-label="Dengar ${escapeHtml(item.en)} normal">🔊 Dengar</button>
          <button type="button" class="pron-mini-btn btn-slow" aria-label="Dengar ${escapeHtml(item.en)} pelan">🐢 Pelan</button>
          <button type="button" class="pron-mini-btn mic-btn" aria-label="Ucapkan ${escapeHtml(item.en)}">🎙️ Ucap</button>
        </div>
      `;

      card.querySelector('.btn-norm').addEventListener('click', () => speakEnglish(item.en, 0.9, preferredAccent));
      card.querySelector('.btn-slow').addEventListener('click', () => speakEnglish(item.en, 0.56, preferredAccent));

      const micBtn = card.querySelector('.mic-btn');
      micBtn.addEventListener('click', () => {
        startSpeechCheck(
          item.en,
          () => {
            micBtn.classList.add('listening');
            micBtn.textContent = '🔴 Dengar...';
            showDictUkToast(`🎙️ Ucapkan kata British: "${item.en}" ${item.ipa}`, '');
          },
          (res) => {
            micBtn.classList.remove('listening');
            micBtn.textContent = '🎙️ Ucap';
            if (!res.supported) {
              showDictUkToast('Browser ini belum mendukung tes mikrofon otomatis. Gunakan Chrome/Edge/Safari.', 'is-try');
              return;
            }
            if (res.ok) {
              pronMastered.add(item.en);
              updatePronScorePill();
              playTone('correct');
              showDictUkToast(`✅ Hebat! Pengucapan "${item.en}" tepat!`, 'is-ok');
              renderDictUkList();
            } else if (res.error === 'not-allowed') {
              showDictUkToast('⚠️ Izin mikrofon ditolak. Izinkan mikrofon di browser lalu coba lagi.', 'is-try');
            } else {
              playTone('wrong');
              const heardInfo = res.heard ? ` Terdengar: "${res.heard}".` : ' Suara belum terdengar jelas.';
              showDictUkToast(`💡 Belum tepat untuk "${item.en}".${heardInfo} Coba dengar 🐢 Pelan lalu ulangi!`, 'is-try');
            }
          }
        );
      });

      frag.appendChild(card);
    });
    els.dictUkGrid.appendChild(frag);
    if (els.dictUkMoreWrap) els.dictUkMoreWrap.hidden = filtered.length <= dictUkLimit;
  }

  function openDictionary() {
    const profile = getActiveProfile();

    // Populate island filter once
    if (els.dictFilter.options.length <= 1) {
      window.ISLANDS.forEach((isl) => {
        const opt = document.createElement('option');
        opt.value = isl.id;
        opt.textContent = `${isl.icon} Kelas ${isl.grade} — ${isl.name}`;
        els.dictFilter.appendChild(opt);
      });
    }

    updateAccentButtons();
    renderDictUkAz();
    renderDictUkList();
    renderDictionaryCards(profile, els.dictFilter.value);
    setDictTab('uk');
    els.dictionaryDialog.showModal();
  }

  function renderDictionaryCards(profile, filterIslandId) {
    els.dictGrid.innerHTML = '';
    const unlockedWords = [];

    window.ISLANDS.forEach((island) => {
      if (filterIslandId !== 'all' && island.id !== filterIslandId) return;
      island.posts.forEach((post, idx) => {
        // Show vocab from played posts OR unlocked pos 1 of active island so it's immediately useful
        const isAvailable =
          profile.playedPosts[post.id] ||
          (profile.stars[post.id] || 0) > 0 ||
          (island.id === activeIslandId && idx === 0);
        if (isAvailable) {
          post.vocab.forEach((v) => {
            unlockedWords.push({ ...v, islandName: island.name, grade: island.grade });
          });
        }
      });
    });

    els.dictCount.textContent = `${unlockedWords.length} kosakata tersedia`;

    if (unlockedWords.length === 0) {
      els.dictGrid.innerHTML =
        '<p class="modal-lead">Mainkan pos di pulau ini dulu untuk membuka kartu kosakata!</p>';
      return;
    }

    unlockedWords.forEach((v) => {
      const card = document.createElement('div');
      card.className = 'vocab-card';
      card.innerHTML = `
        <div class="vocab-top">
          <span class="vocab-emoji" aria-hidden="true">${v.emoji}</span>
          <button type="button" class="speak-mini-btn" aria-label="Dengarkan ${v.en}">🔊</button>
        </div>
        <span class="vocab-en" lang="en">${v.en}</span>
        <span class="vocab-id">${v.id}</span>
        <span class="vocab-ex" lang="en">"${v.example}"</span>
      `;
      card.querySelector('.speak-mini-btn').addEventListener('click', () => speakEnglish(v.en));
      els.dictGrid.appendChild(card);
    });
  }

  function openPassport() {
    const profile = getActiveProfile();
    const totalStars = getTotalStars(profile);
    const earnedBadges = window.ISLANDS.filter((i) => isIslandCompleted(profile, i)).length;

    els.passportHero.innerHTML = `
      <span class="passport-avatar" aria-hidden="true">${profile.avatar}</span>
      <div>
        <h2 style="margin:0 0 4px;">${escapeHtml(profile.name)}</h2>
        <p style="margin:0; font-weight:800; color:#475569;">
          ⭐ ${totalStars} / ${getMaxTotalStars()} Bintang · 🏅 ${earnedBadges} / ${window.ISLANDS.length} Stempel Pulau
        </p>
      </div>
    `;

    els.badgeGrid.innerHTML = '';
    window.ISLANDS.forEach((island) => {
      const earned = isIslandCompleted(profile, island);
      const stars = getIslandStars(profile, island);
      const card = document.createElement('div');
      card.className = 'badge-card ' + (earned ? 'earned' : 'locked');
      card.innerHTML = `
        <span class="badge-emoji" aria-hidden="true">${earned ? island.badgeIcon : '🔒'}</span>
        <span class="badge-name">${island.badgeName}</span>
        <span class="badge-sub">Kelas ${island.grade} · ⭐ ${stars}/${getIslandMaxStars(island)}</span>
      `;
      els.badgeGrid.appendChild(card);
    });

    els.passportDialog.showModal();
  }

  function openReport() {
    const profile = getActiveProfile();
    const totalStars = getTotalStars(profile);

    let rowsHtml = '';
    window.ISLANDS.forEach((island) => {
      const stars = getIslandStars(profile, island);
      const totalPosts = island.posts.length;
      const donePosts = island.posts.filter((p) => (profile.stars[p.id] || 0) >= 1).length;
      const status =
        donePosts === totalPosts ? '✅ Tuntas' : donePosts > 0 ? '🟡 Sedang Belajar' : '⚪ Belum Mulai';
      rowsHtml += `
        <tr>
          <td><strong>Kelas ${island.grade}</strong> · ${island.icon} ${island.name}</td>
          <td>${donePosts} / ${totalPosts} Pos</td>
          <td>⭐ ${stars} / ${getIslandMaxStars(island)}</td>
          <td>${status}</td>
        </tr>
      `;
    });

    const mistakesHtml =
      profile.mistakes.length > 0
        ? `<ul style="margin:8px 0 0; padding-left:18px; font-weight:700; font-size:0.9rem;">
            ${profile.mistakes
              .slice(0, 6)
              .map((m) => `<li><strong>Kelas ${m.grade} (${m.postTitle}):</strong> ${escapeHtml(m.detail)}</li>`)
              .join('')}
          </ul>`
        : '<p style="margin:6px 0 0; color:#16a34a; font-weight:800;">Belum ada catatan kesalahan. Bagus sekali!</p>';

    const historyRows = Array.isArray(profile.history) && profile.history.length > 0
      ? `<h2 class="section-heading" style="margin-top:16px;">Riwayat Evaluasi Terakhir</h2>
         <div class="table-scroll-wrap">
           <table class="report-table">
             <thead>
               <tr>
                 <th scope="col">Tanggal</th>
                 <th scope="col">Materi</th>
                 <th scope="col">Level</th>
                 <th scope="col">Nilai</th>
               </tr>
             </thead>
             <tbody>
               ${profile.history.slice(0, 6).map((h) => `
                 <tr>
                   <td>${escapeHtml(h.dateStr)}</td>
                   <td>Kls ${h.grade} · ${escapeHtml(h.postTitle)}</td>
                   <td style="text-transform:capitalize;">${escapeHtml(h.difficulty || 'normal')}</td>
                   <td><strong>${h.accuracy}</strong> (${h.correctCount}/${h.total}) · ${escapeHtml(h.predikat)}</td>
                 </tr>
               `).join('')}
             </tbody>
           </table>
         </div>`
      : '';

    els.reportContent.innerHTML = `
      <p class="modal-lead">
        Siswa: <strong>${profile.avatar} ${escapeHtml(profile.name)}</strong> ·
        Total Bintang: <strong>⭐ ${totalStars} / ${getMaxTotalStars()}</strong> ·
        Total Sesi Dimainkan: <strong>${profile.sessionsCount || 0}</strong>
      </p>
      <div class="table-scroll-wrap">
        <table class="report-table">
          <caption class="visually-hidden">Ringkasan progres belajar per kelas</caption>
          <thead>
            <tr>
              <th scope="col">Pulau / Kelas</th>
              <th scope="col">Pos Selesai</th>
              <th scope="col">Bintang</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${historyRows}
      <h2 class="section-heading">Materi yang Perlu Diulang</h2>
      ${mistakesHtml}
    `;

    els.reportDialog.showModal();
  }

  // =========================================================================
  // PDF EVALUATION EXPORT (jsPDF — 100% OFFLINE)
  // =========================================================================
  function cleanPdfText(str) {
    // Keep Latin/ASCII + standard punctuation safe for jsPDF built-in Helvetica font
    return String(str || '')
      .replace(/[^\x20-\x7E\u00C0-\u00FF\n]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async function downloadSessionEvaluationPdf() {
    if (!lastEvaluation) return;
    if (!window.jspdf || !window.jspdf.jsPDF) {
      window.alert('Pustaka PDF belum siap. Silakan muat ulang halaman.');
      return;
    }

    const ev = lastEvaluation;
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    let y = 16;

    // Header band
    doc.setFillColor(255, 251, 235);
    doc.rect(0, 0, pageW, 38, 'F');
    doc.setDrawColor(245, 158, 11);
    doc.setLineWidth(1.2);
    doc.line(0, 38, pageW, 38);

    const logoData = await loadLogoDataUrl();
    if (logoData) {
      doc.addImage(logoData, 'PNG', 14, 7, 22, 22);
    }

    const titleX = logoData ? 41 : 16;
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('LAPORAN EVALUASI HASIL BELAJAR', titleX, 16);

    doc.setFontSize(11);
    doc.setTextColor(180, 83, 9);
    doc.text('English Island Adventure - SD Kelas 1-6', titleX, 23);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text('Karya: Mario Fahmi Syahrial, M.Pd', titleX, 30);

    y = 48;

    // Identity Box
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.4);
    doc.roundedRect(14, y, pageW - 28, 30, 3, 3, 'FD');

    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text('Nama Siswa', 19, y + 8);
    doc.text('Pulau / Kelas', 19, y + 16);
    doc.text('Materi Pos', 19, y + 24);

    doc.setFont('helvetica', 'normal');
    doc.text(': ' + cleanPdfText(ev.studentName), 48, y + 8);
    doc.text(': ' + cleanPdfText(`${ev.islandName} (Kelas ${ev.grade})`), 48, y + 16);
    doc.text(': ' + cleanPdfText(`Pos ${ev.postNumber} - ${ev.postTitle}`), 48, y + 24);

    doc.setFont('helvetica', 'bold');
    doc.text('Tanggal', 124, y + 8);
    doc.text('Level Soal', 124, y + 16);
    doc.text('Predikat', 124, y + 24);

    doc.setFont('helvetica', 'normal');
    doc.text(': ' + cleanPdfText(ev.dateStr), 146, y + 8);
    doc.text(': ' + cleanPdfText(String(ev.difficulty || 'normal').toUpperCase()), 146, y + 16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 163, 74);
    doc.text(`: ${ev.predicate.letter} (${ev.predicate.label})`, 146, y + 24);

    y += 38;

    // 4 Score Metric Cards
    const cardW = (pageW - 28 - 9) / 4;
    const metrics = [
      { label: 'NILAI AKHIR', value: `${ev.accuracy} / 100` },
      { label: 'JAWABAN BENAR', value: `${ev.correctCount} / ${ev.total}` },
      { label: 'BINTANG', value: `${ev.earnedStars} / 3 Bintang` },
      { label: 'KOMBO TERBAIK', value: `${ev.bestCombo}x` }
    ];
    metrics.forEach((m, idx) => {
      const cx = 14 + idx * (cardW + 3);
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(cx, y, cardW, 20, 2.5, 2.5, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(m.label, cx + cardW / 2, y + 7, { align: 'center' });
      doc.setFontSize(11.5);
      doc.setTextColor(15, 23, 42);
      doc.text(m.value, cx + cardW / 2, y + 15, { align: 'center' });
    });

    y += 28;

    // Skill Analysis Section
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('A. Analisis Keterampilan Bahasa Inggris', 14, y);
    y += 6;

    doc.setFontSize(9.5);
    ev.skills.forEach((s) => {
      const pct = Math.round((s.correct / s.total) * 100);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 41, 59);
      doc.text(`- ${cleanPdfText(s.skill)}`, 18, y);
      doc.setFont('helvetica', 'normal');
      doc.text(`${s.correct} / ${s.total} benar (${pct}%)`, 85, y);

      // Mini progress bar
      doc.setFillColor(226, 232, 240);
      doc.rect(128, y - 3.2, 62, 3.6, 'F');
      doc.setFillColor(pct >= 80 ? 22 : pct >= 60 ? 245 : 220, pct >= 80 ? 163 : pct >= 60 ? 158 : 38, pct >= 80 ? 74 : pct >= 60 ? 11 : 38);
      doc.rect(128, y - 3.2, Math.max(2, (62 * pct) / 100), 3.6, 'F');
      y += 7;
    });

    y += 3;

    // Recommendation Box
    doc.setFillColor(239, 246, 255);
    doc.setDrawColor(147, 197, 253);
    const adviceLines = doc.splitTextToSize('Rekomendasi Belajar: ' + cleanPdfText(ev.predicate.advice), pageW - 36);
    const adviceH = adviceLines.length * 5 + 8;
    doc.roundedRect(14, y, pageW - 28, adviceH, 2.5, 2.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 64, 175);
    doc.text(adviceLines, 18, y + 6.5);
    y += adviceH + 8;

    // Question-by-Question Evaluation Table
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('B. Rincian Evaluasi Per Soal', 14, y);
    y += 5;

    // Table header
    const drawTableHeader = () => {
      doc.setFillColor(15, 23, 42);
      doc.rect(14, y, pageW - 28, 7.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(255, 255, 255);
      doc.text('No', 17, y + 5);
      doc.text('Keterampilan', 27, y + 5);
      doc.text('Status', 66, y + 5);
      doc.text('Catatan / Pembahasan Materi', 86, y + 5);
      y += 7.5;
    };
    drawTableHeader();

    ev.answerLog.forEach((item, idx) => {
      const noteText = cleanPdfText(item.explanation || item.prompt);
      const noteLines = doc.splitTextToSize(noteText, pageW - 104);
      const rowH = Math.max(7, noteLines.length * 4.2 + 2.8);

      if (y + rowH > pageH - 26) {
        doc.addPage();
        y = 18;
        drawTableHeader();
      }

      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(14, y, pageW - 28, rowH, 'F');
      }
      doc.setDrawColor(226, 232, 240);
      doc.line(14, y + rowH, pageW - 14, y + rowH);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(String(item.num), 17, y + 4.8);
      doc.text(cleanPdfText(item.skill), 27, y + 4.8);

      doc.setFont('helvetica', 'bold');
      if (item.isCorrect) {
        doc.setTextColor(22, 163, 74);
        doc.text('BENAR', 66, y + 4.8);
      } else {
        doc.setTextColor(220, 38, 38);
        doc.text('ULANGI', 66, y + 4.8);
      }

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      doc.text(noteLines, 86, y + 4.8);
      y += rowH;
    });

    // Signature & Footer
    if (y > pageH - 36) {
      doc.addPage();
      y = 22;
    } else {
      y += 10;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text('Mengetahui, Guru / Orang Tua', pageW - 64, y);
    doc.line(pageW - 68, y + 16, pageW - 18, y + 16);

    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('English Island Adventure (SD Kelas 1-6) | Karya: Mario Fahmi Syahrial, M.Pd', 14, pageH - 10);

    const fileName = `Evaluasi-${sanitizeFilename(ev.studentName)}-Kls${ev.grade}-Pos${ev.postNumber}.pdf`;
    doc.save(fileName);
  }

  async function downloadFullReportPdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      window.alert('Pustaka PDF belum siap. Silakan muat ulang halaman.');
      return;
    }

    const profile = getActiveProfile();
    const totalStars = getTotalStars(profile);
    const maxStars = getMaxTotalStars();
    const overallPct = Math.round((totalStars / maxStars) * 100);

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    let y = 16;

    // Header
    doc.setFillColor(255, 251, 235);
    doc.rect(0, 0, pageW, 38, 'F');
    doc.setDrawColor(245, 158, 11);
    doc.setLineWidth(1.2);
    doc.line(0, 38, pageW, 38);

    const logoData = await loadLogoDataUrl();
    if (logoData) {
      doc.addImage(logoData, 'PNG', 14, 7, 22, 22);
    }

    const titleX = logoData ? 41 : 16;
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15.5);
    doc.text('LAPORAN PERKEMBANGAN BELAJAR SISWA', titleX, 16);

    doc.setFontSize(10.5);
    doc.setTextColor(180, 83, 9);
    doc.text('English Island Adventure - SD Kelas 1-6 (Kurikulum Merdeka)', titleX, 23);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text('Karya: Mario Fahmi Syahrial, M.Pd', titleX, 30);

    y = 48;

    // Student Summary
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(14, y, pageW - 28, 22, 3, 3, 'FD');

    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text('Nama Siswa', 19, y + 8);
    doc.text('Total Bintang', 19, y + 16);
    doc.setFont('helvetica', 'normal');
    doc.text(': ' + cleanPdfText(profile.name), 50, y + 8);
    doc.text(`: ${totalStars} / ${maxStars} Bintang (${overallPct}%)`, 50, y + 16);

    doc.setFont('helvetica', 'bold');
    doc.text('Tanggal Cetak', 120, y + 8);
    doc.text('Sesi Selesai', 120, y + 16);
    doc.setFont('helvetica', 'normal');
    doc.text(': ' + cleanPdfText(formatDateId(new Date())), 150, y + 8);
    doc.text(`: ${profile.sessionsCount || 0} sesi`, 150, y + 16);

    y += 30;

    // 7-Island Progress Table
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('A. Rekapitulasi Capaian Per Pulau (Kelas 1-6)', 14, y);
    y += 5;

    doc.setFillColor(15, 23, 42);
    doc.rect(14, y, pageW - 28, 7.5, 'F');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text('Kelas & Pulau', 17, y + 5);
    doc.text('Fokus Kurikulum', 72, y + 5);
    doc.text('Pos', 136, y + 5);
    doc.text('Bintang', 153, y + 5);
    doc.text('Status', 174, y + 5);
    y += 7.5;

    window.ISLANDS.forEach((island, idx) => {
      const stars = getIslandStars(profile, island);
      const totalPosts = island.posts.length;
      const donePosts = island.posts.filter((p) => (profile.stars[p.id] || 0) >= 1).length;
      const status = donePosts === totalPosts ? 'Tuntas' : donePosts > 0 ? 'Proses' : 'Belum';

      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(14, y, pageW - 28, 7.5, 'F');
      }
      doc.setDrawColor(226, 232, 240);
      doc.line(14, y + 7.5, pageW - 14, y + 7.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text(cleanPdfText(`Kls ${island.grade} - ${island.name}`), 17, y + 5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(cleanPdfText(island.phase).slice(0, 34), 72, y + 5);
      doc.text(`${donePosts}/${totalPosts}`, 136, y + 5);
      doc.text(`${stars}/${getIslandMaxStars(island)}`, 153, y + 5);
      doc.text(status, 174, y + 5);
      y += 7.5;
    });

    y += 8;

    // Recent History
    const hasHistory = Array.isArray(profile.history) && profile.history.length > 0;
    if (hasHistory) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text('B. Riwayat Evaluasi Sesi Terakhir', 14, y);
      y += 6;

      doc.setFontSize(8.5);
      profile.history.slice(0, 8).forEach((h) => {
        if (y > pageH - 30) {
          doc.addPage();
          y = 18;
        }
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(30, 41, 59);
        const line = cleanPdfText(
          `- [${h.dateStr}] Kls ${h.grade} (${h.postTitle}) | Level: ${String(h.difficulty || 'normal').toUpperCase()} | Nilai: ${h.accuracy} (${h.correctCount}/${h.total}) | ${h.predikat}`
        );
        const wrapped = doc.splitTextToSize(line, pageW - 30);
        doc.text(wrapped, 16, y);
        y += wrapped.length * 4.5 + 1.5;
      });
      y += 5;
    }

    // Mistakes to Review
    if (y > pageH - 42) {
      doc.addPage();
      y = 18;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(`${hasHistory ? 'C' : 'B'}. Catatan Materi yang Perlu Diulang`, 14, y);
    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    if (profile.mistakes && profile.mistakes.length > 0) {
      profile.mistakes.slice(0, 8).forEach((m) => {
        if (y > pageH - 28) {
          doc.addPage();
          y = 18;
        }
        const txt = cleanPdfText(`- Kelas ${m.grade} (${m.postTitle}): ${m.detail}`);
        const wrapped = doc.splitTextToSize(txt, pageW - 32);
        doc.setTextColor(153, 27, 27);
        doc.text(wrapped, 16, y);
        y += wrapped.length * 4.5 + 1.5;
      });
    } else {
      doc.setTextColor(22, 163, 74);
      doc.text('Belum ada catatan kesalahan. Pertahankan prestasi belajarmu!', 16, y);
      y += 8;
    }

    // Footer & Signature
    y = Math.max(y + 8, pageH - 36);
    if (y > pageH - 26) {
      doc.addPage();
      y = 24;
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text('Mengetahui, Guru / Orang Tua', pageW - 64, y);
    doc.line(pageW - 68, y + 15, pageW - 18, y + 15);

    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('English Island Adventure (SD Kelas 1-6) | Karya: Mario Fahmi Syahrial, M.Pd', 14, pageH - 10);

    doc.save(`Laporan-Evaluasi-${sanitizeFilename(profile.name)}.pdf`);
  }

  // =========================================================================
  // QR CODE / BARCODE ACCESS MODAL
  // =========================================================================
  function getBaseGameUrl() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('kelas');
      return url.toString();
    } catch (_) {
      return window.location.href;
    }
  }

  function buildTargetUrl(baseUrl, gradeVal) {
    const trimmed = (baseUrl || '').trim();
    if (!trimmed) return '';
    try {
      const url = new URL(trimmed);
      if (gradeVal && gradeVal !== 'all') {
        url.searchParams.set('kelas', gradeVal);
      } else {
        url.searchParams.delete('kelas');
      }
      return url.toString();
    } catch (_) {
      return trimmed;
    }
  }

  function drawQrToCanvas(canvas, text) {
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    if (!text || typeof window.qrcode !== 'function') {
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Masukkan link valid', size / 2, size / 2);
      return;
    }

    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      const count = qr.getModuleCount();
      const margin = 16;
      const cell = (size - margin * 2) / count;

      ctx.fillStyle = '#0f172a';
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            ctx.fillRect(
              Math.floor(margin + c * cell),
              Math.floor(margin + r * cell),
              Math.ceil(cell),
              Math.ceil(cell)
            );
          }
        }
      }
    } catch (_) {
      ctx.fillStyle = '#dc2626';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Link terlalu panjang', size / 2, size / 2);
    }
  }

  function updateQrPreview() {
    const urlText = els.qrUrlInput.value.trim();
    const gradeVal = els.qrGradeSelect.value;

    const isLocal =
      urlText.startsWith('file://') ||
      urlText.includes('://localhost') ||
      urlText.includes('://127.0.0.1');
    els.qrLocalTip.hidden = !isLocal;

    if (gradeVal === 'all') {
      els.qrPosterSub.textContent = 'SD Kelas 1–6 · Scan untuk Bermain';
    } else if (gradeVal === 'ucapan') {
      els.qrPosterSub.textContent = '🎙️ Pulau Ucapan — Latihan Pronunciation A–Z';
    } else {
      const isl = window.ISLANDS.find((i) => String(i.grade) === gradeVal);
      els.qrPosterSub.textContent = isl
        ? `${isl.icon} Kelas ${isl.grade} — ${isl.name}`
        : `Kelas ${gradeVal}`;
    }

    els.qrPosterUrl.textContent = urlText;
    drawQrToCanvas(els.qrCanvas, urlText);
  }

  function openQrDialog() {
    const activeIsland = window.ISLANDS.find((i) => i.id === activeIslandId);
    els.qrGradeSelect.value = 'all';
    if (!els.qrUrlInput.value.trim()) {
      els.qrUrlInput.value = getBaseGameUrl();
    } else if (activeIsland) {
      els.qrUrlInput.value = buildTargetUrl(els.qrUrlInput.value, 'all');
    }
    updateQrPreview();
    els.qrDialog.showModal();
  }

  function downloadQrPoster() {
    const urlText = els.qrUrlInput.value.trim();
    const subText = els.qrPosterSub.textContent;
    const poster = document.createElement('canvas');
    poster.width = 540;
    poster.height = 680;
    const ctx = poster.getContext('2d');

    // Background
    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(0, 0, poster.width, poster.height);

    // Outer border
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, poster.width - 28, poster.height - 28);

    // Header
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('English Island Adventure', poster.width / 2, 74);

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(subText, poster.width / 2, 112);

    // QR Canvas box
    const qrTemp = document.createElement('canvas');
    qrTemp.width = 400;
    qrTemp.height = 400;
    drawQrToCanvas(qrTemp, urlText);
    ctx.drawImage(qrTemp, 70, 140);

    // Footer instruction, URL & creator credit
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Arahkan kamera HP untuk mulai bermain!', poster.width / 2, 578);

    ctx.fillStyle = '#64748b';
    ctx.font = '13px sans-serif';
    const shortUrl = urlText.length > 56 ? urlText.slice(0, 53) + '...' : urlText;
    ctx.fillText(shortUrl, poster.width / 2, 608);

    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Karya: Mario Fahmi Syahrial, M.Pd', poster.width / 2, 642);

    const link = document.createElement('a');
    link.download = 'QR-English-Island.png';
    link.href = poster.toDataURL('image/png');
    link.click();
  }

  // =========================================================================
  // PRONUNCIATION LAB (10,000 BRITISH WORDS A-Z + SPEECH RECOGNITION)
  // =========================================================================
  const SpeechRecClass = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let activeRecognition = null;
  let pronLetter = 'A';
  let pronLimit = 40;
  let pronMastered = new Set();
  let pronQuizItems = [];
  let pronQuizIdx = 0;
  let pronQuizScore = 0;

  function updateAccentButtons() {
    const isGb = preferredAccent === 'en-GB';
    if (els.btnAccentGb) els.btnAccentGb.setAttribute('aria-pressed', String(isGb));
    if (els.btnAccentUs) els.btnAccentUs.setAttribute('aria-pressed', String(!isGb));
    if (els.btnDictAccentGb) els.btnDictAccentGb.setAttribute('aria-pressed', String(isGb));
    if (els.btnDictAccentUs) els.btnDictAccentUs.setAttribute('aria-pressed', String(!isGb));
    updateVoiceStatusUI();
  }

  function normalizeSpoken(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim();
  }

  // Bidirectional UK<->US spellings & common English homophones for fair microphone grading
  const SPEECH_EQUIVALENTS = [
    ['colour', 'color'], ['colours', 'colors'], ['colourful', 'colorful'],
    ['centre', 'center'], ['centres', 'centers'],
    ['favourite', 'favorite'], ['favourites', 'favorites'],
    ['theatre', 'theater'], ['theatres', 'theaters'],
    ['neighbour', 'neighbor'], ['neighbours', 'neighbors'], ['neighbourhood', 'neighborhood'],
    ['organise', 'organize'], ['organised', 'organized'], ['organisation', 'organization'],
    ['recognise', 'recognize'], ['recognised', 'recognized'],
    ['realise', 'realize'], ['realised', 'realized'],
    ['apologise', 'apologize'], ['apologised', 'apologized'],
    ['analyse', 'analyze'], ['analysed', 'analyzed'],
    ['metre', 'meter'], ['kilometre', 'kilometer'], ['centimetre', 'centimeter'], ['litre', 'liter'],
    ['grey', 'gray'], ['tyre', 'tire'], ['programme', 'program'],
    ['catalogue', 'catalog'], ['dialogue', 'dialog'],
    ['travelling', 'traveling'], ['traveller', 'traveler'], ['cancelled', 'canceled'],
    ['defence', 'defense'], ['offence', 'offense'], ['licence', 'license'], ['practise', 'practice'],
    ['cheque', 'check'], ['jewellery', 'jewelry'], ['pyjamas', 'pajamas'],
    ['aluminium', 'aluminum'], ['aeroplane', 'airplane'],
    ['cosy', 'cozy'], ['doughnut', 'donut'], ['moustache', 'mustache'], ['plough', 'plow'],
    ['humour', 'humor'], ['flavour', 'flavor'], ['behaviour', 'behavior'], ['honour', 'honor'],
    ['harbour', 'harbor'], ['labour', 'labor'], ['rumour', 'rumor'], ['saviour', 'savior'],
    ['skilful', 'skillful'], ['fulfil', 'fulfill'], ['enrol', 'enroll'],
    ['marvellous', 'marvelous'], ['woollen', 'woolen'],
    // Common English homophones
    ['sea', 'see'], ['sun', 'son'], ['write', 'right'], ['two', 'to', 'too'],
    ['one', 'won'], ['four', 'for'], ['eight', 'ate'], ['flower', 'flour'],
    ['hour', 'our'], ['here', 'hear'], ['know', 'no'], ['new', 'knew'],
    ['read', 'red'], ['buy', 'by', 'bye'], ['pair', 'pear'], ['piece', 'peace'],
    ['meet', 'meat'], ['week', 'weak'], ['night', 'knight'], ['blue', 'blew'],
    ['break', 'brake'], ['mail', 'male'], ['tail', 'tale'], ['wait', 'weight'],
    ['wear', 'where'], ['wood', 'would'], ['eye', 'i'], ['be', 'bee'],
    ['ant', 'aunt'], ['bare', 'bear'], ['deer', 'dear'], ['hair', 'hare'],
    ['hole', 'whole'], ['made', 'maid'], ['plain', 'plane'], ['rain', 'reign'],
    ['road', 'rode'], ['sail', 'sale'], ['steal', 'steel'], ['sum', 'some'],
    ['their', 'there'], ['threw', 'through'], ['way', 'weigh'], ['weather', 'whether'],
    ['hi', 'high'], ['die', 'dye'], ['cent', 'scent', 'sent'], ['cell', 'sell']
  ];

  const SPEECH_EQUIV_MAP = new Map();
  SPEECH_EQUIVALENTS.forEach((group) => {
    const existing = new Set();
    group.forEach((w) => {
      existing.add(w);
      if (SPEECH_EQUIV_MAP.has(w)) {
        SPEECH_EQUIV_MAP.get(w).forEach((x) => existing.add(x));
      }
    });
    existing.forEach((w) => SPEECH_EQUIV_MAP.set(w, existing));
  });

  function getAcceptedSpeechForms(targetWord) {
    const norm = normalizeSpoken(targetWord);
    const accepted = new Set([norm]);
    if (norm.includes('-')) accepted.add(norm.replace(/-/g, ' '));
    const eq = SPEECH_EQUIV_MAP.get(norm);
    if (eq) eq.forEach((w) => accepted.add(w));
    return accepted;
  }

  function matchesSpeechTranscript(targetWord, transcripts) {
    const accepted = getAcceptedSpeechForms(targetWord);
    return transcripts.some((t) => {
      if (accepted.has(t)) return true;
      return t.split(/\s+/).some((tok) => accepted.has(tok));
    });
  }

  function startSpeechCheck(targetWord, onListening, onDone) {
    if (!SpeechRecClass) {
      onDone({ supported: false, ok: false, heard: '' });
      return;
    }
    try {
      if (activeRecognition) {
        activeRecognition.abort();
        activeRecognition = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();

      const rec = new SpeechRecClass();
      activeRecognition = rec;
      rec.lang = preferredAccent || 'en-GB';
      rec.interimResults = false;
      rec.maxAlternatives = 5;

      let finished = false;
      const finish = (payload) => {
        if (finished) return;
        finished = true;
        activeRecognition = null;
        onDone(payload);
      };

      rec.onstart = () => onListening();
      rec.onresult = (event) => {
        const results = event.results && event.results[0] ? Array.from(event.results[0]) : [];
        const transcripts = results.map((r) => normalizeSpoken(r.transcript)).filter(Boolean);
        const primaryHeard = transcripts[0] || '';
        const isMatch = matchesSpeechTranscript(targetWord, transcripts);
        finish({ supported: true, ok: isMatch, heard: primaryHeard });
      };
      rec.onerror = (event) => {
        finish({ supported: true, ok: false, error: event.error || 'unknown', heard: '' });
      };
      rec.onend = () => {
        finish({ supported: true, ok: false, error: 'no-speech', heard: '' });
      };
      rec.start();
    } catch (_) {
      onDone({ supported: true, ok: false, error: 'failed', heard: '' });
    }
  }

  function showPronToast(text, stateClass) {
    if (!els.pronStatusToast) return;
    els.pronStatusToast.hidden = false;
    els.pronStatusToast.className = 'pron-status-toast' + (stateClass ? ' ' + stateClass : '');
    els.pronStatusToast.textContent = text;
  }

  function updatePronScorePill() {
    if (els.pronScorePill) {
      els.pronScorePill.textContent = `✅ Tepat: ${pronMastered.size}`;
    }
    if (activeIslandId === 'ucapan' && els.islandStars) {
      els.islandStars.textContent = `✅ ${pronMastered.size} Kata Tepat`;
    }
  }

  function renderPronAzBar() {
    if (!els.pronAzBar) return;
    const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    els.pronAzBar.innerHTML = '';
    letters.forEach((lt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'az-btn';
      btn.textContent = lt === 'ALL' ? 'Semua' : lt;
      btn.setAttribute('aria-pressed', String(pronLetter === lt));
      btn.addEventListener('click', () => {
        pronLetter = lt;
        pronLimit = 40;
        renderPronAzBar();
        renderPronList();
      });
      els.pronAzBar.appendChild(btn);
    });
  }

  function getFilteredPronWords() {
    const query = (els.pronSearchInput ? els.pronSearchInput.value : '').trim().toLowerCase();
    if (!query && pronLetter !== 'ALL') {
      const byLetter = window.BRITISH_DICT_BY_LETTER || {};
      return byLetter[pronLetter] || [];
    }
    const all = Array.isArray(window.BRITISH_DICT) ? window.BRITISH_DICT : [];
    if (!query) return all;
    return all.filter(
      (item) => item.en.includes(query) || item.id.toLowerCase().includes(query)
    );
  }

  function renderPronList() {
    if (!els.pronGrid) return;
    const filtered = getFilteredPronWords();
    els.pronCount.textContent = `${filtered.length.toLocaleString('id-ID')} kata`;
    els.pronGrid.innerHTML = '';

    if (filtered.length === 0) {
      els.pronGrid.innerHTML = '<p class="modal-lead">Kata tidak ditemukan. Coba kata kunci lain ya!</p>';
      els.pronMoreWrap.hidden = true;
      return;
    }

    const slice = filtered.slice(0, pronLimit);
    const frag = document.createDocumentFragment();
    slice.forEach((item) => {
      const card = document.createElement('div');
      const isMastered = pronMastered.has(item.en.toLowerCase());
      card.className = 'pron-card' + (isMastered ? ' mastered' : '');
      card.innerHTML = `
        <span class="pron-word-en" lang="en-GB">${escapeHtml(item.en)}${isMastered ? ' ✅' : ''}</span>
        <span class="pron-ipa" lang="en-GB">${escapeHtml(item.ipa || '')}</span>
        <span class="pron-word-id">${escapeHtml(item.id)}</span>
        <div class="pron-card-btns">
          <button type="button" class="pron-mini-btn btn-norm" aria-label="Dengar ${escapeHtml(item.en)} kecepatan normal">🔊 Normal</button>
          <button type="button" class="pron-mini-btn btn-slow" aria-label="Dengar ${escapeHtml(item.en)} kecepatan pelan">🐢 Pelan</button>
          <button type="button" class="pron-mini-btn mic-btn" aria-label="Ucapkan ${escapeHtml(item.en)}">🎙️ Ucap</button>
        </div>
      `;

      card.querySelector('.btn-norm').addEventListener('click', () => speakEnglish(item.en, 0.9, preferredAccent));
      card.querySelector('.btn-slow').addEventListener('click', () => speakEnglish(item.en, 0.56, preferredAccent));

      const micBtn = card.querySelector('.mic-btn');
      micBtn.addEventListener('click', () => {
        startSpeechCheck(
          item.en,
          () => {
            micBtn.classList.add('listening');
            micBtn.textContent = '🔴 Dengar...';
            showPronToast(`🎙️ Silakan ucapkan kata: "${item.en}" ${item.ipa || ''}`, '');
          },
          (res) => {
            micBtn.classList.remove('listening');
            micBtn.textContent = '🎙️ Ucap';
            if (!res.supported) {
              els.pronMicNotice.hidden = false;
              showPronToast('Browser ini belum mendukung mikrofon otomatis. Gunakan Chrome/Edge/Safari.', 'is-try');
              return;
            }
            if (res.ok) {
              pronMastered.add(item.en.toLowerCase());
              updatePronScorePill();
              playTone('correct');
              showPronToast(`✅ Hebat! Pengucapan "${item.en}" tepat!`, 'is-ok');
              renderPronList();
            } else if (res.error === 'not-allowed') {
              showPronToast('⚠️ Izin mikrofon ditolak. Izinkan mikrofon di browser lalu coba lagi.', 'is-try');
            } else {
              playTone('wrong');
              const heardInfo = res.heard ? ` Terdengar: "${res.heard}".` : ' Suara belum terdengar jelas.';
              showPronToast(`💡 Belum tepat untuk "${item.en}".${heardInfo} Coba dengar 🐢 Pelan lalu ulangi!`, 'is-try');
            }
          }
        );
      });

      frag.appendChild(card);
    });
    els.pronGrid.appendChild(frag);

    els.pronMoreWrap.hidden = filtered.length <= pronLimit;
  }

  function startPronQuiz() {
    const pool = Array.isArray(window.DAILY_VOCAB) && window.DAILY_VOCAB.length
      ? window.DAILY_VOCAB
      : (Array.isArray(window.BRITISH_DICT) ? window.BRITISH_DICT : []);
    pronQuizItems = shuffleArray(pool).slice(0, 10);
    pronQuizIdx = 0;
    pronQuizScore = 0;
    renderPronQuizCard();
  }

  function renderPronQuizCard() {
    if (!pronQuizItems.length) return;
    const item = pronQuizItems[pronQuizIdx];
    els.pronQuizStep.textContent = `Kata ${pronQuizIdx + 1} / ${pronQuizItems.length}`;
    els.pronQuizHits.textContent = `Skor: ${pronQuizScore}`;
    els.pronQuizWord.textContent = item.en;
    if (els.pronQuizIpa) els.pronQuizIpa.textContent = item.ipa || '';
    els.pronQuizMeaning.textContent = item.id;
    els.pronQuizFeedback.textContent = '';
    els.pronQuizFeedback.style.color = '#334155';
    els.btnPqSkip.textContent =
      pronQuizIdx === pronQuizItems.length - 1 ? 'Selesai / Acak Baru 🔄' : 'Kata Berikutnya ➡️';
  }

  function setPronMode(mode) {
    const isQuiz = mode === 'quiz';
    els.pronListView.hidden = isQuiz;
    els.pronQuizView.hidden = !isQuiz;
    els.btnPronModeList.setAttribute('aria-pressed', String(!isQuiz));
    els.btnPronModeQuiz.setAttribute('aria-pressed', String(isQuiz));
    els.btnPronModeList.className = isQuiz ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
    els.btnPronModeQuiz.className = isQuiz ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
    if (isQuiz && pronQuizItems.length === 0) {
      startPronQuiz();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // EVENT LISTENERS & DIALOG FALLBACKS
  // =========================================================================
  function setupDialogFallbacks() {
    const dialogs = document.querySelectorAll('dialog[closedby="any"]');

    // Reset returnValue on close per Modern Web Guidance
    dialogs.forEach((dialog) => {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });
    });

    // Fallback light-dismiss for browsers without closedBy support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialogs.forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = outside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && outside(e, dialog)) dialog.close();
        });
      });
    }
  }

  function initEvents() {
    setupDialogFallbacks();

    // Sound toggle
    els.btnSound.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      els.btnSound.setAttribute('aria-pressed', String(soundEnabled));
      els.btnSound.setAttribute('aria-label', soundEnabled ? 'Suara aktif' : 'Suara dimatikan');
      els.soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
      if (!soundEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    });

    // Mandatory Name Gate modal submission & Esc guard
    if (els.nameGateDialog) {
      els.nameGateDialog.addEventListener('cancel', (e) => {
        if (!hasValidPlayerName(getActiveProfile())) {
          e.preventDefault();
          els.gateNameError.textContent = 'Nama wajib diisi dulu ya sebelum menutup kotak ini!';
          els.gateNameInput.classList.add('is-invalid');
          els.gateNameInput.setAttribute('aria-invalid', 'true');
          els.gateNameInput.focus();
        }
      });

      els.nameGateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = els.gateNameInput.value.trim();
        if (val.length < 2 || val.toLowerCase() === 'penjelajah') {
          els.gateNameError.textContent = 'Tulis nama panggilan atau nama lengkapmu (minimal 2 huruf).';
          els.gateNameInput.classList.add('is-invalid');
          els.gateNameInput.setAttribute('aria-invalid', 'true');
          els.gateNameInput.focus();
          return;
        }
        const activeAvatar = getActiveProfile().avatar;
        activateOrCreateProfileByName(val, activeAvatar);
        els.gateNameError.textContent = '';
        els.gateNameInput.classList.remove('is-invalid');
        els.gateNameInput.removeAttribute('aria-invalid');
        els.nameGateDialog.close();
        renderMap();
      });
    }

    // Save player name
    const saveNameAction = () => {
      const val = els.nameInput.value.trim();
      if (val.length < 2 || val.toLowerCase() === 'penjelajah') {
        els.nameInput.classList.add('is-invalid');
        els.nameInput.setAttribute('aria-invalid', 'true');
        if (els.profileNameError) {
          els.profileNameError.hidden = false;
          els.profileNameError.textContent = 'Nama wajib diisi (minimal 2 huruf).';
        }
        els.nameInput.focus();
        return;
      }
      const activeAvatar = getActiveProfile().avatar;
      activateOrCreateProfileByName(val, activeAvatar);
      els.nameInput.classList.remove('is-invalid');
      els.nameInput.removeAttribute('aria-invalid');
      if (els.profileNameError) {
        els.profileNameError.hidden = true;
        els.profileNameError.textContent = '';
      }
      renderMap();
      els.btnSaveName.textContent = 'Tersimpan ✓';
      setTimeout(() => (els.btnSaveName.textContent = 'Simpan'), 1200);
    };
    els.btnSaveName.addEventListener('click', saveNameAction);
    els.nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveNameAction();
    });

    // Switch student profile
    els.profileSelect.addEventListener('change', (e) => {
      store.activeProfileId = e.target.value;
      saveStore();
      renderMap();
    });

    // Difficulty selector (Easy / Normal / Hard)
    if (els.difficultyPicker) {
      els.difficultyPicker.querySelectorAll('.diff-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          difficulty = btn.dataset.diff || 'normal';
          renderActiveIsland();
        });
      });
    }

    // Game navigation
    els.btnExitGame.addEventListener('click', () => {
      stopTimer();
      session = null;
      renderMap();
    });

    els.btnNextQuestion.addEventListener('click', () => {
      if (!session) return;
      if (session.index < session.questions.length - 1) {
        session.index += 1;
        renderQuestion();
      } else {
        finishStage(false);
      }
    });

    // Result dialog actions
    if (els.btnDownloadEvalPdf) {
      els.btnDownloadEvalPdf.addEventListener('click', downloadSessionEvaluationPdf);
    }

    els.btnReplayStage.addEventListener('click', () => {
      const { island, post } = session;
      els.resultDialog.close();
      startStage(island, post);
    });

    els.resultDialog.addEventListener('close', () => {
      if (session && !els.gameView.hidden) {
        // Only return to map if replay wasn't clicked immediately
        const stillInSameFinishedStage =
          session.index === session.questions.length - 1 && session.answered;
        if (stillInSameFinishedStage) {
          session = null;
          renderMap();
        }
      }
    });

    // Pronunciation Lab inline controls (Pulau Ucapan)
    let pronSearchTimer = null;
    if (els.pronSearchInput) {
      els.pronSearchInput.addEventListener('input', () => {
        clearTimeout(pronSearchTimer);
        pronSearchTimer = setTimeout(() => {
          pronLimit = 40;
          renderPronList();
        }, 120);
      });
    }
    if (els.btnPronLoadMore) {
      els.btnPronLoadMore.addEventListener('click', () => {
        pronLimit += 40;
        renderPronList();
      });
    }
    if (els.btnAccentGb) {
      els.btnAccentGb.addEventListener('click', () => {
        preferredAccent = 'en-GB';
        updateAccentButtons();
      });
    }
    if (els.btnAccentUs) {
      els.btnAccentUs.addEventListener('click', () => {
        preferredAccent = 'en-US';
        updateAccentButtons();
      });
    }
    if (els.btnPronModeList) {
      els.btnPronModeList.addEventListener('click', () => setPronMode('list'));
    }
    if (els.btnPronModeQuiz) {
      els.btnPronModeQuiz.addEventListener('click', () => setPronMode('quiz'));
    }
    if (els.btnPqNormal) {
      els.btnPqNormal.addEventListener('click', () => {
        if (pronQuizItems[pronQuizIdx]) speakEnglish(pronQuizItems[pronQuizIdx].en, 0.9, preferredAccent);
      });
    }
    if (els.btnPqSlow) {
      els.btnPqSlow.addEventListener('click', () => {
        if (pronQuizItems[pronQuizIdx]) speakEnglish(pronQuizItems[pronQuizIdx].en, 0.56, preferredAccent);
      });
    }
    if (els.btnPqSpeak) {
      els.btnPqSpeak.addEventListener('click', () => {
        const item = pronQuizItems[pronQuizIdx];
        if (!item) return;
        startSpeechCheck(
          item.en,
          () => {
            els.btnPqSpeak.textContent = '🔴 Mendengarkan...';
            els.pronQuizFeedback.textContent = `🎙️ Ucapkan "${item.en}" sekarang...`;
            els.pronQuizFeedback.style.color = '#0369a1';
          },
          (res) => {
            els.btnPqSpeak.textContent = '🎙️ Ucapkan Sekarang';
            if (!res.supported) {
              els.pronMicNotice.hidden = false;
              els.pronQuizFeedback.textContent = 'Browser belum mendukung tes mikrofon otomatis.';
              els.pronQuizFeedback.style.color = '#92400e';
              return;
            }
            if (res.ok) {
              pronQuizScore += 1;
              pronMastered.add(item.en.toLowerCase());
              updatePronScorePill();
              playTone('correct');
              els.pronQuizHits.textContent = `Skor: ${pronQuizScore}`;
              els.pronQuizFeedback.textContent = `✅ Hebat! Pengucapan "${item.en}" sangat tepat!`;
              els.pronQuizFeedback.style.color = '#16a34a';
              if (pronQuizIdx === pronQuizItems.length - 1) launchConfetti();
            } else if (res.error === 'not-allowed') {
              els.pronQuizFeedback.textContent = '⚠️ Izinkan akses mikrofon pada browser lalu coba lagi.';
              els.pronQuizFeedback.style.color = '#b91c1c';
            } else {
              playTone('wrong');
              const heardMsg = res.heard ? ` Terdengar: "${res.heard}".` : '';
              els.pronQuizFeedback.textContent = `💡 Hampir tepat!${heardMsg} Coba dengarkan 🐢 Pelan lalu ulangi.`;
              els.pronQuizFeedback.style.color = '#b45309';
            }
          }
        );
      });
    }
    if (els.btnPqSkip) {
      els.btnPqSkip.addEventListener('click', () => {
        if (pronQuizIdx < pronQuizItems.length - 1) {
          pronQuizIdx += 1;
          renderPronQuizCard();
        } else {
          startPronQuiz();
        }
      });
    }
    if (els.btnPqRestart) {
      els.btnPqRestart.addEventListener('click', startPronQuiz);
    }

    // Kamus Modal controls (10k British Dictionary + Island Vocab)
    els.btnDictionary.addEventListener('click', openDictionary);
    if (els.btnDictTabUk) {
      els.btnDictTabUk.addEventListener('click', () => setDictTab('uk'));
    }
    if (els.btnDictTabIsland) {
      els.btnDictTabIsland.addEventListener('click', () => setDictTab('island'));
    }
    if (els.btnDictAccentGb) {
      els.btnDictAccentGb.addEventListener('click', () => {
        preferredAccent = 'en-GB';
        updateAccentButtons();
      });
    }
    if (els.btnDictAccentUs) {
      els.btnDictAccentUs.addEventListener('click', () => {
        preferredAccent = 'en-US';
        updateAccentButtons();
      });
    }
    let dictUkSearchTimer = null;
    if (els.dictUkSearch) {
      els.dictUkSearch.addEventListener('input', () => {
        clearTimeout(dictUkSearchTimer);
        dictUkSearchTimer = setTimeout(() => {
          dictUkLimit = 40;
          renderDictUkList();
        }, 120);
      });
    }
    if (els.btnDictUkMore) {
      els.btnDictUkMore.addEventListener('click', () => {
        dictUkLimit += 40;
        renderDictUkList();
      });
    }
    els.dictFilter.addEventListener('change', () => {
      renderDictionaryCards(getActiveProfile(), els.dictFilter.value);
    });

    els.btnPassport.addEventListener('click', openPassport);
    els.btnReport.addEventListener('click', openReport);
    if (els.btnDownloadReportPdf) {
      els.btnDownloadReportPdf.addEventListener('click', downloadFullReportPdf);
    }
    els.btnQr.addEventListener('click', openQrDialog);

    // Mobile compact profile & bottom navigation bar
    if (els.btnMobileEditProfile) {
      els.btnMobileEditProfile.addEventListener('click', () => {
        openNameGate('');
        if (sessionNameConfirmed) {
          els.gateNameInput.value = getActiveProfile().name;
        }
      });
    }
    if (els.mobBtnMap) {
      els.mobBtnMap.addEventListener('click', () => {
        stopTimer();
        session = null;
        renderMap();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    if (els.mobBtnDict) els.mobBtnDict.addEventListener('click', openDictionary);
    if (els.mobBtnPassport) els.mobBtnPassport.addEventListener('click', openPassport);
    if (els.mobBtnReport) els.mobBtnReport.addEventListener('click', openReport);
    if (els.mobBtnQr) els.mobBtnQr.addEventListener('click', openQrDialog);

    els.qrGradeSelect.addEventListener('change', () => {
      els.qrUrlInput.value = buildTargetUrl(els.qrUrlInput.value || getBaseGameUrl(), els.qrGradeSelect.value);
      updateQrPreview();
    });

    els.qrUrlInput.addEventListener('input', updateQrPreview);

    els.btnCopyUrl.addEventListener('click', async () => {
      const val = els.qrUrlInput.value.trim();
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        els.btnCopyUrl.textContent = '✓ Tersalin';
        setTimeout(() => (els.btnCopyUrl.textContent = '📋 Salin'), 1400);
      } catch (_) {
        els.qrUrlInput.select();
        document.execCommand('copy');
      }
    });

    els.btnDownloadQr.addEventListener('click', downloadQrPoster);
    els.btnPrintQr.addEventListener('click', () => window.print());

    // Add new student profile
    els.btnNewStudent.addEventListener('click', () => {
      const name = window.prompt('Masukkan nama siswa baru:', '');
      if (!name || !name.trim()) return;
      const randomAvatar = window.AVATARS[store.profiles.length % window.AVATARS.length].emoji;
      const newProfile = createProfile(name.trim(), randomAvatar);
      store.profiles.push(newProfile);
      store.activeProfileId = newProfile.id;
      saveStore();
      els.reportDialog.close();
      renderMap();
    });

    // Reset current student progress
    els.btnResetProgress.addEventListener('click', () => {
      const profile = getActiveProfile();
      const ok = window.confirm(`Yakin ingin mereset semua bintang dan progres untuk ${profile.name}?`);
      if (!ok) return;
      profile.stars = {};
      profile.playedPosts = {};
      profile.mistakes = [];
      profile.history = [];
      profile.sessionsCount = 0;
      saveStore();
      els.reportDialog.close();
      renderMap();
    });
  }

  // ---- BOOT ----
  (function applyGradeFromUrl() {
    try {
      const kelas = new URLSearchParams(window.location.search).get('kelas');
      if (kelas) {
        if (kelas === 'ucapan') {
          activeIslandId = 'ucapan';
        } else {
          const match = window.ISLANDS.find((i) => String(i.grade) === kelas);
          if (match) activeIslandId = match.id;
        }
      }
    } catch (_) {
      // ignore URL errors
    }
  })();

  initEvents();
  renderMap();

  // Wajib isi nama saat pertama kali masuk jika belum ada nama valid
  if (!hasValidPlayerName(getActiveProfile())) {
    openNameGate('');
  }
})();
