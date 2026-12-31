const CONFIG = {
  friendName: "Hira Rajput",
  eyebrow: "A NEW YEAR SURPRISE FOR HIRA RAJPUT",
  introHeading: "A New Year, A Beautiful Beginning",
  introSub1: "A new year is here, and I wanted its first moments to feel special...",
  introSub2: "Because having you in my life makes every year more meaningful.",
  startBtnText: "Step Into 2027 →",
  catImage: "./assets/cat.png",

  curtainBtnText: "Open Your New Year Surprise",
  midnightTitle: "Our New Chapter Begins At Midnight",
  midnightWishText: "12:00 AM • 2027 ✨",
  midnightDoneLabel: "Welcome, 1st January 2027",
  midnightDoneSub: "A new year, and a heartfelt wish for you. ❤️",

  balloons: [
    { label: "Wish", color1: "#d6b46a", color2: "#8f7138", wish: "May Allah protect your peace, bless your path, and keep your heart content. Ameen. ❤️" },
    { label: "Hope", color1: "#f1dfad", color2: "#b9954f", wish: "May every sincere dream find its way to you, one beautiful step at a time. ✨" },
    { label: "Joy", color1: "#d6b46a", color2: "#8f7138", wish: "May your days be full of genuine smiles, kind people, and moments worth remembering. 🤍" },
    { label: "Blessing", color1: "#f1dfad", color2: "#b9954f", wish: "May Allah grant you health, strength, success, and endless barakah in the year ahead. Ameen. 🥰" }
  ],
  memories: [
    { src: "./photo1.jpg", caption: "Kuch lamhe chhote hotay hain, lekin dil mein hamesha rehte hain." },
    { src: "./photo2.jpg", caption: "Tumhari muskurahat aam din ko bhi yaadgaar bana deti hai." },
    { src: "./photo3.jpg", caption: "Har achhi yaad, naye saal ke liye ek khoobsurat umeed." },
    { src: "./photo4.jpg", caption: "Dua hai aane wale saal mein aise aur bohot se lamhe milen." }
  ],
  letterTitle: "To Hira, With All My Heart ❤️",
  letterBody:
  "Hira, naye saal ke is pehle safhay par main bas itna kehna chahta hoon ke tum meri zindagi mein bohot khaas ho. Tumhari maujoodgi ne kai aam lamhon ko bhi khoobsurat yaad bana diya hai. Main dua karta hoon ke 2027 tumhare liye sukoon, sehat, kamyabi aur woh khushiyan laaye jin ki tum dil se haqdar ho. Jab raaste mushkil hon, tumhein apni himmat yaad rahe; jab din khoobsurat hon, tum unhein poore dil se jee sako. Main chahta hoon ke aane wala har saal tumhare liye umeed aur roshni lekar aaye. Thank you for being you. Happy New Year, Meri Cute Mano 😘😘😘",
  letterSign: "With heartfelt duas and affection,\nUsman Rajput ✨",

  gameHeading: "A Little Memory Challenge for You ✨",
  gameSymbols: ["🌙", "✨", "🎆", "💛", "🌟", "🥰"],

  tttHeading: "A Little Game: Heart vs X ✨"
};

const screens = [...document.querySelectorAll(".screen")];
const stepStrip = document.getElementById("stepStrip");
const bgMusic = document.getElementById("bgMusic");
const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioLabel = document.getElementById("audioLabel");

let currentStep = 0;
let maxUnlockedStep = 0;
let poppedCount = 0;
let photoIndex = 0;
let viewedPhotos = new Set([0]);
let letterOpenedOnce = false;
let game5Done = false;
let game6Done = false;

// Gate buttons for every step
const toCandleBtn = document.getElementById("toCandleBtn");
const toMemoriesBtn = document.getElementById("toMemoriesBtn");
const toLetterBtn = document.getElementById("toLetterBtn");
const toGame5Btn = document.getElementById("toGame5Btn");
const toGame6Btn = document.getElementById("toGame6Btn");
const toFinalBtn = document.getElementById("toFinalBtn");
const photoGateHint = document.getElementById("photoGateHint");

