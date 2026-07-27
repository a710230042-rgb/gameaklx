// Accounting Survivor: Mission Concept - Engine with Multi-Theme Switcher

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmPlaying = false;
    this.bgmTimer = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, type = 'sine', duration = 0.1, gainVal = 0.1) {
    if (this.muted) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch(e) {
      console.warn("Audio play error", e);
    }
  }

  playClick() {
    this.playTone(700, 'sine', 0.05, 0.08);
  }

  playTick() {
    this.playTone(1000, 'square', 0.04, 0.05);
  }

  playCorrect() {
    if (this.muted) return;
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 'triangle', 0.25, 0.15), i * 80);
    });
  }

  playWrong() {
    if (this.muted) return;
    this.init();
    this.playTone(200, 'sawtooth', 0.25, 0.15);
    setTimeout(() => this.playTone(150, 'sawtooth', 0.35, 0.15), 120);
  }

  playFanfare() {
    if (this.muted) return;
    this.init();
    const notes = [440, 554.37, 659.25, 880, 659.25, 880, 1108.73];
    notes.forEach((note, i) => {
      setTimeout(() => this.playTone(note, 'sine', 0.3, 0.15), i * 130);
    });
  }

  toggleBGM() {
    this.bgmPlaying = !this.bgmPlaying;
    if (this.bgmPlaying) {
      this.startSynthBGM();
    } else {
      clearInterval(this.bgmTimer);
    }
    return this.bgmPlaying;
  }

  startSynthBGM() {
    this.init();
    clearInterval(this.bgmTimer);
    const bassline = [110, 130.81, 146.83, 164.81];
    let idx = 0;
    this.bgmTimer = setInterval(() => {
      if (this.muted || !this.bgmPlaying) return;
      this.playTone(bassline[idx % bassline.length], 'sawtooth', 0.2, 0.03);
      idx++;
    }, 400);
  }
}

const audio = new AudioEngine();

// Master Game State
const gameState = {
  teams: [
    { id: 1, name: "Tim Debit", avatar: "📊", color: "#00f5d4", score: 0, combo: 0, cards: { swap: 1, steal: 1, pick: 1, skip: 1 } },
    { id: 2, name: "Tim Kredit", avatar: "💳", color: "#ffbe0b", score: 0, combo: 0, cards: { swap: 1, steal: 1, pick: 1, skip: 1 } },
    { id: 3, name: "Tim Neraca", avatar: "⚖️", color: "#02b3e4", score: 0, combo: 0, cards: { swap: 1, steal: 1, pick: 1, skip: 1 } },
    { id: 4, name: "Tim Jurnal", avatar: "📖", color: "#8338ec", score: 0, combo: 0, cards: { swap: 1, steal: 1, pick: 1, skip: 1 } },
    { id: 5, name: "Tim Kas", avatar: "💰", color: "#ff2a85", score: 0, combo: 0, cards: { swap: 1, steal: 1, pick: 1, skip: 1 } },
    { id: 6, name: "Tim Audit", avatar: "🔍", color: "#38ef7d", score: 0, combo: 0, cards: { swap: 1, steal: 1, pick: 1, skip: 1 } }
  ],
  currentTeamIndex: 0,
  answeredQuestions: new Set(),
  currentQuestion: null,
  timerInterval: null,
  timeLeft: 20,
  masterTimeLeft: 3600,
  masterTimerInterval: null,
  activeDoublePoints: false,
  wheelSpinning: false,
  wheelAngle: 0
};

// UI Initialization
document.addEventListener('DOMContentLoaded', () => {
  initBackgroundCanvas();
  renderTeamSetup();
  renderLeaderboardTicker();
  renderQuestionGrid();
  setupEventListeners();
  initWheelCanvas();
  startMasterTimer();
});

// Theme Switcher Function
function changeTheme(themeName) {
  document.documentElement.setAttribute('data-theme', themeName);
  audio.playClick();
}

// Background Floating Accounting Elements Canvas
function initBackgroundCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const symbols = ['💲', '📊', '⚖️', '💳', '💰', '👑', '✨', '📑'];
  const particles = Array.from({ length: 30 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    symbol: symbols[Math.floor(Math.random() * symbols.length)],
    size: Math.random() * 20 + 16,
    speedY: - (Math.random() * 0.8 + 0.3),
    opacity: Math.random() * 0.4 + 0.1
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.speedY;
      if (p.y < -50) {
        p.y = canvas.height + 50;
        p.x = Math.random() * canvas.width;
      }
      ctx.globalAlpha = p.opacity;
      ctx.font = `${p.size}px sans-serif`;
      ctx.fillText(p.symbol, p.x, p.y);
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }
  animate();
}

