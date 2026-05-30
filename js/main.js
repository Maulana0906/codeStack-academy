/* ============================================
   CODESTACK ACADEMY — MAIN SCRIPT
   Handles: Navbar, Theme, Scroll Reveal,
            Animated Counters, Mobile Menu
   ============================================ */

'use strict';

// ── Storage Helpers ──────────────────────────
const Store = {
  get: (key, fallback = null) => {
    try {
      const val = localStorage.getItem('csa_' + key);
      return val !== null ? JSON.parse(val) : fallback;
    } catch { return fallback; }
  },
  set: (key, value) => {
    try { localStorage.setItem('csa_' + key, JSON.stringify(value)); }
    catch (e) { console.warn('Storage write failed:', e); }
  }
};

// ── Theme Manager ─────────────────────────────
const ThemeManager = {
  init() {
    const saved = Store.get('theme', 'light');
    this.apply(saved);
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => this.toggle());
    });
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    Store.set('theme', theme);
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    });
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    this.apply(current === 'dark' ? 'light' : 'dark');
  }
};

// ── Navbar ────────────────────────────────────
const Navbar = {
  init() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.navbar-nav');

    if (!navbar) return;

    // Scroll effect
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });

    // Mobile menu
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
      });

      // Close on nav link click
      navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('open');
          hamburger.classList.remove('active');
        });
      });
    }

    // Active link
    this.setActiveLink();
  },

  setActiveLink() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === page || (page === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }
};

// ── Scroll Reveal ─────────────────────────────
const ScrollReveal = {
  init() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => observer.observe(el));
  }
};

// ── Animated Counter ──────────────────────────
const AnimCounter = {
  init() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.count(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  },

  count(el) {
    const target  = parseInt(el.getAttribute('data-count'), 10);
    const suffix  = el.getAttribute('data-suffix') || '';
    const prefix  = el.getAttribute('data-prefix') || '';
    const dur     = 1400;
    const start   = performance.now();

    const update = (now) => {
      const pct  = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      el.textContent = prefix + Math.floor(ease * target) + suffix;
      if (pct < 1) requestAnimationFrame(update);
      else el.textContent = prefix + target + suffix;
    };

    requestAnimationFrame(update);
  }
};

// ── Noise Overlay ─────────────────────────────
const NoiseOverlay = {
  init() {
    const div = document.createElement('div');
    div.className = 'noise-overlay';
    document.body.appendChild(div);
  }
};

// ── Smooth Scroll ─────────────────────────────
const SmoothScroll = {
  init() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }
};

// ── Init on DOM ready ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  NoiseOverlay.init();
  ThemeManager.init();
  Navbar.init();
  ScrollReveal.init();
  AnimCounter.init();
  SmoothScroll.init();
});




// ── Badge Notifier (shared across pages) ──────
// Dipanggil dari modules.js (tipe 'module')
// dan quiz.js (tipe 'quiz') setelah aksi selesai.
// Hanya menampilkan toast di halaman yang sesuai.