// Hydrate text
document.getElementById("openCurtainBtn").textContent = CONFIG.curtainBtnText;
document.getElementById("midnightTitle").textContent = CONFIG.midnightTitle;
document.getElementById("midnightClockText").textContent = CONFIG.midnightWishText;
document.getElementById("eyebrowText").textContent = CONFIG.eyebrow;
document.getElementById("introHeading").textContent = CONFIG.introHeading;
document.getElementById("introSub1").textContent = CONFIG.introSub1;
document.getElementById("introSub2").textContent = CONFIG.introSub2;
document.getElementById("startBtn").textContent = CONFIG.startBtnText;
document.getElementById("letterTitle").textContent = CONFIG.letterTitle;
document.getElementById("letterBody").textContent = CONFIG.letterBody;
document.getElementById("letterSign").textContent = CONFIG.letterSign;
document.getElementById("gameHeading").textContent = CONFIG.gameHeading;
document.getElementById("tttHeading").textContent = CONFIG.tttHeading;

// Curtain + Midnight Clock + Rose petals
const curtainOverlay = document.getElementById("curtainOverlay");
const openCurtainBtn = document.getElementById("openCurtainBtn");
const minuteHand = document.getElementById("minuteHand");
const hourHand = document.getElementById("hourHand");
const midnightClockText = document.getElementById("midnightClockText");
const midnightSub = document.getElementById("midnightSub");
const enterSiteBtn = document.getElementById("enterSiteBtn");
let clockTimer = null;

function closeCurtainOverlay() {
  clearTimeout(clockTimer);
  curtainOverlay.classList.add("done");
}

openCurtainBtn.addEventListener("click", async () => {
  await toggleMusic(true);
  document.body.classList.add("petals-active");
  curtainOverlay.classList.add("opened");

  clockTimer = setTimeout(() => {
    curtainOverlay.classList.add("show-clock");
    requestAnimationFrame(() => {
      minuteHand.style.transform = "translateX(-50%) rotate(360deg)";
      hourHand.style.transform = "translateX(-50%) rotate(360deg)";
    });
    clockTimer = setTimeout(() => {
      midnightClockText.textContent = CONFIG.midnightDoneLabel;
      midnightSub.textContent = CONFIG.midnightDoneSub;
    }, 1350);
  }, 420);
});

enterSiteBtn.addEventListener("click", closeCurtainOverlay);

// Optional cat image
const catBadge = document.querySelector(".cat-badge");
const catBadgeImg = document.getElementById("catBadgeImg");
catBadgeImg.onload = () => catBadge.classList.add("has-img");
catBadgeImg.onerror = () => catBadge.classList.remove("has-img");
catBadgeImg.src = CONFIG.catImage;

// Step pills (only allow jumping to already unlocked steps)
const stepPills = screens.map((_, idx) => {
  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "step-pill";
  pill.textContent = String(idx).padStart(2, "0");
  pill.addEventListener("click", () => {
    if (idx <= maxUnlockedStep) goToStep(idx);
  });
  stepStrip.appendChild(pill);
  return pill;
});

function goToStep(step) {
  currentStep = Math.max(0, Math.min(screens.length - 1, step));
  if (currentStep > maxUnlockedStep) maxUnlockedStep = currentStep;
  screens.forEach((s, i) => s.classList.toggle("active", i === currentStep));
  stepPills.forEach((p, i) => p.classList.toggle("active", i === currentStep));
}
goToStep(0);

// Audio
function syncAudioUI() {
  const playing = bgMusic && !bgMusic.paused;
  audioToggleBtn.classList.toggle("playing", playing);
  audioLabel.textContent = playing ? "Music playing" : "Music paused";
}

if (bgMusic) {
  bgMusic.addEventListener("error", () => {
    audioLabel.textContent = "music.mp3 not found in ./assets/";
  });
  bgMusic.addEventListener("play", syncAudioUI);
  bgMusic.addEventListener("pause", syncAudioUI);
}

async function toggleMusic(forcePlay = false) {
  if (!bgMusic) return;
  try {
    if (forcePlay || bgMusic.paused) await bgMusic.play();
    else bgMusic.pause();
  } catch (_) {
    audioLabel.textContent = "Tap music button or check ./assets/music.mp3";
  }
  syncAudioUI();
}

document.getElementById("startBtn").addEventListener("click", async () => {
  await toggleMusic(true);
  goToStep(1);
});
audioToggleBtn.addEventListener("click", () => toggleMusic(false));

// 01: Responsive SVG Heart Balloons
const balloonGrid = document.getElementById("balloonGrid");
const balloonStatus = document.getElementById("balloonStatus");

