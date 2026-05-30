/* ============================================
   CODESTACK ACADEMY — PROFILE PAGE v1.0
   Features: Avatar picker, edit nama,
             statistik terintegrasi quiz.js
             & modules.js, badge system,
             toast notification, filter badge
   ============================================ */

'use strict';

// ── Badge Definitions ─────────────────────────
// Setiap badge punya: id, icon, name, rarity,
// color, condition (teks), checker (fn → bool)
const BADGES = [
  {
    id: 'first_blood',
    icon: '🩸',
    name: 'First Blood',
    rarity: 'common',
    color: 'orange',
    condition: 'Selesaikan quiz pertamamu.',
    check(data) {
      return data.quizHistory.length >= 1;
    }
  },
  {
    id: 'html_initiate',
    icon: '🌐',
    name: 'HTML Initiate',
    rarity: 'common',
    color: 'orange',
    condition: 'Selesaikan quiz HTML Fundamentals.',
    check(data) {
      return data.quizHistory.some(h => h.track === 'html');
    }
  },
  {
    id: 'style_apprentice',
    icon: '🎨',
    name: 'Style Apprentice',
    rarity: 'common',
    color: 'cyan',
    condition: 'Selesaikan quiz CSS Styling & Layout.',
    check(data) {
      return data.quizHistory.some(h => h.track === 'css');
    }
  },
  {
    id: 'script_kiddie',
    icon: '⚡',
    name: 'Script Kiddie',
    rarity: 'rare',
    color: 'yellow',
    condition: 'Selesaikan quiz JavaScript Essentials.',
    check(data) {
      return data.quizHistory.some(h => h.track === 'js');
    }
  },
  {
    id: 'perfectionist',
    icon: '💎',
    name: 'Perfectionist',
    rarity: 'epic',
    color: 'cyan',
    condition: 'Raih skor 100% di quiz manapun.',
    check(data) {
      return data.quizHistory.some(h => h.pct === 100);
    }
  },
  {
    id: 'speed_runner',
    icon: '🚀',
    name: 'Speed Runner',
    rarity: 'rare',
    color: 'green',
    condition: 'Selesaikan quiz apapun dalam waktu kurang dari 60 detik.',
    check(data) {
      return data.quizHistory.some(h => h.time < 60);
    }
  },
  {
    id: 'scholar',
    icon: '📖',
    name: 'The Scholar',
    rarity: 'rare',
    color: 'cyan',
    condition: 'Baca materi dari minimal 3 modul berbeda.',
    check(data) {
      return Object.keys(data.stepsRead).length >= 3;
    }
  },
  {
    id: 'knowledge_seeker',
    icon: '🔭',
    name: 'Knowledge Seeker',
    rarity: 'epic',
    color: 'purple',
    condition: 'Baca materi dari minimal 7 modul berbeda.',
    check(data) {
      return Object.keys(data.stepsRead).length >= 7;
    }
  },
  {
    id: 'quiz_addict',
    icon: '🎯',
    name: 'Quiz Addict',
    rarity: 'rare',
    color: 'yellow',
    condition: 'Selesaikan 5 quiz atau lebih.',
    check(data) {
      return data.quizHistory.length >= 5;
    }
  },
  {
    id: 'full_stack_hero',
    icon: '🏆',
    name: 'Full-Stack Hero',
    rarity: 'legendary',
    color: 'yellow',
    condition: 'Selesaikan quiz HTML, CSS, dan JavaScript.',
    check(data) {
      const tracks = data.quizHistory.map(h => h.track);
      return ['html','css','js'].every(t => tracks.includes(t));
    }
  },
  {
    id: 'high_achiever',
    icon: '🌟',
    name: 'High Achiever',
    rarity: 'epic',
    color: 'yellow',
    condition: 'Raih skor ≥ 80% di 3 quiz berbeda.',
    check(data) {
      const highScoreTracks = new Set(
        data.quizHistory.filter(h => h.pct >= 80).map(h => h.track)
      );
      return highScoreTracks.size >= 3;
    }
  },
  {
    id: 'security_guardian',
    icon: '🛡️',
    name: 'Security Guardian',
    rarity: 'epic',
    color: 'purple',
    condition: 'Selesaikan quiz Web Security Basics.',
    check(data) {
      return data.quizHistory.some(h => h.track === 'security');
    }
  }
];

