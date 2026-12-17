/* =====================================================
   VIP CELESTIAL ODYSSEY - COMPLETE JAVASCRIPT ENGINE
   ===================================================== */

// 1. Audio Controller
const bgMusic = document.getElementById('bg-music');
const audioIcon = document.getElementById('audio-icon');
const audioLabel = document.getElementById('audio-label');
let isPlaying = false;

function toggleAudio() {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    audioIcon.className = 'fa-solid fa-volume-xmark';
    audioLabel.textContent = 'Music Off';
  } else {
    bgMusic.play().then(() => {
      isPlaying = true;
      audioIcon.className = 'fa-solid fa-volume-high';
      audioLabel.textContent = 'Playing';
    }).catch(() => {});
  }
}

// 2. Screen & Route Navigation
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(scr => {
    scr.classList.remove('active');
  });
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function enterHub() {
  if (!isPlaying) toggleAudio();
  showScreen('screen-hub');
}

function openRoute(routeKey) {
  showScreen('route-' + routeKey);
}

function backToHub() {
  showScreen('screen-hub');
}

// 3. Soul Vault 4-Switch & Biometric Fingerprint Logic
const vaultLocks = { 1: false, 2: false, 3: false, 4: false };
const fpBtn = document.getElementById('fp-btn');
const fpProgress = document.getElementById('fp-progress');
const fpStatus = document.getElementById('fp-status');

function toggleVaultSwitch(num) {
  vaultLocks[num] = !vaultLocks[num];
  const item = document.getElementById('v-item-' + num);
  if (vaultLocks[num]) {
    item.classList.add('unlocked');
  } else {
    item.classList.remove('unlocked');
  }
  checkVaultReady();
}

function checkVaultReady() {
  const allOpen = Object.values(vaultLocks).every(Boolean);
  if (allOpen) {
    fpBtn.disabled = false;
    fpBtn.classList.add('ready');
    fpStatus.textContent = 'Hold Fingerprint Sensor to Align Stars';
    fpStatus.style.color = '#fde68a';
  } else {
    fpBtn.disabled = true;
    fpBtn.classList.remove('ready');
    fpStatus.textContent = 'Engage all 4 locks above to activate scanner';
    fpStatus.style.color = '#9ca3af';
  }
}

let fpTimer = null;
let fpPercent = 0;

function startFpScan() {
  if (fpBtn.disabled || fpTimer) return;
  fpStatus.textContent = 'VERIFYING SOUL SIGNATURE...';
  fpTimer = setInterval(() => {
    fpPercent += 5;
    const offset = 352 - (fpPercent / 100) * 352;
    fpProgress.style.strokeDashoffset = offset;
    if (fpPercent >= 100) {
      clearInterval(fpTimer);
      fpTimer = null;
      unlockGalaxyStage();
    }
  }, 40);
}

function stopFpScan() {
  if (fpPercent < 100 && fpTimer) {
    clearInterval(fpTimer);
    fpTimer = null;
    fpPercent = 0;
    fpProgress.style.strokeDashoffset = 352;
    fpStatus.textContent = 'Hold Fingerprint Sensor to Align Stars';
  }
}

fpBtn.addEventListener('mousedown', startFpScan);
fpBtn.addEventListener('mouseup', stopFpScan);
fpBtn.addEventListener('mouseleave', stopFpScan);
fpBtn.addEventListener('touchstart', (e) => { e.preventDefault(); startFpScan(); });
fpBtn.addEventListener('touchend', stopFpScan);

function unlockGalaxyStage() {
  document.getElementById('we-stage-vault').classList.remove('active');
  document.getElementById('we-stage-galaxy').classList.add('active');
  startGalaxySequence();
}

// 4. Interactive Galaxy Star Particle Text Engine
const gCanvas = document.getElementById('galaxy-canvas');
const gCtx = gCanvas.getContext('2d');
let particles = [];
let galaxyAnimId = null;

function createTextPoints(text) {
  const offCanvas = document.createElement('canvas');
  offCanvas.width = gCanvas.width;
  offCanvas.height = gCanvas.height;
  const offCtx = offCanvas.getContext('2d');

  offCtx.fillStyle = '#fff';
  offCtx.font = 'bold 54px Cinzel, serif';
  offCtx.textAlign = 'center';
  offCtx.textBaseline = 'middle';
  offCtx.fillText(text, offCanvas.width / 2, offCanvas.height / 2);

  const imgData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height).data;
  const pts = [];
  const step = 4;
  for (let y = 0; y < offCanvas.height; y += step) {
    for (let x = 0; x < offCanvas.width; x += step) {
      const alpha = imgData[(y * offCanvas.width + x) * 4 + 3];
      if (alpha > 128) {
        pts.push({ x, y });
      }
    }
  }
  return pts;
}