CONFIG.balloons.forEach((item, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "balloon";
  btn.innerHTML = `
    <span class="balloon-heart-wrap">
      <svg class="balloon-heart-svg" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <radialGradient id="hg${idx}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${item.color1}" />
            <stop offset="100%" stop-color="${item.color2}" />
          </radialGradient>
        </defs>
        <path d="M60 109 C60 109 10 73 10 38 C10 20 24 10 39 10 C49 10 56 15 60 23 C64 15 71 10 81 10 C96 10 110 20 110 38 C110 73 60 109 60 109 Z" fill="url(#hg${idx})" />
      </svg>
      <span class="balloon-label">${item.label}</span>
    </span>
    <span class="balloon-string" aria-hidden="true"></span>
  `;

  btn.addEventListener("click", () => {
    if (btn.classList.contains("popped")) return;
    btn.classList.add("popped");
    btn.querySelector(".balloon-label").textContent = item.wish;
    poppedCount += 1;
    balloonStatus.textContent = `${poppedCount} / ${CONFIG.balloons.length} popped`;
    if (poppedCount === CONFIG.balloons.length) toCandleBtn.disabled = false;
  });

  balloonGrid.appendChild(btn);
});

// 02: Candle
const flame = document.getElementById("flame");
const wishMsg = document.getElementById("wishMsg");

document.getElementById("blowBtn").addEventListener("click", () => {
  flame.classList.add("out");
  wishMsg.textContent = "Wish lock ho gayi ✨ Ab next par click karein.";
  toMemoriesBtn.disabled = false;
});

// 03: Memories with extension fallback + must view all 4 photos
const memoryImg = document.getElementById("memoryImg");
const memoryCaption = document.getElementById("memoryCaption");
const photoCounter = document.getElementById("photoCounter");

function updatePhotoGate() {
  const allSeen = viewedPhotos.size >= CONFIG.memories.length;
  toLetterBtn.disabled = !allSeen;
  photoGateHint.textContent = allSeen
    ? "Sabhi 4 photos dekh li hain — ab Read Letter unlock hai."
    : `Sabhi 4 photos dekhein (${viewedPhotos.size}/${CONFIG.memories.length} seen).`;
}

function setImageWithFallback(baseSrc, captionText) {
  const cleanBase = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const candidates = [baseSrc, `${cleanBase}.png`, `${cleanBase}.jpeg`, `${cleanBase}.webp`];
  let i = 0;

  memoryImg.onerror = () => {
    i += 1;
    if (i < candidates.length) {
      memoryImg.src = candidates[i];
    } else {
      memoryImg.onerror = null;
      memoryCaption.textContent = `Image missing: ${baseSrc} (./assets/ check karein)`;
    }
  };
  memoryImg.onload = () => {
    memoryCaption.textContent = captionText;
  };
  memoryImg.src = candidates[0];
}

function renderPhoto() {
  const item = CONFIG.memories[photoIndex];
  viewedPhotos.add(photoIndex);
  memoryCaption.textContent = item.caption;
  photoCounter.textContent = `${photoIndex + 1} / ${CONFIG.memories.length}`;
  setImageWithFallback(item.src, item.caption);
  updatePhotoGate();
}
renderPhoto();

document.getElementById("prevPhotoBtn").addEventListener("click", () => {
  photoIndex = (photoIndex - 1 + CONFIG.memories.length) % CONFIG.memories.length;
  renderPhoto();
});
document.getElementById("nextPhotoBtn").addEventListener("click", () => {
  photoIndex = (photoIndex + 1) % CONFIG.memories.length;
  renderPhoto();
});

// 04: Interactive Envelope -> Letter (unlocks Next after opening)
const envelopeStage = document.getElementById("envelopeStage");
const envelopeBtn = document.getElementById("envelopeBtn");
const letterCard = document.getElementById("letterCard");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");
let envelopeTimer = null;

function resetEnvelope() {
  clearTimeout(envelopeTimer);
  envelopeBtn.classList.remove("opening");
  envelopeStage.classList.remove("is-hidden");
  letterCard.classList.add("hidden-letter");
}

envelopeBtn.addEventListener("click", () => {
  if (envelopeBtn.classList.contains("opening")) return;
  envelopeBtn.classList.add("opening");
  envelopeTimer = setTimeout(() => {
    envelopeStage.classList.add("is-hidden");
    letterCard.classList.remove("hidden-letter");
    letterOpenedOnce = true;
    toGame5Btn.disabled = false;
  }, 520);
});

closeEnvelopeBtn.addEventListener("click", resetEnvelope);

// 05: Memory Game -> DUA -> unlocks Next
const gameBox = document.getElementById("gameBox");
const memoryGameGrid = document.getElementById("memoryGameGrid");
const gameStats = document.getElementById("gameStats");
const duaRevealCard = document.getElementById("duaRevealCard");
const restartGameBtn = document.getElementById("restartGameBtn");