const BadgeNotifier = {

  // Semua definisi badge terpusat di sini
  // tipe: 'quiz' → tampil di quiz.html
  //       'module' → tampil di modules.html
  BADGES: [
    {
      id: 'first_blood',
      icon: '🩸', name: 'First Blood',
      msg: 'Quiz pertama selesai!',
      type: 'quiz',
      check(d) { return d.quizHistory.length >= 1; }
    },
    {
      id: 'html_initiate',
      icon: '🌐', name: 'HTML Initiate',
      msg: 'Quiz HTML Fundamentals diselesaikan!',
      type: 'quiz',
      check(d) { return d.quizHistory.some(h => h.track === 'html'); }
    },
    {
      id: 'style_apprentice',
      icon: '🎨', name: 'Style Apprentice',
      msg: 'Quiz CSS Styling & Layout diselesaikan!',
      type: 'quiz',
      check(d) { return d.quizHistory.some(h => h.track === 'css'); }
    },
    {
      id: 'script_kiddie',
      icon: '⚡', name: 'Script Kiddie',
      msg: 'Quiz JavaScript Essentials diselesaikan!',
      type: 'quiz',
      check(d) { return d.quizHistory.some(h => h.track === 'js'); }
    },
    {
      id: 'perfectionist',
      icon: '💎', name: 'Perfectionist',
      msg: 'Skor sempurna 100% berhasil diraih!',
      type: 'quiz',
      check(d) { return d.quizHistory.some(h => h.pct === 100); }
    },
    {
      id: 'speed_runner',
      icon: '🚀', name: 'Speed Runner',
      msg: 'Quiz selesai dalam kurang dari 60 detik!',
      type: 'quiz',
      check(d) { return d.quizHistory.some(h => h.time < 60); }
    },
    {
      id: 'quiz_addict',
      icon: '🎯', name: 'Quiz Addict',
      msg: '5 quiz telah diselesaikan!',
      type: 'quiz',
      check(d) { return d.quizHistory.length >= 5; }
    },
    {
      id: 'full_stack_hero',
      icon: '🏆', name: 'Full-Stack Hero',
      msg: 'HTML, CSS, dan JavaScript semuanya dikuasai!',
      type: 'quiz',
      check(d) {
        const tracks = d.quizHistory.map(h => h.track);
        return ['html','css','js'].every(t => tracks.includes(t));
      }
    },
    {
      id: 'high_achiever',
      icon: '🌟', name: 'High Achiever',
      msg: 'Skor ≥80% di 3 quiz berbeda berhasil diraih!',
      type: 'quiz',
      check(d) {
        const highTracks = new Set(d.quizHistory.filter(h => h.pct >= 80).map(h => h.track));
        return highTracks.size >= 3;
      }
    },
    {
      id: 'security_guardian',
      icon: '🛡️', name: 'Security Guardian',
      msg: 'Quiz Web Security Basics diselesaikan!',
      type: 'quiz',
      check(d) { return d.quizHistory.some(h => h.track === 'security'); }
    },
    {
      id: 'scholar',
      icon: '📖', name: 'The Scholar',
      msg: 'Materi dari 3 modul berbeda sudah dibaca!',
      type: 'module',
      check(d) { return Object.keys(d.stepsRead).length >= 3; }
    },
    {
      id: 'knowledge_seeker',
      icon: '🔭', name: 'Knowledge Seeker',
      msg: 'Materi dari 7 modul berbeda sudah dibaca!',
      type: 'module',
      check(d) { return Object.keys(d.stepsRead).length >= 7; }
    }
  ],

  // Ambil data dari localStorage
  _loadData() {
    return {
      quizHistory:  Store.get('quiz_history',      []),
      stepsRead:    Store.get('module_steps_read', {})
    };
  },

  // Cek & fire toast badge baru sesuai tipe halaman
  // pageType: 'quiz' | 'module'
  check(pageType) {
    const data        = this._loadData();
    const prevList    = Store.get('unlocked_badges', []);
    const nowUnlocked = this.BADGES.filter(b => b.check(data)).map(b => b.id);

    // Badge yang baru saja unlock (belum ada di prevList)
    const newOnes = nowUnlocked.filter(id => !prevList.includes(id));

    // Simpan list terbaru dulu
    Store.set('unlocked_badges', nowUnlocked);

    // Hanya tampilkan toast yang tipenya sesuai halaman ini
    newOnes.forEach(id => {
      const badge = this.BADGES.find(b => b.id === id);
      if (badge && badge.type === pageType) {
        this._showToast(badge);
      }
    });
  },

  _showToast(badge) {
    // Buat container jika belum ada
    let container = document.getElementById('badge-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'badge-toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const el = document.createElement('div');
    el.className = 'toast toast-badge';
    el.innerHTML = `
      <div class="toast-icon">${badge.icon}</div>
      <div class="toast-body">
        <div class="toast-title">🎖️ Badge Baru: ${badge.name}</div>
        <div class="toast-msg">${badge.msg}</div>
      </div>`;

    container.appendChild(el);

    setTimeout(() => {
      el.classList.add('toast-out');
      setTimeout(() => el.remove(), 320);
    }, 4000);
  }
};