// Setup Teams Rendering
function renderTeamSetup() {
  const container = document.getElementById('teamSetupGrid');
  if (!container) return;

  container.innerHTML = gameState.teams.map((t, idx) => `
    <div class="team-setup-card">
      <div class="team-header-row">
        <div class="team-avatar-select">${t.avatar}</div>
        <input type="text" class="form-input team-name-input" data-index="${idx}" value="${t.name}" placeholder="Nama Tim">
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.team-name-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const index = parseInt(e.target.dataset.index);
      gameState.teams[index].name = e.target.value || `Tim ${index + 1}`;
      renderLeaderboardTicker();
    });
  });
}

// Live Leaderboard Ticker
function renderLeaderboardTicker() {
  const container = document.getElementById('leaderboardTicker');
  if (!container) return;

  container.innerHTML = gameState.teams.map((t, idx) => `
    <div class="team-badge-score ${idx === gameState.currentTeamIndex ? 'active-turn' : ''}">
      <span style="font-size:1.5rem;">${t.avatar}</span>
      <div>
        <div style="font-weight:800; font-size:0.9rem;">
          ${t.name}
          ${t.combo > 1 ? `<span class="combo-badge">🔥 ${t.combo}x</span>` : ''}
        </div>
        <div class="score-num">${t.score} <span style="font-size:0.75rem; color:var(--text-muted);">PTS</span></div>
      </div>
    </div>
  `).join('');
}

// Master Timer
function startMasterTimer() {
  clearInterval(gameState.masterTimerInterval);
  gameState.masterTimerInterval = setInterval(() => {
    if (gameState.masterTimeLeft > 0) {
      gameState.masterTimeLeft--;
      const mins = Math.floor(gameState.masterTimeLeft / 60);
      const secs = gameState.masterTimeLeft % 60;
      const el = document.getElementById('masterTimerText');
      if (el) {
        el.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
    }
  }, 1000);
}

// Question Grid Render
function renderQuestionGrid() {
  ['level1', 'level2', 'level3'].forEach((lvlKey, lvlIdx) => {
    const gridEl = document.getElementById(`grid-${lvlKey}`);
    if (!gridEl) return;

    const questions = GAME_QUESTIONS[lvlKey];
    gridEl.innerHTML = questions.map((q) => {
      const isAnswered = gameState.answeredQuestions.has(q.id);
      const pts = (lvlIdx + 1) * 10;
      return `
        <div class="q-tile ${isAnswered ? 'answered' : ''}" onclick="openQuestion('${lvlKey}', '${q.id}')">
          <div class="code">${q.id}</div>
          <div class="pts">+${pts} PTS</div>
        </div>
      `;
    }).join('');
  });
}

// Open Question Modal
function openQuestion(levelKey, qId) {
  if (gameState.answeredQuestions.has(qId)) return;
  audio.playClick();

  const q = GAME_QUESTIONS[levelKey].find(item => item.id === qId);
  if (!q) return;

  gameState.currentQuestion = { ...q, levelKey };
  gameState.timeLeft = 20;

  const currentTeam = gameState.teams[gameState.currentTeamIndex];

  document.getElementById('qModalTitle').textContent = `[${q.id}] ${q.topic}`;
  document.getElementById('qModalTurnTag').textContent = `Giliran: ${currentTeam.avatar} ${currentTeam.name} ${currentTeam.combo > 1 ? `(Combo 🔥 ${currentTeam.combo}x)` : ''}`;
  document.getElementById('qModalText').textContent = q.question;

  const optionsContainer = document.getElementById('qModalOptions');
  optionsContainer.innerHTML = q.options.map((opt, idx) => `
    <button class="option-btn" onclick="submitAnswer(${idx})">
      <span class="opt-prefix">${String.fromCharCode(65 + idx)}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  document.getElementById('qModalExplanation').style.display = 'none';
  document.getElementById('qModalExplanation').textContent = '';

  const cardsBar = document.getElementById('strategyCardsBar');
  cardsBar.innerHTML = `
    <button class="card-btn" onclick="useCard('swap')" ${currentTeam.cards.swap <= 0 ? 'disabled' : ''}>🃏 Tukar Soal (${currentTeam.cards.swap})</button>
    <button class="card-btn" onclick="useCard('steal')" ${currentTeam.cards.steal <= 0 ? 'disabled' : ''}>🥷 Curi Poin (${currentTeam.cards.steal})</button>
    <button class="card-btn" onclick="useCard('pick')" ${currentTeam.cards.pick <= 0 ? 'disabled' : ''}>🎯 Pilih Lawan (${currentTeam.cards.pick})</button>
    <button class="card-btn" onclick="useCard('skip')" ${currentTeam.cards.skip <= 0 ? 'disabled' : ''}>⏭️ Skip Soal (${currentTeam.cards.skip})</button>
  `;

  document.getElementById('questionModal').classList.add('active');
  startQuestionTimer();
}

function startQuestionTimer() {
  clearInterval(gameState.timerInterval);
  updateTimerUI();

  gameState.timerInterval = setInterval(() => {
    gameState.timeLeft--;
    updateTimerUI();

    if (gameState.timeLeft <= 5 && gameState.timeLeft > 0) {
      audio.playTick();
    }

    if (gameState.timeLeft <= 0) {
      clearInterval(gameState.timerInterval);
      audio.playWrong();
      gameState.teams[gameState.currentTeamIndex].combo = 0;
      alert("⏱️ WAKTU HABIS! Giliran beralih ke tim berikutnya.");
      closeModal('questionModal');
      nextTurn();
    }
  }, 1000);
}

function updateTimerUI() {
  const valEl = document.getElementById('timerVal');
  const gaugeEl = document.getElementById('timerGauge');
  if (!valEl || !gaugeEl) return;

  valEl.textContent = gameState.timeLeft;
  const pct = (gameState.timeLeft / 20) * 100;
  gaugeEl.style.background = `conic-gradient(var(--neon-pink) ${pct}%, transparent 0)`;
}

function submitAnswer(selectedIndex) {
  clearInterval(gameState.timerInterval);
  const q = gameState.currentQuestion;
  if (!q) return;

  const buttons = document.querySelectorAll('#qModalOptions .option-btn');
  buttons.forEach(btn => btn.style.pointerEvents = 'none');

  const isCorrect = (selectedIndex === q.correctIndex);
  buttons[selectedIndex].classList.add(isCorrect ? 'correct' : 'wrong');

  const team = gameState.teams[gameState.currentTeamIndex];

  if (!isCorrect) {
    buttons[q.correctIndex].classList.add('correct');
    audio.playWrong();
    team.combo = 0;
  } else {
    audio.playCorrect();
    team.combo++;

    const basePts = (q.levelKey === 'level1' ? 10 : (q.levelKey === 'level2' ? 20 : 30));
    const comboMultiplier = team.combo >= 3 ? 2 : (team.combo === 2 ? 1.5 : 1);
    let finalPts = Math.round(basePts * comboMultiplier);

    if (gameState.activeDoublePoints) {
      finalPts *= 2;
      gameState.activeDoublePoints = false;
    }

    team.score += finalPts;
  }

  const expEl = document.getElementById('qModalExplanation');
  expEl.style.display = 'block';
  expEl.innerHTML = `<strong>Pembahasan:</strong> ${q.explanation}`;

  gameState.answeredQuestions.add(q.id);
  renderQuestionGrid();
  renderLeaderboardTicker();

  setTimeout(() => {
    closeModal('questionModal');
    if (isCorrect) {
      openSpinWheelPrompt();
    } else {
      nextTurn();
    }
  }, 2800);
}

function useCard(type) {
  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  if (currentTeam.cards[type] <= 0) return;

  audio.playClick();
  currentTeam.cards[type]--;

  if (type === 'skip') {
    alert("⏭️ Kartu SKIP digunakan! Soal ini dilewati tanpa penalti.");
    closeModal('questionModal');
    nextTurn();
  } else if (type === 'swap') {
    alert("🃏 Kartu TUKAR SOAL digunakan!");
    const q = gameState.currentQuestion;
    q.question = `[VARIASI TUKAR] ${q.question}`;
    document.getElementById('qModalText').textContent = q.question;
    gameState.timeLeft = 20;
  } else if (type === 'steal') {
    alert("🥷 Kartu CURI POIN aktif! Mendapatkan +10 Poin dari lawan!");
    currentTeam.score += 10;
    renderLeaderboardTicker();
  } else if (type === 'pick') {
    const targetIdx = prompt("🎯 Masukkan nomor tim (1-6) yang ingin kamu lempar soal ini:");
    const idx = parseInt(targetIdx) - 1;
    if (idx >= 0 && idx < gameState.teams.length) {
      gameState.currentTeamIndex = idx;
      renderLeaderboardTicker();
      alert(`Giliran telah dilempar ke ${gameState.teams[idx].name}!`);
    }
  }

  openQuestion(gameState.currentQuestion.levelKey, gameState.currentQuestion.id);
}

function nextTurn() {
  gameState.currentTeamIndex = (gameState.currentTeamIndex + 1) % gameState.teams.length;
  renderLeaderboardTicker();
}

function openSpinWheelPrompt() {
  if (confirm("🎡 Selamat atas jawaban benar! Apakah tim ingin memutar Roda Keberuntungan (Spin Wheel)?")) {
    document.getElementById('spinWheelModal').classList.add('active');
    drawWheel();
  } else {
    nextTurn();
  }
}

function initWheelCanvas() {
  drawWheel();
}

function drawWheel() {
  const canvas = document.getElementById('wheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = width / 2 - 12;
  const sliceAngle = (2 * Math.PI) / SPIN_WHEEL_SLICES.length;

  ctx.clearRect(0, 0, width, height);

  SPIN_WHEEL_SLICES.forEach((slice, i) => {
    const start = gameState.wheelAngle + i * sliceAngle;
    const end = start + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, start, end);
    ctx.fillStyle = slice.color;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#04131a';
    ctx.stroke();

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(start + sliceAngle / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px Outfit, sans-serif";
    ctx.shadowColor = "rgba(0,0,0,0.8)";
    ctx.shadowBlur = 6;
    ctx.fillText(slice.text, radius - 20, 6);
    ctx.restore();
  });
}

function spinWheel() {
  if (gameState.wheelSpinning) return;
  gameState.wheelSpinning = true;

  const spins = 6 + Math.random() * 6;
  const targetRotation = spins * 2 * Math.PI;
  const startAngle = gameState.wheelAngle;
  const duration = 4500;
  const startTime = performance.now();

  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 4);

    gameState.wheelAngle = startAngle + easeOut * targetRotation;
    drawWheel();
    audio.playTick();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      gameState.wheelSpinning = false;
      calculateWheelResult();
    }
  }

  requestAnimationFrame(animate);
}