let flippedCards = [];
let matchedPairs = 0;
let gameMoves = 0;
let lockBoard = false;
let gameRevealTimer = null;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initMemoryGame() {
  clearTimeout(gameRevealTimer);
  flippedCards = [];
  matchedPairs = 0;
  gameMoves = 0;
  lockBoard = false;
  gameBox.classList.remove("is-hidden");
  duaRevealCard.classList.add("hidden-letter");
  gameStats.textContent = `Moves: 0 • Pairs: 0/${CONFIG.gameSymbols.length}`;
  memoryGameGrid.innerHTML = "";

  const deck = shuffleArray([...CONFIG.gameSymbols, ...CONFIG.gameSymbols]);
  deck.forEach((symbol) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mem-card";
    card.dataset.symbol = symbol;
    card.textContent = "♡";

    card.addEventListener("click", () => {
      if (lockBoard || card.classList.contains("revealed") || card.classList.contains("matched")) return;
      card.classList.add("revealed");
      card.textContent = symbol;
      flippedCards.push(card);
      if (flippedCards.length < 2) return;

      gameMoves += 1;
      const [first, second] = flippedCards;
      flippedCards = [];

      if (first.dataset.symbol === second.dataset.symbol) {
        first.classList.add("matched");
        second.classList.add("matched");
        matchedPairs += 1;
        gameStats.textContent = `Moves: ${gameMoves} • Pairs: ${matchedPairs}/${CONFIG.gameSymbols.length}`;

        if (matchedPairs === CONFIG.gameSymbols.length) {
          lockBoard = true;
          gameRevealTimer = setTimeout(() => {
            gameBox.classList.add("is-hidden");
            duaRevealCard.classList.remove("hidden-letter");
            game5Done = true;
            toGame6Btn.disabled = false;
          }, 550);
        }
      } else {
        lockBoard = true;
        gameStats.textContent = `Moves: ${gameMoves} • Pairs: ${matchedPairs}/${CONFIG.gameSymbols.length}`;
        setTimeout(() => {
          first.classList.remove("revealed");
          second.classList.remove("revealed");
          first.textContent = "♡";
          second.textContent = "♡";
          lockBoard = false;
        }, 650);
      }
    });

    memoryGameGrid.appendChild(card);
  });
}

restartGameBtn.addEventListener("click", initMemoryGame);
initMemoryGame();

// 06: Tic-Tac-Toe -> Reminder -> unlocks Final
const tttBox = document.getElementById("tttBox");
const tttGrid = document.getElementById("tttGrid");
const tttStatus = document.getElementById("tttStatus");
const reminderRevealCard = document.getElementById("reminderRevealCard");
const restartTttBtn = document.getElementById("restartTttBtn");

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let tttBoard = Array(9).fill("");
let tttOver = false;
let tttRevealTimer = null;

function checkTttWinner(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return { winner: board[a], line };
  }
  if (board.every(Boolean)) return { winner: "draw", line: [] };
  return null;
}

function revealReminderAfterGame() {
  clearTimeout(tttRevealTimer);
  tttRevealTimer = setTimeout(() => {
    tttBox.classList.add("is-hidden");
    reminderRevealCard.classList.remove("hidden-letter");
    game6Done = true;
    toFinalBtn.disabled = false;
  }, 850);
}

function renderTttBoard() {
  [...tttGrid.children].forEach((btn, idx) => {
    const val = tttBoard[idx];
    btn.textContent = val === "H" ? "❤️" : val === "X" ? "✕" : "";
    btn.disabled = Boolean(val) || tttOver;
  });
}

function botMoveTtt() {
  if (tttOver) return;
  const empty = tttBoard.map((v, i) => (v ? -1 : i)).filter((i) => i !== -1);
  if (!empty.length) return;
  tttBoard[empty[Math.floor(Math.random() * empty.length)]] = "X";
  renderTttBoard();

  const res = checkTttWinner(tttBoard);
  if (res) {
    tttOver = true;
    if (res.winner === "X") {
      res.line.forEach((i) => tttGrid.children[i].classList.add("win-cell"));
      tttStatus.textContent = "✕ won! Unlocking your reminder...";
    } else {
      tttStatus.textContent = "It's a tie! Unlocking your reminder...";
    }
    revealReminderAfterGame();
  } else {
    tttStatus.textContent = "Your turn (❤️)";
  }
}