// ── Module Info Map (for stats display) ───────
const MODULE_INFO = {
  html:        { label: 'HTML Fundamentals',      icon: '🌐', steps: 8  },
  css:         { label: 'CSS Styling & Layout',   icon: '🎨', steps: 10 },
  js:          { label: 'JavaScript Essentials',  icon: '⚡', steps: 12 },
  php:         { label: 'PHP Backend',            icon: '🐘', steps: 9  },
  mysql:       { label: 'MySQL & Database',       icon: '🗄️', steps: 9  },
  git:         { label: 'Git & GitHub',           icon: '🔧', steps: 7  },
  responsive:  { label: 'Responsive Web Design',  icon: '📱', steps: 7  },
  api:         { label: 'REST API & Fetch',        icon: '🔌', steps: 8  },
  deployment:  { label: 'Deployment & Hosting',   icon: '☁️', steps: 7  },
  performance: { label: 'Web Performance',        icon: '⚡', steps: 8  },
  cli:         { label: 'Command Line',           icon: '💻', steps: 8  },
  security:    { label: 'Web Security',           icon: '🛡️', steps: 8  }
};

// ── Quiz Track Label Map ───────────────────────
const QUIZ_LABEL = {
  html:        'HTML Fundamentals',
  css:         'CSS Styling & Layout',
  js:          'JavaScript Essentials',
  php:         'PHP Backend',
  mysql:       'MySQL & Database',
  git:         'Git & GitHub',
  responsive:  'Responsive Web Design',
  api:         'REST API & Fetch',
  deployment:  'Deployment & Hosting',
  performance: 'Web Performance',
  cli:         'Command Line',
  security:    'Web Security'
};

// ── Avatar Options ────────────────────────────
const AVATARS = [
  '👨‍💻','👩‍💻','🧑‍💻','👾','🤖','🦊',
  '🐱','🐸','🦉','🐼','🦁','🐺',
  '🧙','🧑‍🚀','🥷','🧑‍🎨','🦸','🧑‍🔬',
  '🌟','⚡','🔥','💎','🚀','🎯'
];

// ── Helpers ───────────────────────────────────
const $ = id => document.getElementById(id);
const setText = (id, val) => { const el = $(id); if (el) el.textContent = val; };

// ── Profile Store ─────────────────────────────
const ProfileStore = {
  get(key, fallback) { return Store.get(key, fallback); },
  set(key, val)      { return Store.set(key, val); }
};

// ── Load All Data ─────────────────────────────
function loadData() {
  return {
    quizHistory:   ProfileStore.get('quiz_history',      []),
    moduleProgress:ProfileStore.get('module_progress',   {}),
    stepsRead:     ProfileStore.get('module_steps_read', {}),
    modulesViewed: ProfileStore.get('modules_viewed',    [])
  };
}

// ── Quick Stats ───────────────────────────────
function renderQuickStats(data) {
  // Quiz count
  setText('pqs-quiz', data.quizHistory.length);

  // Best score across all quiz history
  const best = data.quizHistory.reduce((max, h) => Math.max(max, h.pct || 0), 0);
  setText('pqs-best', best + '%');

  // Modules with at least 1 step read
  const modulesRead = Object.keys(data.stepsRead).length;
  const totalModules = Object.keys(MODULE_INFO).length;
  setText('pqs-modules', `${modulesRead}/${totalModules}`);

  // Badges unlocked
  const unlocked = BADGES.filter(b => b.check(data)).length;
  setText('pqs-badges', `${unlocked}/${BADGES.length}`);
}

// ── Quiz Stats Section ────────────────────────
function renderQuizStats(data) {
  const body = $('quiz-stats-body');
  if (!body) return;

  // Best score per track from module_progress
  const progress = data.moduleProgress;
  const tracks = Object.keys(progress);

  if (tracks.length === 0) {
    body.innerHTML = '<div class="empty-state">Belum ada quiz yang diselesaikan</div>';
    return;
  }

  // Sort by score descending
  const sorted = tracks
    .map(t => ({ track: t, pct: progress[t] }))
    .sort((a, b) => b.pct - a.pct);

  const iconClass = t => {
    if (['html','mysql','git'].includes(t)) return 'html';
    if (['css','responsive','deployment'].includes(t)) return 'css';
    if (['js','performance'].includes(t)) return 'js';
    if (['php','security'].includes(t)) return 'php';
    return 'other';
  };

  body.innerHTML = sorted.map(item => {
    const label  = QUIZ_LABEL[item.track] || item.track;
    const icon   = item.track.toUpperCase().slice(0, 4);
    const cls    = iconClass(item.track);
    const color  = item.pct >= 80 ? 'var(--accent-green)'
                 : item.pct >= 50 ? 'var(--accent-yellow)'
                 : 'var(--accent-orange)';

    // Count attempts
    const attempts = data.quizHistory.filter(h => h.track === item.track).length;

    return `
      <div class="quiz-track-row">
        <div class="qtr-icon ${cls}">${icon}</div>
        <div class="qtr-info">
          <div class="qtr-name">${label}</div>
          <div class="qtr-meta">${attempts} percobaan</div>
        </div>
        <div class="qtr-score" style="color:${color}">${item.pct}%</div>
      </div>`;
  }).join('');
}

