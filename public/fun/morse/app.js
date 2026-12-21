(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /**
   * Exact 26-node folded binary tree layout matching the physical MORSE CODE PCB card.
   * Left branch (from T): horizontal rectangles for dashes, circles for dots.
   * Right branch (from E): circles for dots, vertical rectangles for dashes.
   */
  const NODES = {
    // LEFT BRANCH (starts with Dash -> T)
    T: { code: "-",    shape: "hrect",  x: 171, y: 112, lx: 171, ly: 86,  parent: "ROOT" },
    M: { code: "--",   shape: "hrect",  x: 112, y: 112, lx: 112, ly: 86,  parent: "T" },
    O: { code: "---",  shape: "hrect",  x: 53,  y: 112, lx: 53,  ly: 86,  parent: "M" },
    G: { code: "--.",  shape: "circle", x: 112, y: 174, lx: 141, ly: 182, parent: "M" },
    Q: { code: "--.-", shape: "hrect",  x: 53,  y: 174, lx: 53,  ly: 211, parent: "G" },
    Z: { code: "--..", shape: "circle", x: 112, y: 234, lx: 141, ly: 242, parent: "G" },
    N: { code: "-.",   shape: "circle", x: 171, y: 304, lx: 196, ly: 292, parent: "T" },
    K: { code: "-.-",  shape: "hrect",  x: 112, y: 304, lx: 112, ly: 279, parent: "N" },
    Y: { code: "-.--", shape: "hrect",  x: 53,  y: 304, lx: 53,  ly: 279, parent: "K" },
    C: { code: "-.-.", shape: "circle", x: 112, y: 368, lx: 138, ly: 358, parent: "K" },
    D: { code: "-..",  shape: "circle", x: 171, y: 428, lx: 196, ly: 416, parent: "N" },
    X: { code: "-..-", shape: "hrect",  x: 112, y: 428, lx: 75,  ly: 436, parent: "D" },
    B: { code: "-...", shape: "circle", x: 171, y: 488, lx: 141, ly: 496, parent: "D" },

    // RIGHT BRANCH (starts with Dot -> E)
    E: { code: ".",    shape: "circle", x: 250, y: 112, lx: 250, ly: 84,  parent: "ROOT" },
    I: { code: "..",   shape: "circle", x: 298, y: 112, lx: 298, ly: 84,  parent: "E" },
    S: { code: "...",  shape: "circle", x: 346, y: 112, lx: 346, ly: 84,  parent: "I" },
    H: { code: "....", shape: "circle", x: 394, y: 112, lx: 394, ly: 84,  parent: "S" },
    U: { code: "..-",  shape: "vrect",  x: 298, y: 182, lx: 272, ly: 190, parent: "I" },
    V: { code: "...-", shape: "vrect",  x: 346, y: 182, lx: 372, ly: 190, parent: "S" },
    F: { code: "..-.", shape: "circle", x: 298, y: 246, lx: 326, ly: 254, parent: "U" },
    A: { code: ".-",   shape: "vrect",  x: 250, y: 308, lx: 224, ly: 326, parent: "E" },
    R: { code: ".-.",  shape: "circle", x: 298, y: 308, lx: 298, ly: 346, parent: "A" },
    L: { code: ".-..", shape: "circle", x: 346, y: 308, lx: 373, ly: 316, parent: "R" },
    W: { code: ".--",  shape: "vrect",  x: 250, y: 428, lx: 222, ly: 446, parent: "A" },
    P: { code: ".--.", shape: "circle", x: 298, y: 428, lx: 325, ly: 436, parent: "W" },
    J: { code: ".---", shape: "vrect",  x: 250, y: 488, lx: 273, ly: 496, parent: "W" }
  };

  const CODE_TO_LETTER = {};
  Object.entries(NODES).forEach(([letter, info]) => {
    CODE_TO_LETTER[info.code] = letter;
  });

  // Russian to Latin transliteration for convenient Russian text input in Player mode
  const RU_TO_LAT = {
    А: "A", Б: "B", В: "W", Г: "G", Д: "D", Е: "E", Ё: "E", Ж: "V", З: "Z",
    И: "I", Й: "J", К: "K", Л: "L", М: "M", Н: "N", О: "O", П: "P", Р: "R",
    С: "S", Т: "T", У: "U", Ф: "F", Х: "H", Ц: "C", Ч: "O", Ш: "M", Щ: "Q",
    Ъ: "X", Ы: "Y", Ь: "X", Э: "E", Ю: "U", Я: "A"
  };

  const ROOT_POINT = { x: 214, y: 112 };

  // DOM References
  const pcbCard = document.getElementById("pcbCard");
  const tracesLayer = document.getElementById("tracesLayer");
  const nodesLayer = document.getElementById("nodesLayer");
  const pcbTouchPad = document.getElementById("pcbTouchPad");
  const wpmSlider = document.getElementById("wpmSlider");
  const wpmValue = document.getElementById("wpmValue");
  const soundToggle = document.getElementById("soundToggle");
  const soundWaves = document.getElementById("soundWaves");

  const currentMorseDisplay = document.getElementById("currentMorseDisplay");
  const holdBarFill = document.getElementById("holdBarFill");
  const playerBarFill = document.getElementById("playerBarFill");
  const trainerBarFill = document.getElementById("trainerBarFill");

  const decodedTape = document.getElementById("decodedTape");
  const btnCopyTape = document.getElementById("btnCopyTape");
  const btnClearTape = document.getElementById("btnClearTape");

  const playerInput = document.getElementById("playerInput");
  const btnPlayText = document.getElementById("btnPlayText");
  const btnStopText = document.getElementById("btnStopText");
  const playerStream = document.getElementById("playerStream");

  const trainerTarget = document.getElementById("trainerTarget");
  const trainerHint = document.getElementById("trainerHint");
  const trainerFeedback = document.getElementById("trainerFeedback");
  const btnReplayPrompt = document.getElementById("btnReplayPrompt");
  const btnToggleHint = document.getElementById("btnToggleHint");
  const btnSkipPrompt = document.getElementById("btnSkipPrompt");
  const statStreak = document.getElementById("statStreak");

  // State
  let currentMode = "keyer";
  let wpm = 14;
  let soundEnabled = true;

  // Keyer buffer state
  let morseBuffer = "";
  let tapeText = "";
  let commitTimer = null;
  let commitDeadline = 0;
  let commitRaf = null;

  // Straight key hold state
  let keyDownTime = 0;
  let isKeyHeld = false;
  let holdRaf = null;

  // Playback cancellation token
  let playRunId = 0;
  let isPlayingText = false;

  // Trainer state
  let trainerSubmode = "send"; // "send" | "listen"
  let targetLetter = "E";
  let showHint = true;
  let streak = 0;
  let score = 0;

  // SVG element maps
  const nodeEls = {};
  const traceEls = {};

  // ==========================================
  // 1. WARM HARDWARE PCB BUZZER SYNTHESIZER
  // ==========================================
  let audioCtx = null;
  let activeVoice = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function createWarmVoice(freq = 760) {
    const now = audioCtx.currentTime;

    // Warm blend: clean sine fundamental + subtle triangle harmonic through soft low-pass
    const oscSine = audioCtx.createOscillator();
    const oscTri = audioCtx.createOscillator();
    const triGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    const masterGain = audioCtx.createGain();

    oscSine.type = "sine";
    oscSine.frequency.setValueAtTime(freq, now);

    oscTri.type = "triangle";
    oscTri.frequency.setValueAtTime(freq, now);
    triGain.gain.setValueAtTime(0.24, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.Q.setValueAtTime(0.7, now);

    // Smooth, click-free envelope
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.2, now + 0.01);

    oscSine.connect(filter);
    oscTri.connect(triGain);
    triGain.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    oscSine.start(now);
    oscTri.start(now);

    return { oscSine, oscTri, masterGain };
  }

  function startTone(freq = 760) {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx || activeVoice) return;
    activeVoice = createWarmVoice(freq);
  }

  function stopTone() {
    if (!audioCtx || !activeVoice) return;
    const now = audioCtx.currentTime;
    const voice = activeVoice;
    activeVoice = null;

    try {
      voice.masterGain.gain.cancelScheduledValues(now);
      voice.masterGain.gain.setValueAtTime(Math.max(voice.masterGain.gain.value, 0.0001), now);
      voice.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
      voice.oscSine.stop(now + 0.022);
      voice.oscTri.stop(now + 0.022);
    } catch (_) {
      // Ignore already stopped oscillator
    }
  }

  function playBeep(durationMs, freq = 760) {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const dur = durationMs / 1000;
    const voice = createWarmVoice(freq);

    const releaseStart = Math.max(now + 0.012, now + dur - 0.015);
    voice.masterGain.gain.setValueAtTime(0.2, releaseStart);
    voice.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.004);

    voice.oscSine.stop(now + dur + 0.01);
    voice.oscTri.stop(now + dur + 0.01);
  }

  function ditMs() {
    // Standard PARIS timing: 1 dit = 1200 / WPM ms
    return Math.round(1200 / wpm);
  }

  function formatPrettyMorse(code) {
    return code.replace(/\./g, "• ").replace(/-/g, "▬ ").trim();
  }

  // ==========================================
  // 2. BUILD EXACT SVG CIRCUIT BOARD
  // ==========================================
  function getNodeEdgePoint(node, towardPoint) {
    const dx = towardPoint.x - node.x;
    const dy = towardPoint.y - node.y;

    if (node.shape === "circle") {
      const r = 15;
      if (Math.abs(dx) > Math.abs(dy)) {
        return { x: node.x + Math.sign(dx) * r, y: node.y };
      }
      return { x: node.x, y: node.y + Math.sign(dy) * r };
    }
    if (node.shape === "hrect") {
      const hw = 21, hh = 11;
      if (Math.abs(dx) > Math.abs(dy)) {
        return { x: node.x + Math.sign(dx) * hw, y: node.y };
      }
      return { x: node.x, y: node.y + Math.sign(dy) * hh };
    }
    // vrect
    const hw = 11, hh = 21;
    if (Math.abs(dx) > Math.abs(dy)) {
      return { x: node.x + Math.sign(dx) * hw, y: node.y };
    }
    return { x: node.x, y: node.y + Math.sign(dy) * hh };
  }

  function buildBoard() {
    // 1. Build Traces connecting each node to its parent
    Object.entries(NODES).forEach(([letter, node]) => {
      const parentObj = node.parent === "ROOT" ? ROOT_POINT : NODES[node.parent];
      const p1 = node.parent === "ROOT"
        ? ROOT_POINT
        : getNodeEdgePoint(parentObj, node);
      const p2 = getNodeEdgePoint(node, parentObj);

      const kindClass = node.shape === "circle" ? "kind-dot" : "kind-dash";
      const line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", p1.x);
      line.setAttribute("y1", p1.y);
      line.setAttribute("x2", p2.x);
      line.setAttribute("y2", p2.y);
      line.setAttribute("class", `silk-trace ${kindClass}`);
      line.dataset.to = letter;
      tracesLayer.appendChild(line);
      traceEls[letter] = line;
    });

    // 2. Build LED Nodes & Silkscreen Labels
    Object.entries(NODES).forEach(([letter, node]) => {
      const kindClass = node.shape === "circle" ? "kind-dot" : "kind-dash";
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", `morse-node ${kindClass}`);
      g.dataset.letter = letter;
      g.setAttribute("role", "button");
      g.setAttribute("tabindex", "0");
      g.setAttribute("aria-label", `${letter}: ${node.code}`);

      let shapeEl;
      if (node.shape === "circle") {
        shapeEl = document.createElementNS(SVG_NS, "circle");
        shapeEl.setAttribute("cx", node.x);
        shapeEl.setAttribute("cy", node.y);
        shapeEl.setAttribute("r", "15");
      } else if (node.shape === "hrect") {
        shapeEl = document.createElementNS(SVG_NS, "rect");
        shapeEl.setAttribute("x", node.x - 21);
        shapeEl.setAttribute("y", node.y - 11);
        shapeEl.setAttribute("width", "42");
        shapeEl.setAttribute("height", "22");
        shapeEl.setAttribute("rx", "2.2");
      } else {
        shapeEl = document.createElementNS(SVG_NS, "rect");
        shapeEl.setAttribute("x", node.x - 11);
        shapeEl.setAttribute("y", node.y - 21);
        shapeEl.setAttribute("width", "22");
        shapeEl.setAttribute("height", "42");
        shapeEl.setAttribute("rx", "2.2");
      }
      shapeEl.setAttribute("class", "node-window");
      g.appendChild(shapeEl);

      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("x", node.lx);
      label.setAttribute("y", node.ly);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("class", "node-label");
      label.textContent = letter;
      g.appendChild(label);

      g.addEventListener("click", () => handleNodeClick(letter));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleNodeClick(letter);
        }
      });

      nodesLayer.appendChild(g);
      nodeEls[letter] = g;
    });
  }

  // ==========================================
  // 3. LED ILLUMINATION & PATH HIGHLIGHTING
  // ==========================================
  function clearBoardLights() {
    Object.values(nodeEls).forEach((el) => {
      el.classList.remove("active", "trail", "error");
    });
    Object.values(traceEls).forEach((el) => {
      el.classList.remove("active", "trail");
    });
    document.querySelector(".antenna-mast").classList.remove("active", "trail");
  }

  function highlightMorsePath(code, { hideFinalGlow = false } = {}) {
    clearBoardLights();
    if (!code) return;

    const mast = document.querySelector(".antenna-mast");
    const target = CODE_TO_LETTER[code];

    if (!target) {
      // Invalid Morse prefix/sequence: flash last valid ancestor red
      for (let i = code.length - 1; i >= 1; i--) {
        const subLetter = CODE_TO_LETTER[code.slice(0, i)];
        if (subLetter) {
          nodeEls[subLetter].classList.add("error");
          break;
        }
      }
      return;
    }

    if (hideFinalGlow) return;

    mast.classList.add("trail");
    for (let i = 1; i <= code.length; i++) {
      const stepCode = code.slice(0, i);
      const stepLetter = CODE_TO_LETTER[stepCode];
      const isLast = i === code.length;
      if (stepLetter) {
        if (isLast) {
          nodeEls[stepLetter].classList.add("active");
          traceEls[stepLetter].classList.add("active");
        } else {
          nodeEls[stepLetter].classList.add("trail");
          traceEls[stepLetter].classList.add("trail");
        }
      }
    }
  }

  function updateReadout(code, statusText = "") {
    if (!code) {
      currentMorseDisplay.textContent = statusText || "SPACE";
      renderTape();
      return;
    }
    currentMorseDisplay.textContent = formatPrettyMorse(code);
    renderTape(code);
  }

  // ==========================================
  // 4. ANIMATED NODE PLAYBACK (CLICK OR PLAYER)
  // ==========================================
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function animateLetterOnBoard(letter, runId, { showLights = true } = {}) {
    const info = NODES[letter];
    if (!info) return;

    const unit = ditMs();
    let partial = "";

    for (let i = 0; i < info.code.length; i++) {
      if (runId !== playRunId) return;
      const sym = info.code[i];
      partial += sym;
      const dur = sym === "." ? unit : unit * 3;

      if (showLights) {
        highlightMorsePath(partial);
        updateReadout(partial);
      }
      playBeep(dur);
      await sleep(dur);

      if (runId !== playRunId) return;
      if (i < info.code.length - 1) {
        await sleep(unit);
      }
    }
  }

  async function handleNodeClick(letter) {
    // In Trainer "listen" submode, clicking a node submits the user's guess!
    if (currentMode === "trainer" && trainerSubmode === "listen") {
      submitListenGuess(letter);
      return;
    }

    stopTextPlayer();
    const myRun = ++playRunId;
    await animateLetterOnBoard(letter, myRun, { showLights: true });
  }

  // ==========================================
  // 5. TELEGRAPH KEYER & PADDLES ENGINE
  // ==========================================
  function activeBar() {
    return currentMode === "trainer" ? trainerBarFill : holdBarFill;
  }

  function cancelCommitTimer() {
    if (commitTimer) {
      clearTimeout(commitTimer);
      commitTimer = null;
    }
    if (commitRaf) {
      cancelAnimationFrame(commitRaf);
      commitRaf = null;
    }
  }

  function scheduleCommit() {
    cancelCommitTimer();
    const pauseMs = Math.max(650, ditMs() * 5.5);
    commitDeadline = performance.now() + pauseMs;

    commitTimer = setTimeout(() => {
      commitCurrentBuffer();
    }, pauseMs);
  }

  function pushMorseSymbol(symbol) {
    if (isPlayingText) stopTextPlayer();
    playRunId++;

    const dur = symbol === "." ? ditMs() : ditMs() * 3;
    morseBuffer += symbol;

    highlightMorsePath(morseBuffer);
    updateReadout(morseBuffer);

    if (currentMode === "trainer" && trainerSubmode === "send") {
      checkTrainerSendProgress();
      return;
    }

    if (!CODE_TO_LETTER[morseBuffer] && morseBuffer.length >= 4) {
      // Invalid 4+ code -> reset quickly
      cancelCommitTimer();
      setTimeout(() => {
        morseBuffer = "";
        clearBoardLights();
        updateReadout("");
      }, 420);
      return;
    }

    scheduleCommit();
    return dur;
  }

  function tapPaddle(symbol) {
    const dur = symbol === "." ? ditMs() : ditMs() * 3;
    playBeep(dur);
    pushMorseSymbol(symbol);
  }

  function commitCurrentBuffer() {
    cancelCommitTimer();
    if (!morseBuffer) return;

    const letter = CODE_TO_LETTER[morseBuffer];
    morseBuffer = "";

    if (currentMode === "keyer" && letter) {
      tapeText += letter;
      renderTape();
    }
    clearBoardLights();
    currentMorseDisplay.textContent = "SPACE";
  }

  function renderTape(liveCode = "") {
    const liveLetter = liveCode ? (CODE_TO_LETTER[liveCode] || "?") : "";
    if (!tapeText && !liveLetter) {
      decodedTape.innerHTML = '<span class="hud-placeholder">Нажмите Пробел…</span>';
      return;
    }
    const isDash = liveCode.endsWith("-");
    const safeTape = tapeText.replace(/</g, "&lt;");
    decodedTape.innerHTML = liveLetter
      ? `${safeTape}<span class="live-char ${isDash ? "is-dash" : ""}">${liveLetter}</span>`
      : safeTape;
  }

  // Straight key press-and-hold timing (Spacebar / PCB Touchpad)
  function dashThresholdMs() {
    return Math.max(150, ditMs() * 2.1);
  }

  function beginKeyHold() {
    if (isKeyHeld) return;
    if (currentMode === "trainer" && trainerSubmode === "listen") return;

    if (isPlayingText) stopTextPlayer();
    cancelCommitTimer();

    isKeyHeld = true;
    keyDownTime = performance.now();
    pcbCard.classList.add("key-pressed");
    pcbTouchPad.classList.add("pressed");
    pcbTouchPad.classList.remove("is-dash");

    const bar = activeBar();
    bar.classList.remove("is-dash");
    startTone(760);

    const thresh = dashThresholdMs();
    const maxScale = thresh / 0.38;

    const updateBar = () => {
      if (!isKeyHeld) return;
      const elapsed = performance.now() - keyDownTime;
      const pct = Math.min(100, (elapsed / maxScale) * 100);
      bar.style.width = `${pct}%`;

      const isDashNow = elapsed >= thresh;
      bar.classList.toggle("is-dash", isDashNow);
      pcbTouchPad.classList.toggle("is-dash", isDashNow);

      holdRaf = requestAnimationFrame(updateBar);
    };
    holdRaf = requestAnimationFrame(updateBar);
  }

  function endKeyHold() {
    if (!isKeyHeld) return;
    isKeyHeld = false;
    stopTone();
    pcbCard.classList.remove("key-pressed");
    pcbTouchPad.classList.remove("pressed", "is-dash");

    if (holdRaf) cancelAnimationFrame(holdRaf);
    const elapsed = performance.now() - keyDownTime;
    const bar = activeBar();
    setTimeout(() => {
      if (!isKeyHeld) {
        bar.style.width = "0%";
        bar.classList.remove("is-dash");
      }
    }, 140);

    const symbol = elapsed >= dashThresholdMs() ? "-" : ".";
    pushMorseSymbol(symbol);
  }

  // ==========================================
  // 6. TEXT-TO-MORSE PLAYER MODE
  // ==========================================
  function normalizeInputText(raw) {
    const upper = raw.toUpperCase();
    let out = "";
    for (const ch of upper) {
      if (NODES[ch]) {
        out += ch;
      } else if (RU_TO_LAT[ch]) {
        out += RU_TO_LAT[ch];
      } else if (ch === " ") {
        if (!out.endsWith(" ")) out += " ";
      }
    }
    return out.trim();
  }

  function renderPlayerStream(cleanText, activeIdx = -1) {
    playerStream.innerHTML = "";
    if (!cleanText) return;

    [...cleanText].forEach((ch, idx) => {
      if (ch === " ") {
        const sp = document.createElement("span");
        sp.className = "stream-space";
        playerStream.appendChild(sp);
        return;
      }
      const item = document.createElement("span");
      item.className = "stream-char";
      if (idx === activeIdx) item.classList.add("active");
      else if (activeIdx > idx) item.classList.add("done");

      item.textContent = ch;
      playerStream.appendChild(item);
    });
  }

  async function startTextPlayer() {
    const clean = normalizeInputText(playerInput.value);
    if (!clean) return;

    isPlayingText = true;
    const myRun = ++playRunId;
    btnPlayText.disabled = true;
    btnStopText.disabled = false;

    for (let i = 0; i < clean.length; i++) {
      if (myRun !== playRunId) break;
      const ch = clean[i];
      renderPlayerStream(clean, i);
      playerBarFill.style.width = `${((i + 1) / clean.length) * 100}%`;

      if (ch === " ") {
        clearBoardLights();
        await sleep(ditMs() * 5);
      } else {
        await animateLetterOnBoard(ch, myRun, { showLights: true });
        if (myRun !== playRunId) break;
        await sleep(ditMs() * 3);
      }
    }

    if (myRun === playRunId) {
      renderPlayerStream(clean, clean.length);
      clearBoardLights();
      isPlayingText = false;
      btnPlayText.disabled = false;
      btnStopText.disabled = true;
      setTimeout(() => {
        if (!isPlayingText) playerBarFill.style.width = "0%";
      }, 600);
    }
  }

  function stopTextPlayer() {
    playRunId++;
    isPlayingText = false;
    stopTone();
    btnPlayText.disabled = false;
    btnStopText.disabled = true;
  }

  // ==========================================
  // 7. INTERACTIVE TRAINER / QUIZ MODE
  // ==========================================
  function pickNextTrainerLetter() {
    const letters = Object.keys(NODES);
    let next = targetLetter;
    while (next === targetLetter) {
      next = letters[Math.floor(Math.random() * letters.length)];
    }
    targetLetter = next;
    morseBuffer = "";
    clearBoardLights();
    updateReadout("");
    trainerFeedback.textContent = "";
    trainerFeedback.className = "trainer-feedback";

    renderTrainerPrompt();

    if (trainerSubmode === "listen") {
      const myRun = ++playRunId;
      setTimeout(() => {
        animateLetterOnBoard(targetLetter, myRun, { showLights: false });
      }, 220);
    }
  }

  function renderTrainerPrompt() {
    const info = NODES[targetLetter];
    if (trainerSubmode === "send") {
      trainerTarget.textContent = targetLetter;
      trainerHint.textContent = showHint ? formatPrettyMorse(info.code) : "•••";
    } else {
      trainerTarget.textContent = "?";
      trainerHint.textContent = showHint ? `${info.code.length} симв.` : "";
    }
  }

  function checkTrainerSendProgress() {
    const goalCode = NODES[targetLetter].code;

    if (morseBuffer === goalCode) {
      streak++;
      score++;
      updateTrainerStats();
      trainerFeedback.textContent = `Отлично! ${targetLetter} (${formatPrettyMorse(goalCode)})`;
      trainerFeedback.className = "trainer-feedback ok";
      morseBuffer = "";
      setTimeout(pickNextTrainerLetter, 850);
      return;
    }

    if (!goalCode.startsWith(morseBuffer)) {
      streak = 0;
      updateTrainerStats();
      trainerFeedback.textContent = `Ошибка в пути — попробуйте «${targetLetter}» сначала`;
      trainerFeedback.className = "trainer-feedback err";
      playBeep(160, 240);
      setTimeout(() => {
        morseBuffer = "";
        clearBoardLights();
        updateReadout("");
      }, 450);
    }
  }

  function submitListenGuess(guessedLetter) {
    if (guessedLetter === targetLetter) {
      streak++;
      score++;
      updateTrainerStats();
      highlightMorsePath(NODES[targetLetter].code);
      updateReadout(NODES[targetLetter].code);
      trainerTarget.textContent = targetLetter;
      trainerFeedback.textContent = `Верно! Это была буква ${targetLetter}`;
      trainerFeedback.className = "trainer-feedback ok";
      playBeep(120, 780);
      setTimeout(pickNextTrainerLetter, 1000);
    } else {
      streak = 0;
      updateTrainerStats();
      nodeEls[guessedLetter].classList.add("error");
      trainerFeedback.textContent = `Не ${guessedLetter} — послушайте ещё раз и выберите узел на плате`;
      trainerFeedback.className = "trainer-feedback err";
      playBeep(170, 240);
      setTimeout(() => nodeEls[guessedLetter].classList.remove("error"), 500);
    }
  }

  function updateTrainerStats() {
    statStreak.textContent = String(streak);
  }

  // ==========================================
  // 8. EVENT LISTENERS & KEYBOARD BINDINGS
  // ==========================================
  function bindEvents() {
    // Mode switching
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        stopTextPlayer();
        cancelCommitTimer();
        morseBuffer = "";
        clearBoardLights();
        updateReadout("");

        currentMode = tab.dataset.mode;
        document.querySelectorAll(".mode-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".hud-mode").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `panel-${currentMode}`);
        });

        if (currentMode === "player") {
          renderPlayerStream(normalizeInputText(playerInput.value));
        } else if (currentMode === "trainer") {
          renderTrainerPrompt();
          if (trainerSubmode === "listen") {
            const myRun = ++playRunId;
            animateLetterOnBoard(targetLetter, myRun, { showLights: false });
          }
        }
      });
    });

    // WPM Speed
    wpmSlider.addEventListener("input", () => {
      wpm = Number(wpmSlider.value);
      wpmValue.textContent = String(wpm);
    });

    // Mute Toggle
    soundToggle.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundToggle.classList.toggle("muted", !soundEnabled);
      soundToggle.setAttribute("aria-pressed", String(soundEnabled));
      soundWaves.style.display = soundEnabled ? "" : "none";
      if (!soundEnabled) stopTone();
    });

    // PCB Physical Touchpad Key
    pcbTouchPad.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      pcbTouchPad.setPointerCapture(e.pointerId);
      beginKeyHold();
    });
    pcbTouchPad.addEventListener("pointerup", () => endKeyHold());
    pcbTouchPad.addEventListener("pointercancel", () => endKeyHold());

    // Tape controls
    btnCopyTape.addEventListener("click", async () => {
      if (!tapeText) return;
      try {
        await navigator.clipboard.writeText(tapeText);
        btnCopyTape.textContent = "✓";
        setTimeout(() => (btnCopyTape.textContent = "Копировать"), 1200);
      } catch (_) {}
    });

    btnClearTape.addEventListener("click", () => {
      cancelCommitTimer();
      morseBuffer = "";
      tapeText = "";
      clearBoardLights();
      updateReadout("");
    });

    // Text Player controls
    playerInput.addEventListener("input", () => {
      if (!isPlayingText) {
        renderPlayerStream(normalizeInputText(playerInput.value));
      }
    });

    btnPlayText.addEventListener("click", startTextPlayer);
    btnStopText.addEventListener("click", stopTextPlayer);

    // Trainer controls
    document.querySelectorAll(".submode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".submode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        trainerSubmode = btn.dataset.submode;
        pickNextTrainerLetter();
      });
    });

    btnReplayPrompt.addEventListener("click", () => {
      const myRun = ++playRunId;
      animateLetterOnBoard(targetLetter, myRun, {
        showLights: trainerSubmode === "send"
      });
    });

    btnToggleHint.addEventListener("click", () => {
      showHint = !showHint;
      renderTrainerPrompt();
    });

    btnSkipPrompt.addEventListener("click", pickNextTrainerLetter);

    // Global Keyboard shortcuts (Space = Straight Key, . = Dot, - = Dash, Backspace = Delete)
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
        if (e.key === "Enter" && e.target === playerInput) {
          e.preventDefault();
          startTextPlayer();
        }
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) beginKeyHold();
      } else if (e.key === "." || e.key === "ю" || e.key === "Ю") {
        e.preventDefault();
        if (!e.repeat) tapPaddle(".");
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        if (!e.repeat) tapPaddle("-");
      } else if (e.key === "Enter") {
        commitCurrentBuffer();
      } else if (e.key === "Backspace") {
        cancelCommitTimer();
        if (morseBuffer) {
          morseBuffer = morseBuffer.slice(0, -1);
          highlightMorsePath(morseBuffer);
          updateReadout(morseBuffer);
        } else if (currentMode === "keyer" && tapeText) {
          tapeText = tapeText.slice(0, -1);
          renderTape();
        }
      } else if (/^[a-zA-Z]$/.test(e.key) && currentMode === "keyer" && !e.ctrlKey && !e.metaKey) {
        // Typing any letter A-Z previews its path on the PCB!
        const ch = e.key.toUpperCase();
        handleNodeClick(ch);
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        endKeyHold();
      }
    });
  }

  // ==========================================
  // INIT: Light up 'E' initially just like the photo!
  // ==========================================
  buildBoard();
  bindEvents();
  highlightMorsePath(".");
  updateReadout(".", "E (•) — нажмите на любую букву или Пробел");
})();
