/* ============================================
   CODESTACK ACADEMY — HOME SCRIPT
   Handles: Typing Effect, Module Progress,
            Hero interactions
   ============================================ */

'use strict';

// ── Typing Effect ─────────────────────────────
const TypingEffect = {
  // Kata-kata diperluas sesuai modul belajar yang tersedia
  words: [
    'HTML',
    'CSS',
    'JavaScript',
    'PHP',
    'MySQL',
    'Git & GitHub',
    'REST API',
    'Web Security',
    'Deployment',
    'the Web'
  ],
  index: 0,
  charIndex: 0,
  deleting: false,
  el: null,
  wrapper: null,
  speed: { type: 90, delete: 45, pause: 1600 },

  init() {
    this.el      = document.getElementById('typing-text');
    this.wrapper = document.querySelector('.typing-wrapper');
    if (!this.el) return;

    // Fix layout shift: set min-width berdasarkan kata terpanjang
    // supaya tinggi hero tidak berubah saat kata kosong
    this.setMinWidth();
    this.tick();
  },

  setMinWidth() {
    // Ukur lebar kata terpanjang, set sebagai min-width wrapper
    // agar container tidak collapse saat charIndex === 0
    if (!this.wrapper) return;
    const longest = this.words.reduce((a, b) => a.length > b.length ? a : b);
    const canvas  = document.createElement('canvas');
    const ctx     = canvas.getContext('2d');
    const style   = getComputedStyle(this.el);
    ctx.font      = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const w       = ctx.measureText(longest).width;
    // Set min-width pada typing-text agar line height stabil
    this.el.style.minWidth = Math.ceil(w) + 'px';
    // this.el.style.display  = 'inline-block';
  },

  tick() {
    const word = this.words[this.index];

    if (!this.deleting) {
      this.charIndex++;
      this.el.textContent = word.slice(0, this.charIndex);
      if (this.charIndex === word.length) {
        this.deleting = true;
        setTimeout(() => this.tick(), this.speed.pause);
        return;
      }
    } else {
      this.charIndex--;
      this.el.textContent = word.slice(0, this.charIndex);
      // Saat kosong: tampilkan zero-width space agar tinggi tidak collapse
      if (this.charIndex === 0) {
        this.el.textContent = '\u200b'; // zero-width space
        this.deleting = false;
        this.index    = (this.index + 1) % this.words.length;
      }
    }

    setTimeout(() => this.tick(), this.deleting ? this.speed.delete : this.speed.type);
  }
};

// ── Module Progress Bars ──────────────────────
const ModuleProgress = {
  init() {
    // Load saved progress from localStorage
    const progress = Store.get('module_progress', {
      html: 0,
      css: 0,
      js: 0
    });

    // Animate progress bars on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.progress-bar').forEach(bar => {
            const width = bar.getAttribute('data-width') || '0';
            setTimeout(() => { bar.style.width = width + '%'; }, 200);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.module-card').forEach(card => {
      const track = card.getAttribute('data-track');
      const pct   = progress[track] || 0;
      const bar   = card.querySelector('.progress-bar');
      const label = card.querySelector('.module-progress-label');

      if (bar) bar.setAttribute('data-width', pct);
      if (label) label.textContent = pct + '%';

      // Badge
      if (pct === 100) {
        const badge = card.querySelector('.badge');
        if (badge) {
          badge.className = 'badge badge-green';
          badge.innerHTML = '✓ Selesai';
        }
      } else if (pct > 0) {
        const badge = card.querySelector('.badge');
        if (badge) {
          badge.className = 'badge badge-yellow';
          badge.innerHTML = 'Lanjut';
        }
      }

      observer.observe(card);
    });
  }
};

// ── Code Panel Hover Tilt ─────────────────────
const CodePanelTilt = {
  init() {
    const panel = document.querySelector('.code-panel');
    const hero  = document.querySelector('.hero');
    if (!panel || !hero || window.innerWidth < 960) return;

    hero.addEventListener('mousemove', e => {
      const rect  = hero.getBoundingClientRect();
      const cx    = rect.left + rect.width / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / rect.width;
      const dy    = (e.clientY - cy) / rect.height;
      const rotY  = -4 + dx * 6;
      const rotX  =  2 - dy * 4;
      panel.style.transform = `perspective(1000px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
      panel.style.transform = 'perspective(1000px) rotateY(-4deg) rotateX(2deg)';
    });
  }
};

// ── Init ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  TypingEffect.init();
  ModuleProgress.init();
  CodePanelTilt.init();
});