// ── Module Stats Section ──────────────────────
function renderModuleStats(data) {
  const body = $('module-stats-body');
  if (!body) return;

  const stepsRead = data.stepsRead;
  const activeModules = Object.keys(stepsRead).filter(k => stepsRead[k].length > 0);

  if (activeModules.length === 0) {
    body.innerHTML = '<div class="empty-state">Belum ada modul yang dibaca</div>';
    return;
  }

  // Sort by progress descending
  const sorted = activeModules
    .map(id => {
      const info    = MODULE_INFO[id] || { label: id, icon: '📄', steps: 8 };
      const read    = stepsRead[id].length;
      const total   = info.steps;
      const pct     = Math.min(100, Math.round((read / total) * 100));
      return { id, info, read, total, pct };
    })
    .sort((a, b) => b.pct - a.pct);

  body.innerHTML = sorted.map(m => `
    <div class="module-read-row">
      <div class="mrr-icon">${m.info.icon}</div>
      <div class="mrr-info">
        <div class="mrr-name">${m.info.label}</div>
        <div class="mrr-bar-wrap">
          <div class="mrr-bar" style="width:${m.pct}%"></div>
        </div>
      </div>
      <div class="mrr-pct">${m.pct}%</div>
    </div>`
  ).join('');
}

// ── Badges Section ────────────────────────────
let currentFilter = 'all';

function renderBadges(data) {
  const grid = $('badges-grid');
  if (!grid) return;

  const results = BADGES.map(b => ({
    ...b,
    unlocked: b.check(data)
  }));

  // Update filter counts
  const unlockedCount = results.filter(b => b.unlocked).length;
  const lockedCount   = results.filter(b => !b.unlocked).length;
  setText('bf-all',      BADGES.length);
  setText('bf-unlocked', unlockedCount);
  setText('bf-locked',   lockedCount);

  // Apply filter
  const filtered = currentFilter === 'unlocked' ? results.filter(b => b.unlocked)
                 : currentFilter === 'locked'   ? results.filter(b => !b.unlocked)
                 : results;

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;padding:48px">Tidak ada badge di kategori ini</div>';
    return;
  }

  // Sort: unlocked first, then by rarity
  const rarityOrder = { legendary: 0, epic: 1, rare: 2, common: 3 };
  filtered.sort((a, b) => {
    if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
    return rarityOrder[a.rarity] - rarityOrder[b.rarity];
  });

  grid.innerHTML = filtered.map(b => `
    <div class="badge-card ${b.unlocked ? 'unlocked' : 'locked'} color-${b.color}" 
         title="${b.condition}"
         data-badge-id="${b.id}">
      ${!b.unlocked ? '<span class="badge-lock-icon">🔒</span>' : ''}
      <span class="badge-card-icon">${b.icon}</span>
      <div class="badge-card-name">${b.name}</div>
      <span class="badge-card-rarity rarity-${b.rarity}">${b.rarity}</span>
      <div class="badge-card-cond">${b.condition}</div>
    </div>`
  ).join('');

  // Update quick stat
  setText('pqs-badges', `${unlockedCount}/${BADGES.length}`);
}

// ── Badge Filter Buttons ──────────────────────
function initBadgeFilter(data) {
  document.querySelectorAll('.badge-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.badge-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderBadges(data);
    });
  });
}