function initTttGame() {
  clearTimeout(tttRevealTimer);
  tttBoard = Array(9).fill("");
  tttOver = false;
  tttBox.classList.remove("is-hidden");
  reminderRevealCard.classList.add("hidden-letter");
  tttStatus.textContent = "Your turn (❤️)";
  tttGrid.innerHTML = "";

  for (let i = 0; i < 9; i += 1) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "ttt-cell";
    cell.addEventListener("click", () => {
      if (tttOver || tttBoard[i]) return;
      tttBoard[i] = "H";
      renderTttBoard();

      const res = checkTttWinner(tttBoard);
      if (res) {
        tttOver = true;
        if (res.winner === "H") {
          res.line.forEach((idx) => tttGrid.children[idx].classList.add("win-cell"));
          tttStatus.textContent = "❤️ won! Unlocking your reminder...";
        } else {
          tttStatus.textContent = "It's a tie! Unlocking your reminder...";
        }
        revealReminderAfterGame();
        return;
      }

      tttStatus.textContent = "✕ thinking...";
      setTimeout(botMoveTtt, 320);
    });
    tttGrid.appendChild(cell);
  }
}

restartTttBtn.addEventListener("click", initTttGame);
initTttGame();

// Navigation
document.querySelectorAll(".prev-btn").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(currentStep - 1));
});
document.querySelectorAll(".next-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!btn.disabled) goToStep(currentStep + 1);
  });
});

// Replay
document.getElementById("replayBtn").addEventListener("click", () => {
  poppedCount = 0;
  photoIndex = 0;
  viewedPhotos = new Set([0]);
  letterOpenedOnce = false;
  game5Done = false;
  game6Done = false;
  maxUnlockedStep = 0;

  flame.classList.remove("out");
  wishMsg.textContent = "";
  toCandleBtn.disabled = true;
  toMemoriesBtn.disabled = true;
  toLetterBtn.disabled = true;
  toGame5Btn.disabled = true;
  toGame6Btn.disabled = true;
  toFinalBtn.disabled = true;

  balloonStatus.textContent = `0 / ${CONFIG.balloons.length} popped`;
  [...balloonGrid.children].forEach((btn) => {
    btn.classList.remove("popped");
    const lbl = btn.querySelector(".balloon-label");
    if (lbl) lbl.textContent = "Wish";
  });

  resetEnvelope();
  initMemoryGame();
  initTttGame();
  renderPhoto();

  clearTimeout(clockTimer);
  minuteHand.style.transform = "translateX(-50%) rotate(-90deg)";
  hourHand.style.transform = "translateX(-50%) rotate(-45deg)";
  midnightClockText.textContent = CONFIG.midnightWishText;
  midnightSub.textContent = "";
  document.body.classList.remove("petals-active");
  curtainOverlay.classList.remove("opened", "show-clock", "done");

  goToStep(0);
});

// Soft golden confetti petals across all pages
function initRosePetals() {
  const layer = document.getElementById("rosePetalsLayer");
  if (!layer) return;

  const PETAL_COUNT = 26;
  const tossWaves = [
    { startMin: 8, startMax: 36, driftMin: 40, driftMax: 150, delayOffset: 0 },
    { startMin: 35, startMax: 68, driftMin: -130, driftMax: 95, delayOffset: 1.6 },
    { startMin: 64, startMax: 94, driftMin: -165, driftMax: -35, delayOffset: 3.1 }
  ];

  layer.innerHTML = "";
  for (let i = 0; i < PETAL_COUNT; i += 1) {
    const wave = tossWaves[i % tossWaves.length];
    const petal = document.createElement("span");
    petal.className = "rose-petal";

    const startX = wave.startMin + Math.random() * (wave.startMax - wave.startMin);
    const driftX = wave.driftMin + Math.random() * (wave.driftMax - wave.driftMin);
    const size = 14 + Math.random() * 12;
    const duration = 6.5 + Math.random() * 4.5;
    const delay = wave.delayOffset + Math.random() * 3.8;
    const rotStart = -55 + Math.random() * 110;
    const peakOpacity = (0.72 + Math.random() * 0.24).toFixed(2);

    petal.style.setProperty("--start-x", `${startX.toFixed(1)}%`);
    petal.style.setProperty("--drift-x", `${driftX.toFixed(0)}px`);
    petal.style.setProperty("--size", `${size.toFixed(0)}px`);
    petal.style.setProperty("--duration", `${duration.toFixed(1)}s`);
    petal.style.setProperty("--delay", `${delay.toFixed(1)}s`);
    petal.style.setProperty("--rot-start", `${rotStart.toFixed(0)}deg`);
    petal.style.setProperty("--peak-opacity", peakOpacity);

    layer.appendChild(petal);
  }
}
initRosePetals();