/* ==========================================================================
   Interwoven — Minimalist Indie Title Screen & Visual-Novel Engine
   ========================================================================== */

(function () {
  const IW = window.Interwoven;
  const ico = (name, size = 15) => `<span class="icon">${IW.Icons.svg(name, size)}</span>`;
  const STATE_KEY = "interwoven_progress_v3";
  const STANDALONE_GAME_ID = document.body.dataset.game || null;

  const defaultState = {
    lang: "en",
    theme: "light",
    showPinyin: true,
    showTranslation: true,
    autoPlay: true,
    challengeMode: false,
    showHotspots: true,
    points: 0,
    completedEpisodes: {},
    discoveredHotspots: [],
    savedVocab: [],
    unlockedVocab: []
  };

  let state = loadState();
  let hubView = "games"; // "games" | "vocab" | "studio"
  const FORCE_STUDIO = new URLSearchParams(window.location.search).get("studio") === "1";

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
    rerenderCurrent(false);
  }

  applyTheme();

  let playSession = null;
  let activeModal = null; // null | "vocab" | "log"
  let menuOpen = false;
  let pocketOpen = false;
  let scenePhase = "intro"; // "intro" | "interlude" | "playing"
  let sceneEntering = false;
  let turnAnimating = false;
  let introTimer = null;
  let introTypingDone = false;
  let interludeTimer = null;
  let interludeAutoTimer = null;

  let selectedDeckId = STANDALONE_GAME_ID || (IW.LOCATIONS[0] && IW.LOCATIONS[0].id) || "police_station";
  let deckMode = "flashcards";
  let deckSavedOnly = false;
  let flashcardIdx = 0;
  let flashcardFlipped = false;
  let quizState = null;

  let typeTimer = null;
  let typingFullText = "";
  let typingProgress = 0;
  let isTyping = false;

  const popoverEl = document.getElementById("word-popover");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  let activePopover = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch (e) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function t(key) {
    const dict = IW.I18N[state.lang] || IW.I18N.en;
    return dict[key] || IW.I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2300);
  }

  function getVocabById(id) {
    return IW.VOCAB.find((v) => v.id === id);
  }

  function getVocabForGame(locationId) {
    const list = IW.VOCAB.filter((v) => v.location === locationId);
    return deckSavedOnly ? list.filter((v) => state.savedVocab.includes(v.id)) : list;
  }

  function getLocationById(id) {
    return IW.LOCATIONS.find((l) => l.id === id);
  }

  function annotateChineseWithVocab(text) {
    const sorted = [...IW.VOCAB].sort((a, b) => b.zh.length - a.zh.length);
    let tokens = [{ text, vocabId: null }];

    sorted.forEach((v) => {
      const nextTokens = [];
      tokens.forEach((tok) => {
        if (tok.vocabId || !tok.text.includes(v.zh)) {
          nextTokens.push(tok);
          return;
        }
        const parts = tok.text.split(v.zh);
        parts.forEach((part, idx) => {
          if (part) nextTokens.push({ text: part, vocabId: null });
          if (idx < parts.length - 1) nextTokens.push({ text: v.zh, vocabId: v.id });
        });
      });
      tokens = nextTokens;
    });

    return tokens
      .map((tok) =>
        tok.vocabId
          ? `<span class="vocab-token" data-vocab-id="${tok.vocabId}" role="button" tabindex="0">${escapeHtml(tok.text)}</span>`
          : escapeHtml(tok.text)
      )
      .join("");
  }

  // =========================================================================
  // Typewriter Effect
  // =========================================================================
  function stopTypewriter() {
    clearInterval(typeTimer);
    typeTimer = null;
    isTyping = false;
  }

  function startTypewriter(fullText, targetEl) {
    stopTypewriter();
    typingFullText = fullText;
    typingProgress = 0;
    isTyping = true;
    if (!targetEl) {
      isTyping = false;
      return;
    }
    targetEl.innerHTML = `<span class="vn-cursor"></span>`;
    typeTimer = setInterval(() => {
      typingProgress += 1;
      if (typingProgress >= typingFullText.length) {
        finishTypewriter(targetEl);
      } else {
        targetEl.innerHTML = `${escapeHtml(typingFullText.slice(0, typingProgress))}<span class="vn-cursor"></span>`;
      }
    }, 24);
  }

  function finishTypewriter(targetEl) {
    stopTypewriter();
    if (!targetEl) return;
    targetEl.innerHTML = annotateChineseWithVocab(typingFullText);
    bindVocabTokens(targetEl);
  }

  function bindVocabTokens(container) {
    if (!container) return;
    container.querySelectorAll(".vocab-token").forEach((tok) => {
      tok.addEventListener("click", (e) => {
        e.stopPropagation();
        openInspector(tok.dataset.vocabId, null);
      });
    });
  }

  // =========================================================================
  // Word / Hotspot / Pocket Item Inspector
  // =========================================================================
  function openInspector(vocabId, customObj = null) {
    const v = vocabId ? getVocabById(vocabId) : null;
    if (!v && !customObj) return;

    const zh = customObj ? customObj.zh : v.zh;
    const pinyin = customObj ? customObj.pinyin : v.pinyin;
    const meaning = customObj ? customObj.description : v.meaning[state.lang] || v.meaning.en;

    activePopover = {
      vocabId: v ? v.id : null,
      zh,
      clipId: customObj ? customObj.id : v.id
    };

    document.getElementById("wp-zh").textContent = zh;
    document.getElementById("wp-pinyin").textContent = pinyin;
    document.getElementById("wp-meaning").textContent = meaning;

    const exEl = document.getElementById("wp-example");
    if (v && v.example) {
      exEl.classList.remove("hidden");
      exEl.innerHTML = `
        <span class="vocab-example-zh">${escapeHtml(v.example.zh)}</span>
        <div>${escapeHtml(v.example[state.lang] || v.example.en)}</div>
      `;
    } else {
      exEl.classList.add("hidden");
    }

    const saveBtn = document.getElementById("wp-save-btn");
    if (v) {
      saveBtn.classList.remove("hidden");
      updatePopoverSaveBtn();
    } else {
      saveBtn.classList.add("hidden");
    }

    popoverEl.classList.remove("hidden");
    IW.Audio.speak(zh, { clipId: activePopover.clipId, slow: false });
  }

  function updatePopoverSaveBtn() {
    if (!activePopover || !activePopover.vocabId) return;
    const isSaved = state.savedVocab.includes(activePopover.vocabId);
    const btn = document.getElementById("wp-save-btn");
    btn.innerHTML = `${ico(isSaved ? "bookmarkFilled" : "bookmark", 14)}<span>${escapeHtml(isSaved ? t("btn_saved") : t("btn_save_word"))}</span>`;
  }

  function closeInspector() {
    if (popoverEl) popoverEl.classList.add("hidden");
    activePopover = null;
  }

  function toggleSavedVocab(vocabId) {
    const idx = state.savedVocab.indexOf(vocabId);
    if (idx >= 0) {
      state.savedVocab.splice(idx, 1);
      showToast(t("toast_word_removed"));
    } else {
      state.savedVocab.push(vocabId);
      showToast(t("toast_word_saved"));
    }
    saveState();
    updatePopoverSaveBtn();
    rerenderCurrent(false);
  }

  // =========================================================================
  // Separate Per-Game Vocabulary Deck Renderer
  // =========================================================================
  function startDeckQuiz(locationId) {
    const pool = IW.VOCAB.filter((v) => v.location === locationId);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(6, pool.length));
    const questions = shuffled.map((target) => {
      const distractors = pool
        .filter((v) => v.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [target, ...distractors].sort(() => Math.random() - 0.5);
      return { target, options };
    });
    quizState = { locationId, questions, index: 0, score: 0, answered: null };
  }

  function buildDeckMarkup(locationId, showDeckSwitcher = false, isModal = false) {
    const loc = getLocationById(locationId) || IW.LOCATIONS[0];
    const allInDeck = IW.VOCAB.filter((v) => v.location === loc.id);
    const items = getVocabForGame(loc.id);
    const curGender = IW.Audio.getVoiceGender();

    const deckTabsHtml = showDeckSwitcher
      ? `<div class="deck-tabs-row">
          ${IW.LOCATIONS.map((item) => {
            const count = IW.VOCAB.filter((v) => v.location === item.id).length;
            return `
              <button type="button" class="deck-tab-btn ${item.id === loc.id ? "active" : ""}" data-select-deck="${item.id}">
                <div class="deck-tab-top">
                  <span class="deck-tab-zh">${escapeHtml(item.zh)}</span>
                  <span class="deck-tab-count">${count}</span>
                </div>
                <span class="deck-tab-name">${escapeHtml(item.name[state.lang] || item.name.en)}</span>
              </button>`;
          }).join("")}
        </div>`
      : "";

    let bodyHtml = "";

    if (deckMode === "quiz") {
      if (!quizState || quizState.locationId !== loc.id) startDeckQuiz(loc.id);
      if (quizState.finished) {
        bodyHtml = `
          <div class="quiz-card" style="text-align:center;">
            <div class="summary-kicker">${escapeHtml(loc.zh)} · ${escapeHtml(loc.name[state.lang] || loc.name.en)}</div>
            <h3 class="summary-title" style="font-size:26px;">${escapeHtml(t("quiz_complete_title"))}</h3>
            <div style="font-family:var(--font-serif); font-size:44px; font-weight:500; color:var(--jade); margin:12px 0;">
              ${quizState.score} / ${quizState.questions.length}
            </div>
            <div style="display:flex; justify-content:center; gap:12px; margin-top:20px;">
              <button type="button" class="soft-btn" id="quiz-back-deck">${escapeHtml(t("quiz_finish"))}</button>
              <button type="button" class="solid-btn" id="quiz-retry-btn">${ico("refresh", 14)} ${escapeHtml(t("quiz_retry"))}</button>
            </div>
          </div>`;
      } else {
        const q = quizState.questions[quizState.index];
        const isLast = quizState.index + 1 >= quizState.questions.length;
        const letters = ["A", "B", "C", "D"];
        const pipsHtml = quizState.questions
          .map((_, i) => `<span class="quiz-pip ${i < quizState.index ? "done" : i === quizState.index ? "current" : ""}"></span>`)
          .join("");

        bodyHtml = `
          <div class="quiz-card">
            <div class="quiz-header-row">
              <span>${escapeHtml(loc.zh)} · ${quizState.index + 1} / ${quizState.questions.length}</span>
              <span>${escapeHtml(t("quiz_score"))}: ${quizState.score}</span>
            </div>
            <div class="quiz-pips">${pipsHtml}</div>
            <div class="quiz-prompt-block">
              <div class="quiz-prompt-zh">${escapeHtml(q.target.zh)}</div>
              <div class="vocab-pinyin" style="margin-bottom:14px;">${escapeHtml(q.target.pinyin)}</div>
              <div style="display:flex; justify-content:center; gap:18px;">
                <button type="button" class="text-action-btn primary" id="quiz-play-normal">${ico("volume", 14)} ${escapeHtml(t("btn_listen"))}</button>
                <button type="button" class="text-action-btn" id="quiz-play-slow">${ico("slow", 14)} ${escapeHtml(t("btn_slow"))}</button>
              </div>
            </div>
            <div class="quiz-options">
              ${q.options
                .map((opt, idx) => {
                  let cls = "";
                  if (quizState.answered) {
                    if (opt.id === q.target.id) cls = "correct";
                    else if (opt.id === quizState.answered) cls = "wrong";
                  }
                  return `
                    <button type="button" class="quiz-opt-btn ${cls}" data-quiz-opt="${opt.id}" ${quizState.answered ? "disabled" : ""}>
                      <span class="quiz-opt-letter">${letters[idx] || idx + 1}</span>
                      <span>${escapeHtml(opt.meaning[state.lang] || opt.meaning.en)}</span>
                    </button>`;
                })
                .join("")}
            </div>
            ${
              quizState.answered
                ? `<div class="quiz-footer-bar">
                    <div style="font-size:13.5px; font-weight:500; color:${quizState.answered === q.target.id ? "var(--jade)" : "var(--accent)"};">
                      ${
                        quizState.answered === q.target.id
                          ? escapeHtml(t("quiz_correct"))
                          : `${escapeHtml(t("quiz_wrong"))} ${escapeHtml(q.target.meaning[state.lang] || q.target.meaning.en)}`
                      }
                    </div>
                    <button type="button" class="solid-btn" id="quiz-next-btn">
                      ${escapeHtml(isLast ? t("quiz_finish") : t("quiz_next"))} ${ico("arrowRight", 14)}
                    </button>
                   </div>`
                : ""
            }
          </div>`;
      }
    } else if (deckMode === "flashcards") {
      const list = items.length ? items : allInDeck;
      if (flashcardIdx >= list.length) flashcardIdx = 0;
      const card = list[flashcardIdx];
      const isSaved = state.savedVocab.includes(card.id);
      const pct = Math.round(((flashcardIdx + 1) / list.length) * 100);

      bodyHtml = `
        <div class="flashcard-stage">
          <div class="flashcard-surface ${flashcardFlipped ? "flipped" : ""}" id="flashcard-surface" role="button" tabindex="0">
            <div class="flashcard-top">
              <span>${escapeHtml(loc.zh)} · ${escapeHtml(loc.name[state.lang] || loc.name.en)}</span>
              <span>${String(flashcardIdx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}</span>
            </div>

            <div class="flashcard-center">
              <div class="flashcard-zh">${escapeHtml(card.zh)}</div>
              ${
                flashcardFlipped
                  ? `<div class="flashcard-reveal">
                       <div class="flashcard-pinyin">${escapeHtml(card.pinyin)}</div>
                       <div class="flashcard-meaning">${escapeHtml(card.meaning[state.lang] || card.meaning.en)}</div>
                       <div class="flashcard-example">
                         <span class="vocab-example-zh">${escapeHtml(card.example.zh)}</span>
                         <div>${escapeHtml(card.example[state.lang] || card.example.en)}</div>
                       </div>
                     </div>`
                  : `<div style="margin-top:14px; font-size:13px; color:var(--ink-3);">${escapeHtml(t("flashcard_flip_hint"))}</div>`
              }
            </div>

            <div class="flashcard-bottom">
              <div style="display:flex; gap:16px;">
                <button type="button" class="text-action-btn primary" data-fc-play="0">${ico("volume", 14)} ${escapeHtml(t("btn_listen"))}</button>
                <button type="button" class="text-action-btn" data-fc-play="1">${ico("slow", 14)} ${escapeHtml(t("btn_slow"))}</button>
              </div>
              <button type="button" class="text-action-btn" data-toggle-save="${card.id}">
                ${ico(isSaved ? "bookmarkFilled" : "bookmark", 14)}
                <span>${escapeHtml(isSaved ? t("btn_saved") : t("btn_save_word"))}</span>
              </button>
            </div>
          </div>

          <div class="flashcard-progress-track"><div class="flashcard-progress-fill" style="width:${pct}%;"></div></div>

          <div class="flashcard-nav">
            <button type="button" class="text-action-btn" id="fc-prev">${ico("arrowLeft", 14)} ${escapeHtml(t("flashcard_prev"))}</button>
            <button type="button" class="text-action-btn" id="fc-next">${escapeHtml(t("flashcard_next"))} ${ico("arrowRight", 14)}</button>
          </div>
        </div>`;
    } else {
      const list = items.length ? items : allInDeck;
      bodyHtml = `
        <div class="vocab-ledger">
          ${list
            .map((v) => {
              const isSaved = state.savedVocab.includes(v.id);
              return `
                <article class="vocab-ledger-row">
                  <div class="vocab-term-col">
                    <div class="vocab-zh">${escapeHtml(v.zh)}</div>
                    <div class="vocab-pinyin">${escapeHtml(v.pinyin)}</div>
                  </div>
                  <div class="vocab-def-col">
                    <div class="vocab-meaning">${escapeHtml(v.meaning[state.lang] || v.meaning.en)}</div>
                    <div class="vocab-example">
                      <span class="vocab-example-zh">${escapeHtml(v.example.zh)}</span>
                      <span>${escapeHtml(v.example[state.lang] || v.example.en)}</span>
                    </div>
                  </div>
                  <div class="vocab-actions-col">
                    <button type="button" class="ghost-icon-btn" data-vplay="${v.id}" data-slow="0" title="${escapeHtml(t("btn_listen"))}">${ico("volume", 14)}</button>
                    <button type="button" class="ghost-icon-btn" data-vplay="${v.id}" data-slow="1" title="${escapeHtml(t("btn_slow"))}">${ico("slow", 14)}</button>
                    <button type="button" class="ghost-icon-btn" data-toggle-save="${v.id}" title="${escapeHtml(isSaved ? t("btn_saved") : t("btn_save_word"))}">${ico(isSaved ? "bookmarkFilled" : "bookmark", 14)}</button>
                  </div>
                </article>`;
            })
            .join("")}
        </div>`;
    }

    const savedCountInDeck = allInDeck.filter((v) => state.savedVocab.includes(v.id)).length;

    return `
      <div class="${isModal ? "" : "subview-wrap"}">
        <div class="subview-head">
          <div>
            <h2 class="subview-title">${escapeHtml(isModal ? `${loc.name[state.lang] || loc.name.en}` : t("vocab_title"))}</h2>
            <p class="subview-sub">${escapeHtml(isModal ? `${loc.zh} · ${allInDeck.length} ${t("words_label")}` : t("vocab_sub"))}</p>
          </div>
          ${isModal ? `<button type="button" class="text-action-btn" id="btn-close-modal">${ico("close", 15)} ${escapeHtml(t("close_label"))}</button>` : ""}
        </div>

        ${deckTabsHtml}

        <div class="deck-controls-row">
          <div class="inline-toggle-group">
            <button type="button" class="inline-toggle ${deckMode === "flashcards" ? "active" : ""}" data-deck-mode="flashcards">${escapeHtml(t("deck_flashcards"))}</button>
            <button type="button" class="inline-toggle ${deckMode === "list" ? "active" : ""}" data-deck-mode="list">${escapeHtml(t("deck_list"))}</button>
            <button type="button" class="inline-toggle ${deckMode === "quiz" ? "active" : ""}" data-deck-mode="quiz">${escapeHtml(t("deck_quiz"))}</button>
          </div>

          <div style="display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
            <div class="inline-toggle-group">
              <button type="button" class="inline-toggle ${curGender === "female" ? "active" : ""}" data-set-gender="female">${escapeHtml(t("voice_female"))}</button>
              <button type="button" class="inline-toggle ${curGender === "male" ? "active" : ""}" data-set-gender="male">${escapeHtml(t("voice_male"))}</button>
            </div>
            ${
              deckMode !== "quiz"
                ? `<button type="button" class="text-action-btn" id="btn-toggle-saved-only">
                    ${ico(deckSavedOnly ? "bookmarkFilled" : "bookmark", 13)}
                    <span>${escapeHtml(deckSavedOnly ? `${t("vocab_saved_only")} (${savedCountInDeck})` : `${t("vocab_all_in_deck")} (${allInDeck.length})`)}</span>
                   </button>`
                : ""
            }
          </div>
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  function wireDeckEvents(container, locationId) {
    const closeBtn = container.querySelector("#btn-close-modal");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        activeModal = null;
        rerenderCurrent(false);
      });
    }

    container.querySelectorAll("[data-select-deck]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDeckId = btn.dataset.selectDeck;
        flashcardIdx = 0;
        flashcardFlipped = false;
        quizState = null;
        rerenderCurrent(false);
      });
    });

    container.querySelectorAll("[data-deck-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        deckMode = btn.dataset.deckMode;
        flashcardFlipped = false;
        if (deckMode === "quiz") {
          startDeckQuiz(locationId);
          const first = quizState.questions[0].target;
          IW.Audio.speak(first.zh, { clipId: first.id, slow: false });
        }
        rerenderCurrent(false);
      });
    });

    container.querySelectorAll("[data-set-gender]").forEach((btn) => {
      btn.addEventListener("click", () => {
        IW.Audio.setVoiceGender(btn.dataset.setGender);
        rerenderCurrent(false);
      });
    });

    const savedToggle = container.querySelector("#btn-toggle-saved-only");
    if (savedToggle) {
      savedToggle.addEventListener("click", () => {
        deckSavedOnly = !deckSavedOnly;
        flashcardIdx = 0;
        flashcardFlipped = false;
        rerenderCurrent(false);
      });
    }

    if (deckMode === "flashcards") {
      const list = getVocabForGame(locationId).length
        ? getVocabForGame(locationId)
        : IW.VOCAB.filter((v) => v.location === locationId);
      const card = list[flashcardIdx] || list[0];

      const surface = container.querySelector("#flashcard-surface");
      if (surface) {
        surface.addEventListener("click", (e) => {
          if (e.target.closest("button")) return;
          flashcardFlipped = !flashcardFlipped;
          rerenderCurrent(false);
        });
      }

      container.querySelectorAll("[data-fc-play]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (card) IW.Audio.speak(card.zh, { clipId: card.id, slow: btn.dataset.fcPlay === "1" });
        });
      });

      const prevBtn = container.querySelector("#fc-prev");
      const nextBtn = container.querySelector("#fc-next");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          flashcardIdx = (flashcardIdx - 1 + list.length) % list.length;
          flashcardFlipped = false;
          rerenderCurrent(false);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          flashcardIdx = (flashcardIdx + 1) % list.length;
          flashcardFlipped = false;
          rerenderCurrent(false);
        });
      }
    }

    if (deckMode === "quiz" && quizState) {
      if (quizState.finished) {
        const backBtn = container.querySelector("#quiz-back-deck");
        const retryBtn = container.querySelector("#quiz-retry-btn");
        if (backBtn) {
          backBtn.addEventListener("click", () => {
            deckMode = "flashcards";
            quizState = null;
            rerenderCurrent(false);
          });
        }
        if (retryBtn) {
          retryBtn.addEventListener("click", () => {
            startDeckQuiz(locationId);
            const first = quizState.questions[0].target;
            IW.Audio.speak(first.zh, { clipId: first.id, slow: false });
            rerenderCurrent(false);
          });
        }
      } else {
        const q = quizState.questions[quizState.index];
        const nBtn = container.querySelector("#quiz-play-normal");
        const sBtn = container.querySelector("#quiz-play-slow");
        if (nBtn) nBtn.addEventListener("click", () => IW.Audio.speak(q.target.zh, { clipId: q.target.id, slow: false }));
        if (sBtn) sBtn.addEventListener("click", () => IW.Audio.speak(q.target.zh, { clipId: q.target.id, slow: true }));

        container.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (quizState.answered) return;
            quizState.answered = btn.dataset.quizOpt;
            if (quizState.answered === q.target.id) {
              quizState.score += 1;
              state.points += 10;
              saveState();
              IW.Audio.playChime("good");
            } else {
              IW.Audio.playChime("retry");
            }
            rerenderCurrent(false);
          });
        });

        const nextBtn = container.querySelector("#quiz-next-btn");
        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            if (quizState.index + 1 < quizState.questions.length) {
              quizState.index += 1;
              quizState.answered = null;
              const cur = quizState.questions[quizState.index].target;
              IW.Audio.speak(cur.zh, { clipId: cur.id, slow: false });
              rerenderCurrent(false);
            } else {
              quizState.finished = true;
              IW.Audio.playChime("complete");
              rerenderCurrent(false);
            }
          });
        }
      }
    }

    container.querySelectorAll("[data-vplay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = getVocabById(btn.dataset.vplay);
        if (v) IW.Audio.speak(v.zh, { clipId: v.id, slow: btn.dataset.slow === "1" });
      });
    });

    container.querySelectorAll("[data-toggle-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSavedVocab(btn.dataset.toggleSave);
      });
    });
  }

  // =========================================================================
  // MODE A: INTERWOVEN TITLE SCREEN (4 Full-Height Illustrated Doorways)
  // =========================================================================
  function updateHubHeader() {
    applyTheme();
    const brandSlot = document.getElementById("brand-logo-slot");
    if (brandSlot) brandSlot.innerHTML = IW.Artwork.getLogoMarkup();

    // Auto-remove Logo & Art tab from the final design once logo + all 5 characters are added
    const hideStudio = IW.Artwork.isAllArtReady() && !FORCE_STUDIO;
    const navStudio = document.getElementById("nav-studio");
    if (navStudio) navStudio.classList.toggle("hidden", hideStudio);
    if (hideStudio && hubView === "studio") hubView = "games";

    const themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) {
      const isDark = state.theme === "dark";
      themeBtn.innerHTML = ico(isDark ? "sun" : "moon", 15);
      themeBtn.title = isDark ? t("theme_light") : t("theme_dark");
      themeBtn.setAttribute("aria-label", isDark ? t("theme_light") : t("theme_dark"));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    document.querySelectorAll(".quiet-link").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === hubView);
    });
  }

  function renderHub() {
    closeInspector();
    updateHubHeader();
    const mainEl = document.getElementById("main-content");
    if (!mainEl) return;

    if (hubView === "vocab") {
      mainEl.innerHTML = buildDeckMarkup(selectedDeckId, true, false);
      wireDeckEvents(mainEl, selectedDeckId);
      return;
    }

    if (hubView === "studio") {
      renderHubStudio(mainEl);
      return;
    }

    const platesHtml = IW.LOCATIONS.map((loc, idx) => {
      const deckCount = IW.VOCAB.filter((v) => v.location === loc.id).length;
      const doneCount = loc.episodes.filter((ep) => Boolean(state.completedEpisodes[ep.id])).length;
      const totalChapters = loc.episodes.length;

      return `
        <article class="scene-plate" data-loc="${loc.id}" data-enter-url="${loc.gamePage}" role="link" tabindex="0">
          <div class="plate-frame">
            ${IW.Artwork.getBackgroundMarkup(loc.id)}
            <div class="plate-shade" aria-hidden="true"></div>
          </div>
          <div class="plate-caption">
            <div class="plate-title-group">
              <span class="plate-num">0${idx + 1}</span>
              <div>
                <div class="plate-zh-row">
                  <span class="plate-zh">${escapeHtml(loc.zh)}</span>
                  <span class="plate-pinyin">${escapeHtml(loc.pinyin)}</span>
                </div>
                <h2 class="plate-title">${escapeHtml(loc.name[state.lang] || loc.name.en)}</h2>
              </div>
            </div>
            <div class="plate-side">
              <span class="plate-progress" title="${escapeHtml(t("chapters_label"))}">${doneCount}/${totalChapters}</span>
              <button type="button" class="plate-vocab-link" data-open-deck="${loc.id}">${escapeHtml(t("drawer_vocab"))} (${deckCount})</button>
            </div>
          </div>
        </article>`;
    }).join("");

    const curGender = IW.Audio.getVoiceGender();

    mainEl.innerHTML = `
      <section class="plates-grid">${platesHtml}</section>
      <footer class="hub-footer-strip">
        <div class="hub-place-stamp">
          <span class="place-stamp-zh">臺中・潭子</span>
          <span class="place-stamp-note">${escapeHtml(t("hub_title"))}</span>
        </div>
        <div class="hub-voice-strip">
          <div class="inline-toggle-group">
            <button type="button" class="inline-toggle ${curGender === "female" ? "active" : ""}" data-hub-gender="female">${escapeHtml(t("voice_female"))}</button>
            <button type="button" class="inline-toggle ${curGender === "male" ? "active" : ""}" data-hub-gender="male">${escapeHtml(t("voice_male"))}</button>
          </div>
          <button type="button" class="text-action-btn primary" id="btn-test-voice">${ico("volume", 14)} ${escapeHtml(t("voice_test"))}</button>
        </div>
      </footer>
    `;

    mainEl.querySelectorAll("[data-enter-url]").forEach((panel) => {
      const goWithTransition = (e) => {
        if (e.target.closest("button")) return;
        if (e.target.closest("a")) e.preventDefault();
        const url = panel.dataset.enterUrl;
        const shell = document.getElementById("app");
        panel.classList.add("entering");
        if (shell) shell.classList.add("hub-leaving");
        setTimeout(() => {
          window.location.href = url;
        }, 260);
      };
      panel.addEventListener("click", goWithTransition);
      panel.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goWithTransition(e);
        }
      });
    });

    mainEl.querySelectorAll("[data-open-deck]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        selectedDeckId = btn.dataset.openDeck;
        deckMode = "flashcards";
        flashcardIdx = 0;
        flashcardFlipped = false;
        hubView = "vocab";
        renderHub();
      });
    });

    mainEl.querySelectorAll("[data-hub-gender]").forEach((btn) => {
      btn.addEventListener("click", () => {
        IW.Audio.setVoiceGender(btn.dataset.hubGender);
        renderHub();
      });
    });

    const testBtn = document.getElementById("btn-test-voice");
    if (testBtn) {
      testBtn.addEventListener("click", () => {
        IW.Audio.speak("你好！歡迎來到台中潭子，我們一起練習中文吧。", { clipId: "hub_test_greeting", slow: false });
      });
    }
  }

  function renderHubStudio(mainEl) {
    const hasLogo = IW.Artwork.hasCustomAsset("brand:logo");
    const prog = IW.Artwork.getArtProgress();
    const cards = Object.values(IW.CHARACTERS)
      .map((ch) => {
        const isCustom = IW.Artwork.hasCustomAsset(`char:${ch.id}`);
        return `
          <article class="char-studio-card">
            <div class="char-preview-stage">
              ${IW.Artwork.getCharacterMarkup(ch.id, "happy")}
            </div>
            <div class="char-studio-body">
              <strong style="font-family:var(--font-zh); font-size:17px;">${escapeHtml(ch.nameZh)}</strong>
              <div style="font-size:12.5px; color:var(--ink-2);">${escapeHtml(ch.role[state.lang] || ch.role.en)}</div>
              <div class="char-file-code">${escapeHtml(ch.filename)}</div>
              <div style="display:flex; gap:8px; margin-top:auto; padding-top:6px;">
                <label class="upload-label-btn" style="flex:1;">
                  ${ico("upload", 12)} <span>${escapeHtml(t("studio_upload_btn"))}</span>
                  <input type="file" accept="image/png,image/webp,image/jpeg,image/svg+xml" data-upload-asset="char:${ch.id}" />
                </label>
                ${isCustom ? `<button type="button" class="text-action-btn" data-reset-asset="char:${ch.id}">${escapeHtml(t("studio_reset_btn"))}</button>` : ""}
              </div>
            </div>
          </article>`;
      })
      .join("");

    mainEl.innerHTML = `
      <div class="subview-wrap">
        <div class="subview-head">
          <div>
            <h1 class="subview-title">${escapeHtml(t("studio_title"))}</h1>
            <p class="subview-sub">${escapeHtml(t("studio_sub"))}</p>
            <p class="subview-sub" style="font-family:var(--font-mono); font-size:11.5px; color:var(--jade); margin-top:6px;">
              ${prog.ready}/${prog.total} · ${escapeHtml(t("studio_auto_hide_note"))}
            </p>
          </div>
        </div>

        <section class="studio-logo-row">
          <div style="display:flex; align-items:center; gap:14px;">
            ${IW.Artwork.getLogoMarkup()}
            <div>
              <strong style="font-family:var(--font-serif); font-size:17px; display:block;">${escapeHtml(t("studio_logo_title"))}</strong>
              <div class="char-file-code" style="margin-top:3px;">assets/logo.png</div>
            </div>
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <label class="upload-label-btn">
              ${ico("upload", 13)} <span>${escapeHtml(t("studio_upload_btn"))}</span>
              <input type="file" accept="image/png,image/webp,image/jpeg,image/svg+xml" data-upload-asset="brand:logo" />
            </label>
            ${hasLogo ? `<button type="button" class="text-action-btn" data-reset-asset="brand:logo">${escapeHtml(t("studio_reset_btn"))}</button>` : ""}
          </div>
        </section>

        <section class="studio-grid">${cards}</section>
      </div>
    `;

    mainEl.querySelectorAll("[data-upload-asset]").forEach((input) => {
      input.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const assetKey = input.dataset.uploadAsset;
        const reader = new FileReader();
        reader.onload = () => {
          IW.Artwork.setCustomAsset(assetKey, reader.result);
          showToast(t("toast_art_updated"));
          renderHub();
        };
        reader.readAsDataURL(file);
      });
    });

    mainEl.querySelectorAll("[data-reset-asset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        IW.Artwork.resetCustomAsset(btn.dataset.resetAsset);
        showToast(t("toast_art_reset"));
        renderHub();
      });
    });
  }

  // =========================================================================
  // MODE B: FULL-SCREEN STANDALONE GAME (games/*.html)
  // =========================================================================
  function clearIntroTimers() {
    clearInterval(introTimer);
    clearTimeout(introTimer);
    clearInterval(interludeTimer);
    clearTimeout(interludeAutoTimer);
    introTimer = null;
    interludeTimer = null;
    interludeAutoTimer = null;
  }

  function navigateBackToHub(url) {
    const fs = document.querySelector(".fullscreen-game");
    if (fs) {
      fs.classList.add("scene-leaving");
      setTimeout(() => {
        window.location.href = url;
      }, 240);
    } else {
      window.location.href = url;
    }
  }

  function initStandaloneGame() {
    const loc = getLocationById(STANDALONE_GAME_ID);
    if (!loc) return;
    selectedDeckId = loc.id;
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("chapter");
    const ep = loc.episodes.find((e) => e.id === requested) || loc.episodes[0];
    scenePhase = "intro";
    startStandaloneChapter(ep.id, false, { keepPhase: true });
  }

  function startStandaloneChapter(episodeId, speakNow = false, opts = {}) {
    const loc = getLocationById(STANDALONE_GAME_ID);
    if (!loc) return;
    const ep = loc.episodes.find((e) => e.id === episodeId) || loc.episodes[0];
    clearIntroTimers();

    playSession = {
      locationId: loc.id,
      episodeId: ep.id,
      turnIndex: 0,
      mistakes: 0,
      turnSolved: false,
      selectedChoiceIdx: null,
      feedback: null,
      completed: false,
      transcript: [
        {
          role: "npc",
          speaker: IW.CHARACTERS[ep.characterId].nameZh,
          clipId: ep.turns[0].id,
          zh: ep.turns[0].npc.zh,
          pinyin: ep.turns[0].npc.pinyin,
          trans: ep.turns[0].npc
        }
      ]
    };

    if (opts.showInterlude) {
      scenePhase = "interlude";
      sceneEntering = false;
      renderStandaloneGame(false);
      return;
    }

    if (!opts.keepPhase) {
      scenePhase = "playing";
      sceneEntering = true;
    }

    renderStandaloneGame(scenePhase === "playing");
    if (scenePhase === "playing" && speakNow && state.autoPlay) {
      IW.Audio.speak(ep.turns[0].npc.zh, {
        clipId: ep.turns[0].id,
        slow: false,
        gender: IW.CHARACTERS[ep.characterId].voiceGender
      });
    }
  }

  function finishIntroAndEnterScene() {
    if (scenePhase !== "intro") return;
    clearIntroTimers();
    const overlay = document.getElementById("scene-intro-overlay");
    const bgLayer = document.querySelector(".fs-bg-layer");
    if (bgLayer) {
      bgLayer.classList.remove("bg-intro");
      bgLayer.classList.add("bg-settled");
    }
    IW.Audio.playChime("discover");
    if (overlay) {
      overlay.classList.add("leaving");
      setTimeout(() => {
        scenePhase = "playing";
        sceneEntering = true;
        renderStandaloneGame(true);
        const loc = getLocationById(STANDALONE_GAME_ID);
        const ep = loc && loc.episodes.find((e) => e.id === playSession.episodeId);
        if (ep && state.autoPlay) {
          IW.Audio.speak(ep.turns[0].npc.zh, {
            clipId: ep.turns[0].id,
            slow: false,
            gender: IW.CHARACTERS[ep.characterId].voiceGender
          });
        }
      }, 480);
    } else {
      scenePhase = "playing";
      sceneEntering = true;
      renderStandaloneGame(true);
    }
  }

  function finishInterludeAndPlay() {
    if (scenePhase !== "interlude") return;
    clearIntroTimers();
    const overlay = document.getElementById("chapter-interlude-overlay");
    const bgLayer = document.querySelector(".fs-bg-layer");
    if (bgLayer) {
      bgLayer.classList.remove("bg-interlude");
      bgLayer.classList.add("bg-settled");
    }
    const enterNow = () => {
      scenePhase = "playing";
      sceneEntering = true;
      renderStandaloneGame(true);
      const loc = getLocationById(STANDALONE_GAME_ID);
      const ep = loc && loc.episodes.find((e) => e.id === playSession.episodeId);
      if (ep && state.autoPlay) {
        IW.Audio.speak(ep.turns[0].npc.zh, {
          clipId: ep.turns[0].id,
          slow: false,
          gender: IW.CHARACTERS[ep.characterId].voiceGender
        });
      }
    };
    if (overlay) {
      overlay.classList.add("leaving");
      setTimeout(enterNow, 420);
    } else {
      enterNow();
    }
  }

  function runIntroTypewriter(loc) {
    clearIntroTimers();
    const intro = loc.intro || {};
    const welcomeText = (intro.welcome && (intro.welcome[state.lang] || intro.welcome.en)) || `Welcome to ${loc.name[state.lang] || loc.name.en}.`;
    const atmoText = (intro.atmosphere && (intro.atmosphere[state.lang] || intro.atmosphere.en)) || (loc.description[state.lang] || loc.description.en);

    const welcomeEl = document.getElementById("intro-welcome-line");
    const zhBlockEl = document.getElementById("intro-zh-block");
    const atmoEl = document.getElementById("intro-atmo");
    const actionsEl = document.getElementById("intro-actions");
    if (!welcomeEl || !atmoEl) return;

    introTypingDone = false;
    let stage = 1;
    let idx = 0;

    welcomeEl.innerHTML = `<span class="intro-cursor"></span>`;
    atmoEl.innerHTML = "";

    const revealAllImmediately = () => {
      clearIntroTimers();
      introTypingDone = true;
      welcomeEl.textContent = welcomeText;
      if (zhBlockEl) zhBlockEl.classList.add("visible");
      atmoEl.textContent = atmoText;
      if (actionsEl) actionsEl.classList.add("visible");
    };

    const centerEl = document.getElementById("intro-center");
    if (centerEl) {
      centerEl.dataset.skipHandler = "ready";
      centerEl.onclick = (e) => {
        if (e.target.closest("button") || e.target.closest("a")) return;
        if (!introTypingDone) {
          revealAllImmediately();
        } else {
          finishIntroAndEnterScene();
        }
      };
    }

    introTimer = setInterval(() => {
      if (stage === 1) {
        idx += 1;
        if (idx >= welcomeText.length) {
          welcomeEl.textContent = welcomeText;
          if (zhBlockEl) zhBlockEl.classList.add("visible");
          stage = 2;
          idx = 0;
          clearInterval(introTimer);
          introTimer = setTimeout(() => {
            atmoEl.innerHTML = `<span class="intro-cursor"></span>`;
            introTimer = setInterval(() => {
              idx += 1;
              if (idx >= atmoText.length) {
                revealAllImmediately();
              } else {
                atmoEl.innerHTML = `${escapeHtml(atmoText.slice(0, idx))}<span class="intro-cursor"></span>`;
              }
            }, 18);
          }, 220);
        } else {
          welcomeEl.innerHTML = `${escapeHtml(welcomeText.slice(0, idx))}<span class="intro-cursor"></span>`;
        }
      }
    }, 34);

    // Expose quick reveal helper for keyboard handler
    window._interwovenRevealIntro = revealAllImmediately;
  }

  function runInterludeTypewriter(ep) {
    clearIntroTimers();
    const titleEl = document.getElementById("interlude-title");
    const fullTitle = ep.title[state.lang] || ep.title.en;
    if (!titleEl) return;

    let idx = 0;
    titleEl.innerHTML = `<span class="intro-cursor"></span>`;
    interludeTimer = setInterval(() => {
      idx += 1;
      if (idx >= fullTitle.length) {
        clearInterval(interludeTimer);
        interludeTimer = null;
        titleEl.textContent = fullTitle;
        interludeAutoTimer = setTimeout(() => {
          finishInterludeAndPlay();
        }, 1250);
      } else {
        titleEl.innerHTML = `${escapeHtml(fullTitle.slice(0, idx))}<span class="intro-cursor"></span>`;
      }
    }, 28);
  }

  function renderStandaloneGame(animateTypewriter = false) {
    closeInspector();
    stopTypewriter();

    const rootEl = document.getElementById("game-root");
    const loc = getLocationById(STANDALONE_GAME_ID);
    if (!rootEl || !loc || !playSession) return;

    const ep = loc.episodes.find((e) => e.id === playSession.episodeId) || loc.episodes[0];
    const charInfo = IW.CHARACTERS[ep.characterId];
    const turn = ep.turns[playSession.turnIndex];
    const deckCount = IW.VOCAB.filter((v) => v.location === loc.id).length;

    const langBtnsHtml = IW.LANGUAGES.map(
      (l) => `<button type="button" class="lang-btn ${state.lang === l.code ? "active" : ""}" data-lang="${l.code}">${l.short}</button>`
    ).join("");

    if (scenePhase === "intro") {
      const intro = loc.intro || {};
      const kickerText = (intro.kicker && (intro.kicker[state.lang] || intro.kicker.en)) || (loc.name[state.lang] || loc.name.en);
      const welcomeZh = intro.welcomeZh || `歡迎來到${loc.zh}。`;
      const welcomePinyin = intro.welcomePinyin || loc.pinyin;

      rootEl.innerHTML = `
        <div class="fullscreen-game">
          <div class="fs-bg-layer bg-intro">${IW.Artwork.getBackgroundMarkup(loc.id)}</div>
          <div class="scene-intro-overlay" id="scene-intro-overlay">
            <div class="intro-top-bar">
              <a class="intro-ghost-link" href="../index.html" data-back-hub>${ico("arrowLeft", 14)} ${escapeHtml(t("btn_back_hub"))}</a>
              <div class="intro-top-right">
                <div class="intro-langs" role="group" aria-label="Language">${langBtnsHtml}</div>
                <button type="button" class="intro-ghost-link" id="btn-intro-skip">${escapeHtml(t("intro_skip"))} ${ico("arrowRight", 13)}</button>
              </div>
            </div>

            <div class="intro-center" id="intro-center">
              <div class="intro-rule" aria-hidden="true"></div>
              <div class="intro-kicker">${escapeHtml(kickerText)}</div>
              <h1 class="intro-welcome-line" id="intro-welcome-line"></h1>
              <div class="intro-zh-block" id="intro-zh-block">
                <div class="intro-zh-line">${escapeHtml(welcomeZh)}</div>
                <div class="intro-pinyin">${escapeHtml(welcomePinyin)}</div>
              </div>
              <p class="intro-atmo" id="intro-atmo"></p>
              <div class="intro-actions" id="intro-actions">
                <button type="button" class="intro-enter-btn" id="btn-intro-enter">
                  <span>${escapeHtml(t("intro_enter"))}</span> ${ico("arrowRight", 15)}
                </button>
                <div class="intro-hint">${escapeHtml(t("intro_hint"))}</div>
              </div>
            </div>

            <div class="intro-bottom-spacer" aria-hidden="true"></div>
          </div>
        </div>
      `;

      const enterBtn = document.getElementById("btn-intro-enter");
      if (enterBtn) enterBtn.addEventListener("click", (e) => { e.stopPropagation(); finishIntroAndEnterScene(); });
      const skipBtn = document.getElementById("btn-intro-skip");
      if (skipBtn) skipBtn.addEventListener("click", (e) => { e.stopPropagation(); finishIntroAndEnterScene(); });
      const menuThemeBtn = document.getElementById("btn-menu-theme");
    if (menuThemeBtn) {
      menuThemeBtn.addEventListener("click", () => toggleTheme());
    }

    rootEl.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => { e.stopPropagation(); setLanguage(btn.dataset.lang); });
      });
      rootEl.querySelectorAll("[data-back-hub]").forEach((a) => {
        a.addEventListener("click", (e) => { e.preventDefault(); navigateBackToHub(a.getAttribute("href")); });
      });

      runIntroTypewriter(loc);
      return;
    }

    if (scenePhase === "interlude") {
      const epIdx = loc.episodes.findIndex((item) => item.id === ep.id);
      rootEl.innerHTML = `
        <div class="fullscreen-game">
          <div class="fs-bg-layer bg-interlude">${IW.Artwork.getBackgroundMarkup(loc.id)}</div>
          <div class="chapter-interlude-overlay" id="chapter-interlude-overlay">
            <div class="interlude-card">
              <div class="intro-rule" aria-hidden="true"></div>
              <div class="interlude-num">${escapeHtml(loc.name[state.lang] || loc.name.en)} · 0${epIdx + 1}</div>
              <h1 class="interlude-title" id="interlude-title"></h1>
              <div class="interlude-zh">${escapeHtml(ep.zhTitle)}</div>
              <div class="intro-hint" style="margin-top:24px;">${escapeHtml(t("intro_hint"))}</div>
            </div>
          </div>
        </div>
      `;
      const overlay = document.getElementById("chapter-interlude-overlay");
      if (overlay) overlay.addEventListener("click", finishInterludeAndPlay);
      runInterludeTypewriter(ep);
      return;
    }

    const menuChapterListHtml = loc.episodes
      .map((item, i) => {
        const done = Boolean(state.completedEpisodes[item.id]);
        return `
          <button type="button" class="menu-chapter-btn ${item.id === ep.id ? "active" : ""}" data-switch-chapter="${item.id}">
            <span>${escapeHtml(item.title[state.lang] || item.title.en)}</span>
            <span style="font-family:var(--font-mono); font-size:11px;">${done ? ico("check", 13) : `0${i + 1}`}</span>
          </button>`;
      })
      .join("");

    const hotspotsHtml =
      state.showHotspots && !playSession.completed
        ? (loc.hotspots || [])
            .map((hs) => {
              const discovered = state.discoveredHotspots.includes(hs.id);
              return `
                <button type="button" class="scene-hotspot ${discovered ? "discovered" : ""}" style="left:${hs.x}%; top:${hs.y}%;" data-hotspot-id="${hs.id}" title="${escapeHtml(hs.tip[state.lang] || hs.tip.en)}">
                  <span class="hotspot-marker" aria-hidden="true"></span>
                  <span class="hotspot-zh">${escapeHtml(hs.labelZh)}</span>
                </button>`;
            })
            .join("")
        : "";

    let stageContentHtml = "";

    if (playSession.completed) {
      const curIdx = loc.episodes.findIndex((e) => e.id === ep.id);
      const nextEp = curIdx + 1 < loc.episodes.length ? loc.episodes[curIdx + 1] : null;
      const vocabCards = ep.vocabIds
        .map((id) => getVocabById(id))
        .filter(Boolean)
        .map(
          (v) => `
          <div class="vocab-card">
            <div class="vocab-card-top">
              <div>
                <div class="vocab-zh">${escapeHtml(v.zh)}</div>
                <div class="vocab-pinyin">${escapeHtml(v.pinyin)}</div>
              </div>
              <button type="button" class="ghost-icon-btn" data-speak-vocab="${v.id}" title="${escapeHtml(t("btn_listen"))}">${ico("volume", 14)}</button>
            </div>
            <div class="vocab-meaning">${escapeHtml(v.meaning[state.lang] || v.meaning.en)}</div>
          </div>`
        )
        .join("");

      stageContentHtml = `
        <section class="fs-summary-overlay">
          <div class="summary-kicker">${escapeHtml(loc.name[state.lang] || loc.name.en)} · ${escapeHtml(ep.zhTitle)}</div>
          <h1 class="summary-title">${escapeHtml(t("chapter_complete_title"))}</h1>
          <p class="summary-sub">${escapeHtml(t("chapter_complete_sub"))}</p>
          <div class="local-note-box">
            <strong>${escapeHtml(t("cultural_tip_label"))}:</strong>
            ${escapeHtml(ep.culturalTip[state.lang] || ep.culturalTip.en)}
          </div>
          <div class="summary-vocab-grid">${vocabCards}</div>
          <div class="summary-actions">
            <a class="soft-btn" href="../index.html">${ico("arrowLeft", 14)} ${escapeHtml(t("btn_back_hub"))}</a>
            <button type="button" class="soft-btn" id="btn-sum-replay">${ico("refresh", 14)} ${escapeHtml(t("btn_replay"))}</button>
            <button type="button" class="soft-btn" id="btn-sum-quiz">${ico("cards", 14)} ${escapeHtml(t("btn_try_quiz"))}</button>
            ${nextEp ? `<button type="button" class="solid-btn" id="btn-sum-next">${escapeHtml(t("btn_next_chapter"))} ${ico("arrowRight", 14)}</button>` : ""}
          </div>
        </section>`;
    } else {
      const pocketHtml = (loc.pocketItems || [])
        .map(
          (item) => `
          <button type="button" class="pocket-item-btn" data-pocket-item="${item.id}">
            <span class="pocket-item-zh">${escapeHtml(item.zh)}</span>
            <span>${escapeHtml(item.label[state.lang] || item.label.en)}</span>
          </button>`
        )
        .join("");

      const choicesHtml = turn.choices
        .map((choice, idx) => {
          const isSelected = playSession.selectedChoiceIdx === idx;
          let stateClass = "";
          if (isSelected && choice.correct) stateClass = "selected-good";
          else if (isSelected && !choice.correct) stateClass = "selected-retry";
          else if (playSession.turnSolved) stateClass = "disabled";

          return `
            <div class="vn-choice-row ${stateClass}">
              <span class="vn-choice-num">0${idx + 1}</span>
              <button type="button" class="vn-choice-main" data-choose-idx="${idx}" ${playSession.turnSolved ? "disabled" : ""}>
                <div class="vn-choice-zh">${escapeHtml(choice.zh)}</div>
                ${
                  (state.showPinyin || (state.showTranslation && !state.challengeMode))
                    ? `<div class="vn-choice-sub">
                        ${state.showPinyin ? `<span class="vn-choice-pinyin">${escapeHtml(choice.pinyin)}</span>` : ""}
                        ${state.showTranslation && !state.challengeMode ? `<span>${escapeHtml(choice[state.lang] || choice.en)}</span>` : ""}
                       </div>`
                    : ""
                }
              </button>
              <div class="vn-choice-audio">
                <button type="button" class="ghost-icon-btn" data-preview-choice="${idx}" data-slow="0" title="${escapeHtml(t("btn_listen"))}">${ico("volume", 14)}</button>
                <button type="button" class="ghost-icon-btn" data-preview-choice="${idx}" data-slow="1" title="${escapeHtml(t("btn_slow"))}">${ico("slow", 14)}</button>
              </div>
            </div>`;
        })
        .join("");

      const feedbackHtml = playSession.feedback
        ? `
          <div class="vn-feedback ${playSession.feedback.good ? "good" : "retry"}">
            <div>
              <strong>${escapeHtml(playSession.feedback.good ? t("feedback_great") : t("feedback_try_again"))}:</strong>
              ${escapeHtml(playSession.feedback.text)}
            </div>
            ${playSession.turnSolved ? `<button type="button" class="solid-btn" id="btn-next-turn">${escapeHtml(t("btn_continue"))} ${ico("arrowRight", 14)}</button>` : ""}
          </div>`
        : "";

      stageContentHtml = `
        <div class="fs-character-stage">
          <div class="fp-character-wrap" id="fp-character-wrap">
            ${IW.Artwork.getCharacterMarkup(charInfo.id, playSession.turnSolved ? "happy" : turn.mood)}
            <div class="speaking-bars" aria-hidden="true"><span></span><span></span><span></span></div>
          </div>
        </div>

        <section class="vn-stage-footer">
          ${pocketOpen ? `<div class="vn-pocket-tray">${pocketHtml}</div>` : ""}

          <div class="vn-dialogue-box ${turnAnimating ? "vn-turn-enter" : ""}">
            <div class="vn-top-row">
              <div class="vn-speaker-line">
                <span class="vn-speaker-zh">${escapeHtml(charInfo.nameZh)}</span>
                <span class="vn-speaker-role">${escapeHtml(charInfo.role[state.lang] || charInfo.role.en)}</span>
              </div>
              <div class="vn-audio-bar">
                <button type="button" class="text-action-btn primary" id="btn-npc-listen">${ico("volume", 14)} ${escapeHtml(t("btn_listen"))}</button>
                <button type="button" class="text-action-btn" id="btn-npc-slow">${ico("slow", 14)} ${escapeHtml(t("btn_slow"))}</button>
                <button type="button" class="text-action-btn ${pocketOpen ? "on" : ""}" id="btn-toggle-pocket">${ico("bag", 13)} ${escapeHtml(t("pocket_title"))}</button>
                <button type="button" class="text-action-btn" id="btn-open-log">${ico("log", 13)} ${escapeHtml(t("drawer_log"))}</button>
              </div>
            </div>

            <div class="vn-speech-area" id="vn-speech-area">
              <div class="vn-chinese-line" id="vn-chinese-line">${annotateChineseWithVocab(turn.npc.zh)}</div>
              ${state.showPinyin ? `<div class="vn-pinyin">${escapeHtml(turn.npc.pinyin)}</div>` : ""}
              ${state.showTranslation ? `<div class="vn-translation">${escapeHtml(turn.npc[state.lang] || turn.npc.en)}</div>` : ""}
            </div>

            ${feedbackHtml}

            <div class="vn-replies-wrap">
              <div class="vn-replies-header">
                <h3 class="vn-replies-title">${escapeHtml(t("your_turn"))}</h3>
                <button type="button" class="text-action-btn ${state.challengeMode ? "on" : ""}" data-toggle="challengeMode" style="font-size:11.5px;">
                  ${ico("eye", 12)} ${escapeHtml(t("toggle_challenge"))}
                </button>
              </div>
              <div class="vn-choices-list">${choicesHtml}</div>
            </div>
          </div>
        </section>`;
    }

    let modalHtml = "";
    if (activeModal === "vocab") {
      modalHtml = `<div class="modal-backdrop" id="modal-backdrop"><div class="modal-sheet" id="modal-sheet">${buildDeckMarkup(loc.id, false, true)}</div></div>`;
    } else if (activeModal === "log") {
      const entries = playSession.transcript
        .map(
          (entry, idx) => `
          <div class="transcript-entry ${entry.role}">
            <div>
              <div style="font-family:var(--font-mono); font-size:11px; color:var(--ink-3); margin-bottom:2px;">${escapeHtml(entry.speaker)}</div>
              <div style="font-family:var(--font-zh); font-size:16.5px; font-weight:500;">${escapeHtml(entry.zh)}</div>
              <div style="font-size:12.5px; color:var(--jade);">${escapeHtml(entry.pinyin)}</div>
              <div style="font-size:13px; color:var(--ink-2); margin-top:2px;">${escapeHtml(entry.trans[state.lang] || entry.trans.en)}</div>
            </div>
            <button type="button" class="ghost-icon-btn" data-log-play="${idx}" title="${escapeHtml(t("btn_listen"))}">${ico("volume", 14)}</button>
          </div>`
        )
        .join("");

      modalHtml = `
        <div class="modal-backdrop" id="modal-backdrop">
          <div class="modal-sheet" id="modal-sheet">
            <div class="subview-head" style="margin-bottom:10px;">
              <div>
                <h2 class="subview-title">${escapeHtml(t("transcript_title"))}</h2>
                <p class="subview-sub">${escapeHtml(ep.title[state.lang] || ep.title.en)}</p>
              </div>
              <button type="button" class="text-action-btn" id="btn-close-modal">${ico("close", 15)} ${escapeHtml(t("close_label"))}</button>
            </div>
            <div class="transcript-list">${entries}</div>
          </div>
        </div>`;
    }

    const enterClass = sceneEntering ? "scene-entering" : "";
    sceneEntering = false;
    turnAnimating = false;

    rootEl.innerHTML = `
      <div class="fullscreen-game ${enterClass}">
        <div class="fs-bg-layer bg-settled">${IW.Artwork.getBackgroundMarkup(loc.id)}</div>
        <div class="fs-vignette"></div>
        <div class="fs-hotspots-layer">${hotspotsHtml}</div>

        <header class="fs-corner-hud">
          <div class="fs-corner-left">
            <button type="button" class="corner-btn ${menuOpen ? "active" : ""}" id="btn-toggle-menu">
              ${ico(menuOpen ? "close" : "menu", 14)} ${escapeHtml(menuOpen ? t("close_label") : t("hud_menu"))}
            </button>
            <button type="button" class="corner-btn" id="btn-open-vocab-modal">
              ${ico("cards", 14)} ${escapeHtml(t("drawer_vocab"))} (${deckCount})
            </button>
          </div>
          <div class="fs-corner-right">
            <span class="corner-caption">${escapeHtml(loc.name[state.lang] || loc.name.en)} · ${Math.min(playSession.turnIndex + 1, ep.turns.length)}/${ep.turns.length}</span>
          </div>
        </header>

        ${
          menuOpen
            ? `<aside class="fs-menu-panel" id="fs-menu-panel">
                <div class="menu-panel-head">
                  <a class="text-action-btn" href="../index.html" data-back-hub>${ico("arrowLeft", 13)} ${escapeHtml(t("btn_back_hub"))}</a>
                  <button type="button" class="ghost-icon-btn" id="btn-close-menu" aria-label="${escapeHtml(t("close_label"))}">${ico("close", 14)}</button>
                </div>
                <div>
                  <div class="menu-section-label">${escapeHtml(t("chapters_label"))}</div>
                  <div class="menu-chapter-list">${menuChapterListHtml}</div>
                </div>
                <div>
                  <div class="menu-section-label">Display</div>
                  <div class="menu-toggles-grid">
                    <button type="button" class="menu-toggle-btn ${state.showHotspots ? "on" : ""}" data-toggle="showHotspots">${escapeHtml(t("toggle_hotspots"))}</button>
                    <button type="button" class="menu-toggle-btn ${state.showPinyin ? "on" : ""}" data-toggle="showPinyin">${escapeHtml(t("toggle_pinyin"))}</button>
                    <button type="button" class="menu-toggle-btn ${state.showTranslation ? "on" : ""}" data-toggle="showTranslation">${escapeHtml(t("toggle_translation"))}</button>
                    <button type="button" class="menu-toggle-btn ${state.theme === "dark" ? "on" : ""}" id="btn-menu-theme">
                      ${ico(state.theme === "dark" ? "sun" : "moon", 12)} ${escapeHtml(state.theme === "dark" ? t("theme_light") : t("theme_dark"))}
                    </button>
                  </div>
                </div>
                <div style="display:flex; align-items:center; justify-content:space-between; padding-top:8px; border-top:1px solid var(--line);">
                  <div class="quiet-langs">${langBtnsHtml}</div>
                </div>
              </aside>`
            : ""
        }

        ${stageContentHtml}
        ${modalHtml}
      </div>
    `;

    const toggleMenuBtn = document.getElementById("btn-toggle-menu");
    if (toggleMenuBtn) {
      toggleMenuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        menuOpen = !menuOpen;
        renderStandaloneGame(false);
      });
    }

    const closeMenuBtn = document.getElementById("btn-close-menu");
    if (closeMenuBtn) {
      closeMenuBtn.addEventListener("click", () => {
        menuOpen = false;
        renderStandaloneGame(false);
      });
    }

    const togglePocketBtn = document.getElementById("btn-toggle-pocket");
    if (togglePocketBtn) {
      togglePocketBtn.addEventListener("click", () => {
        pocketOpen = !pocketOpen;
        renderStandaloneGame(false);
      });
    }

    rootEl.querySelectorAll("[data-back-hub]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        navigateBackToHub(a.getAttribute("href"));
      });
    });

    rootEl.querySelectorAll("[data-switch-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        menuOpen = false;
        startStandaloneChapter(btn.dataset.switchChapter, true, { showInterlude: true });
      });
    });

    rootEl.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.toggle;
        state[key] = !state[key];
        saveState();
        renderStandaloneGame(false);
      });
    });

    const menuThemeBtn = document.getElementById("btn-menu-theme");
    if (menuThemeBtn) {
      menuThemeBtn.addEventListener("click", () => toggleTheme());
    }

    rootEl.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    const openVocabBtn = document.getElementById("btn-open-vocab-modal");
    if (openVocabBtn) {
      openVocabBtn.addEventListener("click", () => {
        menuOpen = false;
        selectedDeckId = loc.id;
        deckMode = "flashcards";
        flashcardFlipped = false;
        activeModal = "vocab";
        renderStandaloneGame(false);
      });
    }

    const openLogBtn = document.getElementById("btn-open-log");
    if (openLogBtn) {
      openLogBtn.addEventListener("click", () => {
        activeModal = "log";
        renderStandaloneGame(false);
      });
    }

    rootEl.querySelectorAll("[data-hotspot-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const hs = (loc.hotspots || []).find((h) => h.id === btn.dataset.hotspotId);
        if (!hs) return;
        if (!state.discoveredHotspots.includes(hs.id)) {
          state.discoveredHotspots.push(hs.id);
          state.points += 5;
          saveState();
          IW.Audio.playChime("discover");
          showToast(`${hs.labelZh} — ${t("hotspot_discovered")}`);
          renderStandaloneGame(false);
        }
        openInspector(hs.vocabId, {
          id: hs.id,
          zh: hs.labelZh,
          pinyin: hs.pinyin,
          description: hs.tip[state.lang] || hs.tip.en
        });
      });
    });

    rootEl.querySelectorAll("[data-pocket-item]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const item = (loc.pocketItems || []).find((i) => i.id === btn.dataset.pocketItem);
        if (!item) return;
        showToast(`${t("item_used_prefix")} ${item.zh}`);
        openInspector(item.vocabId, {
          id: item.id,
          zh: item.zh,
          pinyin: item.pinyin,
          description: item.note[state.lang] || item.note.en
        });
      });
    });

    if (activeModal) {
      const sheet = document.getElementById("modal-sheet");
      const backdrop = document.getElementById("modal-backdrop");
      if (activeModal === "vocab" && sheet) {
        wireDeckEvents(sheet, loc.id);
      } else if (activeModal === "log" && sheet) {
        const closeBtn = sheet.querySelector("#btn-close-modal");
        if (closeBtn) closeBtn.addEventListener("click", () => { activeModal = null; renderStandaloneGame(false); });
        sheet.querySelectorAll("[data-log-play]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const entry = playSession.transcript[Number(btn.dataset.logPlay)];
            if (entry) IW.Audio.speak(entry.zh, { clipId: entry.clipId || null, slow: false });
          });
        });
      }
      if (backdrop) {
        backdrop.addEventListener("click", (e) => {
          if (e.target === backdrop) {
            activeModal = null;
            renderStandaloneGame(false);
          }
        });
      }
    }

    if (playSession.completed) {
      rootEl.querySelectorAll("[data-speak-vocab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const v = getVocabById(btn.dataset.speakVocab);
          if (v) IW.Audio.speak(v.zh, { clipId: v.id, slow: false });
        });
      });
      const replayBtn = document.getElementById("btn-sum-replay");
      if (replayBtn) replayBtn.addEventListener("click", () => startStandaloneChapter(ep.id, true));

      const quizBtn = document.getElementById("btn-sum-quiz");
      if (quizBtn) {
        quizBtn.addEventListener("click", () => {
          selectedDeckId = loc.id;
          deckMode = "quiz";
          startDeckQuiz(loc.id);
          activeModal = "vocab";
          const first = quizState.questions[0].target;
          IW.Audio.speak(first.zh, { clipId: first.id, slow: false });
          renderStandaloneGame(false);
        });
      }

      const nextBtn = document.getElementById("btn-sum-next");
      if (nextBtn) {
        const curIdx = loc.episodes.findIndex((e) => e.id === ep.id);
        const nextEp = loc.episodes[curIdx + 1];
        if (nextEp) nextBtn.addEventListener("click", () => startStandaloneChapter(nextEp.id, true, { showInterlude: true }));
      }
    } else {
      const listenBtn = document.getElementById("btn-npc-listen");
      const slowBtn = document.getElementById("btn-npc-slow");
      if (listenBtn) listenBtn.addEventListener("click", () => IW.Audio.speak(turn.npc.zh, { clipId: turn.id, slow: false, gender: charInfo.voiceGender }));
      if (slowBtn) slowBtn.addEventListener("click", () => IW.Audio.speak(turn.npc.zh, { clipId: turn.id, slow: true, gender: charInfo.voiceGender }));

      const lineEl = document.getElementById("vn-chinese-line");
      const speechArea = document.getElementById("vn-speech-area");
      if (animateTypewriter && lineEl) {
        startTypewriter(turn.npc.zh, lineEl);
      } else {
        bindVocabTokens(lineEl);
      }
      if (speechArea && lineEl) {
        speechArea.addEventListener("click", () => {
          if (isTyping) finishTypewriter(lineEl);
        });
      }

      rootEl.querySelectorAll("[data-preview-choice]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(btn.dataset.previewChoice);
          const slow = btn.dataset.slow === "1";
          const choice = turn.choices[idx];
          if (choice) IW.Audio.speak(choice.zh, { clipId: `${turn.id}_c${idx}`, slow });
        });
      });

      rootEl.querySelectorAll("[data-choose-idx]").forEach((btn) => {
        btn.addEventListener("click", () => handleChoiceSelected(turn, Number(btn.dataset.chooseIdx)));
      });

      const nextTurnBtn = document.getElementById("btn-next-turn");
      if (nextTurnBtn) nextTurnBtn.addEventListener("click", advanceTurn);
    }
  }

  function handleChoiceSelected(turn, idx) {
    if (playSession.turnSolved) return;
    const choice = turn.choices[idx];
    if (!choice) return;

    playSession.selectedChoiceIdx = idx;
    const fbText = choice.feedback ? choice.feedback[state.lang] || choice.feedback.en : "";

    if (choice.correct) {
      playSession.turnSolved = true;
      playSession.feedback = { good: true, text: fbText };
      state.points += state.challengeMode ? 25 : 15;
      playSession.transcript.push({
        role: "player",
        speaker: "You",
        clipId: `${turn.id}_c${idx}`,
        zh: choice.zh,
        pinyin: choice.pinyin,
        trans: choice
      });
      saveState();
      IW.Audio.playChime("good");
      IW.Audio.speak(choice.zh, { clipId: `${turn.id}_c${idx}`, slow: false });
    } else {
      playSession.mistakes += 1;
      playSession.feedback = { good: false, text: fbText };
      IW.Audio.playChime("retry");
    }

    renderStandaloneGame(false);
  }

  function advanceTurn() {
    const loc = getLocationById(STANDALONE_GAME_ID);
    const ep = loc.episodes.find((e) => e.id === playSession.episodeId);
    if (playSession.turnIndex + 1 < ep.turns.length) {
      playSession.turnIndex += 1;
      playSession.turnSolved = false;
      playSession.selectedChoiceIdx = null;
      playSession.feedback = null;
      const nextTurn = ep.turns[playSession.turnIndex];
      const charInfo = IW.CHARACTERS[ep.characterId];
      playSession.transcript.push({
        role: "npc",
        speaker: charInfo.nameZh,
        clipId: nextTurn.id,
        zh: nextTurn.npc.zh,
        pinyin: nextTurn.npc.pinyin,
        trans: nextTurn.npc
      });
      turnAnimating = true;
      renderStandaloneGame(true);
      if (state.autoPlay) {
        IW.Audio.speak(nextTurn.npc.zh, { clipId: nextTurn.id, slow: false, gender: charInfo.voiceGender });
      }
    } else {
      playSession.completed = true;
      const stars = playSession.mistakes === 0 ? 3 : playSession.mistakes === 1 ? 2 : 1;
      state.completedEpisodes[ep.id] = Math.max(state.completedEpisodes[ep.id] || 0, stars);
      state.points += 40;
      ep.vocabIds.forEach((vid) => {
        if (!state.unlockedVocab.includes(vid)) state.unlockedVocab.push(vid);
      });
      saveState();
      IW.Audio.playChime("complete");
      renderStandaloneGame(false);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (!STANDALONE_GAME_ID || !playSession || activeModal) return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (scenePhase === "intro") {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!introTypingDone && typeof window._interwovenRevealIntro === "function") {
          window._interwovenRevealIntro();
        } else {
          finishIntroAndEnterScene();
        }
      } else if (e.key === "Escape") {
        finishIntroAndEnterScene();
      }
      return;
    }

    if (scenePhase === "interlude") {
      if (e.key === " " || e.key === "Enter" || e.key === "Escape") {
        e.preventDefault();
        finishInterludeAndPlay();
      }
      return;
    }

    if (playSession.completed) return;

    const loc = getLocationById(STANDALONE_GAME_ID);
    const ep = loc.episodes.find((item) => item.id === playSession.episodeId);
    const turn = ep.turns[playSession.turnIndex];
    const charInfo = IW.CHARACTERS[ep.characterId];

    if (e.key === "r" || e.key === "R") {
      IW.Audio.speak(turn.npc.zh, { clipId: turn.id, slow: false, gender: charInfo.voiceGender });
    } else if (e.key === "s" || e.key === "S") {
      IW.Audio.speak(turn.npc.zh, { clipId: turn.id, slow: true, gender: charInfo.voiceGender });
    } else if (e.key === " " || e.key === "Enter") {
      const lineEl = document.getElementById("vn-chinese-line");
      if (isTyping && lineEl) {
        e.preventDefault();
        finishTypewriter(lineEl);
      } else if (playSession.turnSolved) {
        e.preventDefault();
        advanceTurn();
      }
    } else if (/^[1-3]$/.test(e.key) && !playSession.turnSolved) {
      const idx = Number(e.key) - 1;
      if (turn.choices[idx]) handleChoiceSelected(turn, idx);
    }
  });

  function rerenderCurrent(animate = false) {
    if (STANDALONE_GAME_ID) renderStandaloneGame(animate);
    else renderHub();
  }

  function setLanguage(langCode) {
    if (!IW.I18N[langCode]) return;
    state.lang = langCode;
    saveState();
    rerenderCurrent(false);
  }

  const wpClose = document.getElementById("wp-close");
  if (wpClose) {
    wpClose.innerHTML = ico("close", 14);
    wpClose.addEventListener("click", closeInspector);
  }

  const wpNormal = document.getElementById("wp-play-normal");
  if (wpNormal) {
    wpNormal.addEventListener("click", () => {
      if (activePopover) IW.Audio.speak(activePopover.zh, { clipId: activePopover.clipId, slow: false });
    });
  }

  const wpSlow = document.getElementById("wp-play-slow");
  if (wpSlow) {
    wpSlow.addEventListener("click", () => {
      if (activePopover) IW.Audio.speak(activePopover.zh, { clipId: activePopover.clipId, slow: true });
    });
  }

  const wpSave = document.getElementById("wp-save-btn");
  if (wpSave) {
    wpSave.addEventListener("click", () => {
      if (activePopover && activePopover.vocabId) toggleSavedVocab(activePopover.vocabId);
    });
  }

  document.addEventListener("click", (e) => {
    if (
      popoverEl &&
      !popoverEl.classList.contains("hidden") &&
      !popoverEl.contains(e.target) &&
      !e.target.closest(".vocab-token") &&
      !e.target.closest(".scene-hotspot") &&
      !e.target.closest(".pocket-item-btn")
    ) {
      closeInspector();
    }
  });

  IW.Audio.onSpeakingChange((isSpeaking) => {
    const wrap = document.getElementById("fp-character-wrap");
    if (wrap) wrap.classList.toggle("speaking", isSpeaking);
  });

  IW.Artwork.probeDropInAssets(() => {
    if (STANDALONE_GAME_ID && scenePhase !== "playing") return;
    rerenderCurrent(false);
  });

  if (STANDALONE_GAME_ID) {
    initStandaloneGame();
  } else {
    const homeBtn = document.getElementById("btn-home");
    if (homeBtn) homeBtn.addEventListener("click", () => { hubView = "games"; renderHub(); });

    const themeBtn = document.getElementById("btn-theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    document.querySelectorAll(".quiet-link").forEach((tab) => {
      tab.addEventListener("click", () => {
        hubView = tab.dataset.view;
        if (hubView === "vocab") {
          deckMode = "flashcards";
          flashcardFlipped = false;
        }
        renderHub();
      });
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    renderHub();
  }
})();