function initGalaxyParticles(count) {
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * gCanvas.width,
      y: Math.random() * gCanvas.height,
      tx: Math.random() * gCanvas.width,
      ty: Math.random() * gCanvas.height,
      size: Math.random() * 1.8 + 0.8,
      color: i % 3 === 0 ? '#fde68a' : (i % 2 === 0 ? '#fda4af' : '#ffffff')
    });
  }
}

function morphToText(word) {
  const pts = createTextPoints(word);
  if (particles.length < pts.length) {
    initGalaxyParticles(pts.length);
  }
  for (let i = 0; i < particles.length; i++) {
    const target = pts[i % pts.length];
    particles[i].tx = target.x;
    particles[i].ty = target.y;
  }
}

function renderGalaxyLoop() {
  gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);
  for (let p of particles) {
    p.x += (p.tx - p.x) * 0.08;
    p.y += (p.ty - p.y) * 0.08;
    gCtx.fillStyle = p.color;
    gCtx.beginPath();
    gCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    gCtx.fill();
  }
  galaxyAnimId = requestAnimationFrame(renderGalaxyLoop);
}

let seqTimeouts = [];
function startGalaxySequence() {
  seqTimeouts.forEach(clearTimeout);
  seqTimeouts = [];
  if (galaxyAnimId) cancelAnimationFrame(galaxyAnimId);

  initGalaxyParticles(950);
  renderGalaxyLoop();

  const caption = document.getElementById('galaxy-status-caption');
  const phrases = [
    { text: 'HAPPY BIRTHDAY', desc: '★ Constellation I: Celebrating Your Birth ★' },
    { text: 'MY FAVORITE SOUL', desc: '★ Constellation II: The Purest Heart ★' },
    { text: 'MY ENTIRE WORLD', desc: '★ Constellation III: You Mean Everything ★' },
    { text: 'YOU & ME FOREVER', desc: '★ Final Alignment: Written In The Stars ★' }
  ];

  phrases.forEach((item, index) => {
    const t = setTimeout(() => {
      morphToText(item.text);
      caption.textContent = item.desc;
    }, index * 2800);
    seqTimeouts.push(t);
  });
}

function showProposalStage() {
  document.getElementById('we-stage-galaxy').classList.remove('active');
  document.getElementById('we-stage-proposal').classList.add('active');
}

// 5. Runaway 'NO' Button Dodge Logic
const teaseMessages = [
  "Nice try! That button is allergic to clicks 😜",
  "Error 404: 'No' is not accepted in this galaxy! ✨",
  "Even the stars say you have to click YES! ❤️",
  "Too slow! My heart only accepts Forever! 💫"
];
let teaseIdx = 0;

function dodgeNoBtn() {
  const noBtn = document.getElementById('no-dodge-btn');
  const teaseEl = document.getElementById('dodge-tease-msg');
  const randX = Math.floor(Math.random() * 180) - 90;
  const randY = Math.floor(Math.random() * 90) - 45;
  noBtn.style.transform = `translate(${randX}px, ${randY}px)`;
  teaseEl.textContent = teaseMessages[teaseIdx % teaseMessages.length];
  teaseIdx++;
}

// 6. Fireworks & Hollywood End Credits Finale
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
let sparks = [];
let fwActive = false;

function resizeFw() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFw);
resizeFw();

function spawnFireworkBurst() {
  const cx = Math.random() * fwCanvas.width;
  const cy = Math.random() * (fwCanvas.height * 0.6);
  const colors = ['#f43f5e', '#f59e0b', '#fde68a', '#c084fc', '#38bdf8'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 40; i++) {
    const angle = (Math.PI * 2 * i) / 40;
    const speed = Math.random() * 4 + 1.5;
    sparks.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color
    });
  }
}

function animateFireworks() {
  if (!fwActive) return;
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  if (Math.random() < 0.08) spawnFireworkBurst();

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.05; // gravity
    s.alpha -= 0.018;
    if (s.alpha <= 0) {
      sparks.splice(i, 1);
    } else {
      fwCtx.globalAlpha = s.alpha;
      fwCtx.fillStyle = s.color;
      fwCtx.beginPath();
      fwCtx.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
      fwCtx.fill();
    }
  }
  requestAnimationFrame(animateFireworks);
}

function triggerFinaleCredits() {
  fwActive = true;
  spawnFireworkBurst();
  animateFireworks();
  document.getElementById('credits-overlay').classList.add('active');
}

function closeCreditsModal() {
  fwActive = false;
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  document.getElementById('credits-overlay').classList.remove('active');
}