function calculateWheelResult() {
  const sliceAngle = (2 * Math.PI) / SPIN_WHEEL_SLICES.length;
  const normalizedAngle = (2 * Math.PI - (gameState.wheelAngle % (2 * Math.PI))) % (2 * Math.PI);
  const adjustedAngle = (normalizedAngle + (3 * Math.PI / 2)) % (2 * Math.PI);
  const selectedIndex = Math.floor(adjustedAngle / sliceAngle) % SPIN_WHEEL_SLICES.length;

  const slice = SPIN_WHEEL_SLICES[selectedIndex];
  audio.playFanfare();

  const team = gameState.teams[gameState.currentTeamIndex];

  if (slice.type === 'add') {
    team.score += slice.value;
    alert(`🎉 HASIL SPIN WHEEL: ${slice.text}! +${slice.value} Poin untuk ${team.name}`);
  } else if (slice.type === 'multiply') {
    team.score *= 2;
    alert(`⚡ HASIL SPIN WHEEL: DOUBLE SCORE! Poin ${team.name} menjadi ${team.score}!`);
  } else if (slice.type === 'lose') {
    alert(`💔 HASIL SPIN WHEEL: Lose Turn!`);
  }

  renderLeaderboardTicker();
  closeModal('spinWheelModal');
  nextTurn();
}