// ── Toast Notification ────────────────────────
function showToast({ icon, title, msg, type = '' }) {
  const container = $('toast-container');
  if (!container) return;

  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>`;

  container.appendChild(el);

  setTimeout(() => {
    el.classList.add('toast-out');
    setTimeout(() => el.remove(), 320);
  }, 3500);
}

// ── Check & Fire Badge Toasts ─────────────────
// Badge toast notification ditangani oleh BadgeNotifier di main.js
// yang dipanggil langsung dari quiz.js dan modules.js sesuai konteks halaman.

// ── Profile Name ──────────────────────────────
function initProfileName() {
  const saved = ProfileStore.get('profile_name', '');
  const nameEl = $('profile-name');

  if (saved) nameEl.textContent = saved;

  const editBtn   = $('edit-name-btn');
  const form      = $('edit-name-form');
  const input     = $('edit-name-input');
  const saveBtn   = $('save-name-btn');
  const cancelBtn = $('cancel-name-btn');

  editBtn.addEventListener('click', () => {
    input.value = nameEl.textContent === 'Developer' ? '' : nameEl.textContent;
    form.style.display = 'flex';
    editBtn.style.display = 'none';
    input.focus();
  });

  cancelBtn.addEventListener('click', () => {
    form.style.display = 'none';
    editBtn.style.display = '';
  });

  saveBtn.addEventListener('click', saveName);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') saveName(); });

  function saveName() {
    const val = input.value.trim();
    if (!val) return;
    nameEl.textContent = val;
    ProfileStore.set('profile_name', val);
    form.style.display = 'none';
    editBtn.style.display = '';
    showToast({ icon: '✅', title: 'Nama Disimpan', msg: `Halo, ${val}!` });
  }
}

// ── Avatar ────────────────────────────────────
function initAvatar() {
  const saved      = ProfileStore.get('profile_avatar', '👨‍💻');
  const avatarEl   = $('profile-avatar');
  const modal      = $('avatar-modal');
  const gridEl     = $('avatar-grid');
  const closeBtn   = $('avatar-modal-close');
  const avatarBtn  = $('avatar-btn');

  avatarEl.textContent = saved;

  // Render avatar options
  gridEl.innerHTML = AVATARS.map(av => `
    <button class="avatar-option ${av === saved ? 'selected' : ''}" 
            data-av="${av}" aria-label="Pilih avatar ${av}">${av}</button>
  `).join('');

  // Open modal
  const openModal = () => modal.classList.add('open');
  avatarEl.addEventListener('click', openModal);
  avatarBtn.addEventListener('click', openModal);

  // Close modal
  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });

  // Select avatar
  gridEl.addEventListener('click', e => {
    const btn = e.target.closest('.avatar-option');
    if (!btn) return;
    const av = btn.dataset.av;
    avatarEl.textContent = av;
    ProfileStore.set('profile_avatar', av);
    gridEl.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    modal.classList.remove('open');
    showToast({ icon: av, title: 'Avatar Diperbarui', msg: 'Tampilan baru sudah disimpan.' });
  });
}

// ── Profile Since ─────────────────────────────
function initProfileSince() {
  let since = ProfileStore.get('profile_since', null);
  if (!since) {
    since = new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
    ProfileStore.set('profile_since', since);
  }
  setText('profile-since', `Bergabung: ${since}`);
}

// ── Dynamic Role Text ─────────────────────────
function updateRoleText(data) {
  const unlocked = BADGES.filter(b => b.check(data)).length;
  const roles = [
    [0,  'Web Developer in Progress'],
    [1,  'Curious Code Explorer'],
    [3,  'Frontend Apprentice'],
    [6,  'Rising Web Developer'],
    [9,  'Full-Stack Challenger'],
    [12, '🏆 CodeStack Master']
  ];
  const role = roles.reverse().find(r => unlocked >= r[0]);
  setText('profile-role-text', role ? role[1] : 'Web Developer in Progress');
}

// ── Reset All ─────────────────────────────────
function initResetBtn() {
  const btn = $('btn-reset-all');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const confirmed = window.confirm(
      '⚠️ Yakin ingin menghapus semua data?\n\nProgress quiz, modul, dan badge akan hilang permanen.'
    );
    if (!confirmed) return;

    ['quiz_history','module_progress','module_steps_read',
     'modules_viewed','unlocked_badges','profile_since'].forEach(k => {
      try { localStorage.removeItem('csa_' + k); } catch(_) {}
    });

    showToast({ icon: '🗑️', title: 'Data Dihapus', msg: 'Semua progress telah direset.' });
    setTimeout(() => location.reload(), 1500);
  });
}

// ── Main Init ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  const data = loadData();

  // Check for newly unlocked badges (compare with stored list)
  // Render all sections
  renderQuickStats(data);
  renderQuizStats(data);
  renderModuleStats(data);
  renderBadges(data);
  updateRoleText(data);

  // Init interactions
  initProfileName();
  initAvatar();
  initProfileSince();
  initBadgeFilter(data);
  initResetBtn();

  // Welcome toast for first visit
  const hasVisited = ProfileStore.get('profile_visited', false);
  if (!hasVisited) {
    setTimeout(() => {
      showToast({
        icon: '👋',
        title: 'Selamat Datang!',
        msg: 'Klik ✏️ Edit untuk mengatur nama dan avatarmu.'
      });
    }, 800);
    ProfileStore.set('profile_visited', true);
  }
});