function renderMysteryBoxes() {
  const container = document.getElementById('mysteryBoxesWrapper');
  if (!container) return;

  container.innerHTML = MYSTERY_BOX_ITEMS.map((item, idx) => `
    <div class="mystery-box-item" id="mbox-${idx}" onclick="openMysteryBox(${idx})">
      🎁
    </div>
  `).join('');
}

function openMysteryBox(index) {
  const boxEl = document.getElementById(`mbox-${index}`);
  if (boxEl.classList.contains('opened')) return;

  const item = MYSTERY_BOX_ITEMS[index];
  boxEl.classList.add('opened');
  boxEl.innerHTML = `${item.icon}<div style="font-size:0.85rem; text-align:center; font-weight:800; margin-top:5px; color:#fff;">${item.name}</div>`;

  audio.playCorrect();
  const currentTeam = gameState.teams[gameState.currentTeamIndex];

  if (item.type === 'bonus') {
    currentTeam.score += item.points;
  } else if (item.type === 'double') {
    gameState.activeDoublePoints = true;
  } else if (item.type === 'minus') {
    currentTeam.score = Math.max(0, currentTeam.score + item.points);
  } else if (item.type === 'steal') {
    currentTeam.score += 15;
  } else if (item.type === 'card') {
    currentTeam.cards.swap++;
  }

  alert(`📦 MYSTERY BOX REVEALED!\n\n${item.name}\n${item.desc}`);
  renderLeaderboardTicker();
  nextTurn();
}

function openFinalBoss() {
  audio.playFanfare();
  const fb = GAME_QUESTIONS.finalBoss;

  document.getElementById('bossTitle').textContent = fb.title;
  document.getElementById('bossScenario').textContent = fb.scenario;
  document.getElementById('bossQuestion').textContent = fb.question;
  document.getElementById('bossRubric').innerHTML = fb.rubricKey.map(r => `<li>${r}</li>`).join('');

  document.getElementById('finalBossModal').classList.add('active');
}

function awardBossPoints(points) {
  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  currentTeam.score += points;
  renderLeaderboardTicker();
  alert(`🏆 Tim ${currentTeam.name} memperoleh +${points} Poin dari Evaluasi Final Boss!`);
  closeModal('finalBossModal');
}

function awardTeacherBonus(type) {
  const teamIdx = prompt(`Pilih Tim (1-6) untuk menerima Penghargaan ${type === 'coop' ? 'Kerja Sama Terbaik (+20)' : 'Presentasi Terbaik (+20)'}:`);
  const idx = parseInt(teamIdx) - 1;
  if (idx >= 0 && idx < gameState.teams.length) {
    gameState.teams[idx].score += 20;
    renderLeaderboardTicker();
    audio.playFanfare();
    alert(`🌟 Tim ${gameState.teams[idx].name} dianugerahi +20 Poin atas ${type === 'coop' ? 'Kerja Sama Terbaik' : 'Presentasi Terbaik'}!`);
  }
}

function finishGame() {
  audio.playFanfare();
  const sorted = [...gameState.teams].sort((a, b) => b.score - a.score);

  document.getElementById('rank1Name').textContent = sorted[0].name;
  document.getElementById('rank1Score').textContent = `${sorted[0].score} PTS`;

  document.getElementById('rank2Name').textContent = sorted[1].name;
  document.getElementById('rank2Score').textContent = `${sorted[1].score} PTS`;

  document.getElementById('rank3Name').textContent = sorted[2].name;
  document.getElementById('rank3Score').textContent = `${sorted[2].score} PTS`;

  switchScreen('podiumScreen');
  launchConfetti();
}

function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 150 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    color: ['#00f5d4', '#ffbe0b', '#02b3e4', '#8338ec', '#ff2a85'][Math.floor(Math.random() * 5)],
    size: Math.random() * 10 + 4,
    speedY: Math.random() * 4 + 2,
    speedX: Math.random() * 3 - 1.5
  }));

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    requestAnimationFrame(render);
  }
  render();
}

function switchScreen(screenId) {
  document.querySelectorAll('.screen-panel').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');

  if (screenId === 'gameScreen') {
    renderMysteryBoxes();
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function toggleSound() {
  audio.muted = !audio.muted;
  const btn = document.getElementById('btnToggleSound');
  if (btn) btn.textContent = audio.muted ? '🔇 Sound: OFF' : '🔊 Sound: ON';
}

function toggleBGM() {
  const isPlaying = audio.toggleBGM();
  const btn = document.getElementById('btnToggleBGM');
  if (btn) btn.textContent = isPlaying ? '🎵 Musik: ON' : '🎵 Musik: OFF';
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

function setupEventListeners() {
  document.getElementById('btnToggleSound')?.addEventListener('click', toggleSound);
  document.getElementById('btnToggleBGM')?.addEventListener('click', toggleBGM);
  document.getElementById('btnFullscreen')?.addEventListener('click', toggleFullscreen);
  document.getElementById('themeSelector')?.addEventListener('change', (e) => changeTheme(e.target.value));
}
