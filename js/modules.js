/* ============================================
   CODESTACK ACADEMY — MODULES SCRIPT v2
   Features: Full materi per roadmap step,
             Next/Prev navigation, Checklist
             integrated with roadmap progress,
             accurate lesson/topic counts
   ============================================ */

'use strict';

const MODULES_DATA = [

  // ══════════════════════════════════════════
  // HTML FUNDAMENTALS
  // ══════════════════════════════════════════
  {
    id: 'html', color: 'orange', icon: 'HTML', category: 'frontend', level: 'Pemula',
    title: 'HTML Fundamentals',
    desc: 'Pelajari struktur dasar halaman web dengan elemen, atribut, form, dan semantik HTML5 modern.',
    topics: ['Pengenalan HTML', 'Elemen & Tag', 'Teks & Tipografi', 'Tautan & Gambar', 'List & Tabel', 'Semantik HTML5', 'Form & Input', 'Aksesibilitas'],
    duration: '3-4 jam',
    resources: [
      { type: 'docs',    name: 'MDN HTML Reference',          url: 'developer.mozilla.org/en-US/docs/Web/HTML' },
      { type: 'docs',    name: 'W3Schools HTML Tutorial',     url: 'w3schools.com/html' },
      { type: 'article', name: 'HTML5 Semantic Elements',     url: 'web.dev/learn/html' },
      { type: 'tool',    name: 'HTML Validator W3C',          url: 'validator.w3.org' },
      { type: 'article', name: 'HTML Best Practices',         url: 'htmlbestpractices.com' },
    ],
    roadmap: [
      {
        step: '01', id: 'html-intro', title: 'Pengenalan HTML',
        desc: 'Apa itu HTML, sejarah, dan perannya dalam web.',
        materi: {
          intro: 'HTML (HyperText Markup Language) adalah bahasa markup standar untuk membuat halaman web. Dibuat oleh Tim Berners-Lee pada 1991, HTML mendefinisikan struktur dan makna konten halaman web menggunakan elemen yang diwakili tag.',
          sections: [
            {
              title: '🌐 Apa itu HTML?',
              content: 'HTML bukanlah bahasa pemrograman — melainkan bahasa markup. Artinya, HTML menggunakan tag untuk menandai (markup) konten agar browser tahu cara menampilkannya. Setiap halaman web yang kamu kunjungi dibangun di atas HTML.',
              tip: { type: 'note', text: '📌 HTML = Struktur, CSS = Tampilan, JavaScript = Perilaku. Ketiganya bekerja bersama membangun web modern.' }
            },
            {
              title: '📄 Struktur Dokumen HTML',
              content: 'Setiap dokumen HTML memiliki struktur standar yang wajib diikuti.',
              code: { lang: 'html', code: `<span class="tag">&lt;!DOCTYPE html&gt;</span>
<span class="tag">&lt;html</span> <span class="atr">lang</span>=<span class="val">"id"</span><span class="tag">&gt;</span>
<span class="tag">&lt;head&gt;</span>
  <span class="tag">&lt;meta</span> <span class="atr">charset</span>=<span class="val">"UTF-8"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;meta</span> <span class="atr">name</span>=<span class="val">"viewport"</span> <span class="atr">content</span>=<span class="val">"width=device-width, initial-scale=1.0"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;title&gt;</span>Judul Halaman<span class="tag">&lt;/title&gt;</span>
<span class="tag">&lt;/head&gt;</span>
<span class="tag">&lt;body&gt;</span>
  <span class="tag">&lt;h1&gt;</span>Halo Dunia!<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;p&gt;</span>Ini paragraf pertamaku.<span class="tag">&lt;/p&gt;</span>
<span class="tag">&lt;/body&gt;</span>
<span class="tag">&lt;/html&gt;</span>` },
              tip: { type: 'tip', text: '💡 &lt;!DOCTYPE html&gt; wajib ada di baris pertama. Ini memberitahu browser bahwa dokumen menggunakan HTML5.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'html-elements', title: 'Elemen & Tag',
        desc: 'Anatomi tag, elemen, dan atribut HTML.',
        materi: {
          intro: 'Elemen HTML adalah blok pembangun halaman web. Setiap elemen terdiri dari tag pembuka, konten, dan tag penutup. Atribut memberikan informasi tambahan tentang elemen.',
          sections: [
            {
              title: '🔖 Anatomi Elemen HTML',
              content: 'Sebuah elemen HTML terdiri dari: tag pembuka, konten, dan tag penutup.',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Struktur elemen --&gt;</span>
<span class="tag">&lt;p</span> <span class="atr">class</span>=<span class="val">"intro"</span><span class="tag">&gt;</span>Ini adalah paragraf.<span class="tag">&lt;/p&gt;</span>

<span class="cmt">&lt;!-- Elemen void (tanpa tag penutup) --&gt;</span>
<span class="tag">&lt;img</span> <span class="atr">src</span>=<span class="val">"foto.jpg"</span> <span class="atr">alt</span>=<span class="val">"Deskripsi"</span><span class="tag">&gt;</span>
<span class="tag">&lt;br&gt;</span>
<span class="tag">&lt;hr&gt;</span>
<span class="tag">&lt;input</span> <span class="atr">type</span>=<span class="val">"text"</span><span class="tag">&gt;</span>` }
            },
            {
              title: '🏷️ Atribut HTML',
              content: 'Atribut memberikan informasi tambahan pada elemen. Atribut selalu ditulis di tag pembuka dengan format nama="nilai".',
              list: [
                '<strong>id</strong> — Pengenal unik untuk elemen (satu per halaman)',
                '<strong>class</strong> — Mengelompokkan elemen untuk styling CSS',
                '<strong>style</strong> — CSS inline langsung di elemen',
                '<strong>title</strong> — Tooltip saat hover',
                '<strong>hidden</strong> — Menyembunyikan elemen',
                '<strong>data-*</strong> — Atribut data kustom untuk JavaScript'
              ],
              tip: { type: 'tip', text: '💡 Gunakan id untuk JavaScript dan class untuk CSS. Jangan gunakan id untuk styling karena spesifisitasnya terlalu tinggi.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'html-text', title: 'Teks & Tipografi',
        desc: 'Heading, paragraf, pemformatan teks inline.',
        materi: {
          intro: 'HTML menyediakan berbagai elemen untuk mengatur teks — dari heading hingga kutipan, dari bold hingga subscript. Pemilihan elemen yang tepat penting untuk semantik dan SEO.',
          sections: [
            {
              title: '📝 Heading & Paragraf',
              content: 'HTML memiliki 6 level heading (h1-h6) dan elemen paragraf. Gunakan heading secara hierarkis dan jangan skip level.',
              code: { lang: 'html', code: `<span class="tag">&lt;h1&gt;</span>Judul Utama (hanya 1 per halaman)<span class="tag">&lt;/h1&gt;</span>
<span class="tag">&lt;h2&gt;</span>Sub Judul<span class="tag">&lt;/h2&gt;</span>
<span class="tag">&lt;h3&gt;</span>Sub-sub Judul<span class="tag">&lt;/h3&gt;</span>

<span class="tag">&lt;p&gt;</span>Paragraf biasa dengan teks.<span class="tag">&lt;/p&gt;</span>

<span class="cmt">&lt;!-- Pemformatan inline --&gt;</span>
<span class="tag">&lt;p&gt;</span>
  Ini <span class="tag">&lt;strong&gt;</span>teks penting<span class="tag">&lt;/strong&gt;</span> dan ini
  <span class="tag">&lt;em&gt;</span>teks penekanan<span class="tag">&lt;/em&gt;</span>. Juga bisa
  <span class="tag">&lt;mark&gt;</span>ditandai<span class="tag">&lt;/mark&gt;</span> atau
  <span class="tag">&lt;code&gt;</span>kode inline<span class="tag">&lt;/code&gt;</span>.
<span class="tag">&lt;/p&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ Jangan gunakan &lt;b&gt; dan &lt;i&gt; untuk semantik — gunakan &lt;strong&gt; (penting) dan &lt;em&gt; (penekanan) sebagai gantinya.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'html-links', title: 'Tautan & Gambar',
        desc: 'Tag anchor, atribut href, dan elemen img.',
        materi: {
          intro: 'Tautan (hyperlink) dan gambar adalah elemen fundamental web. Tag &lt;a&gt; membuat hyperlink dan &lt;img&gt; menampilkan gambar.',
          sections: [
            {
              title: '🔗 Tag Anchor (Tautan)',
              content: 'Tag &lt;a&gt; dengan atribut href membuat hyperlink ke halaman lain, file, email, atau section di halaman yang sama.',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Tautan eksternal --&gt;</span>
<span class="tag">&lt;a</span> <span class="atr">href</span>=<span class="val">"https://google.com"</span> <span class="atr">target</span>=<span class="val">"_blank"</span> <span class="atr">rel</span>=<span class="val">"noopener"</span><span class="tag">&gt;</span>
  Google
<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Tautan ke section (anchor) --&gt;</span>
<span class="tag">&lt;a</span> <span class="atr">href</span>=<span class="val">"#kontak"</span><span class="tag">&gt;</span>Ke Bagian Kontak<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Tautan email --&gt;</span>
<span class="tag">&lt;a</span> <span class="atr">href</span>=<span class="val">"mailto:email@contoh.com"</span><span class="tag">&gt;</span>Kirim Email<span class="tag">&lt;/a&gt;</span>` },
              tip: { type: 'tip', text: '💡 Selalu tambahkan rel="noopener noreferrer" saat menggunakan target="_blank" untuk mencegah vulnerability tabnapping.' }
            },
            {
              title: '🖼️ Elemen Gambar',
              content: 'Elemen &lt;img&gt; menampilkan gambar. Atribut alt wajib diisi untuk aksesibilitas dan SEO.',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Gambar dasar --&gt;</span>
<span class="tag">&lt;img</span>
  <span class="atr">src</span>=<span class="val">"foto.jpg"</span>
  <span class="atr">alt</span>=<span class="val">"Deskripsi foto"</span>
  <span class="atr">width</span>=<span class="val">"800"</span>
  <span class="atr">height</span>=<span class="val">"600"</span>
  <span class="atr">loading</span>=<span class="val">"lazy"</span>
<span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Figure dengan caption --&gt;</span>
<span class="tag">&lt;figure&gt;</span>
  <span class="tag">&lt;img</span> <span class="atr">src</span>=<span class="val">"grafik.png"</span> <span class="atr">alt</span>=<span class="val">"Grafik penjualan Q1"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;figcaption&gt;</span>Grafik penjualan Q1 2026<span class="tag">&lt;/figcaption&gt;</span>
<span class="tag">&lt;/figure&gt;</span>` }
            }
          ]
        }
      },
      {
        step: '05', id: 'html-lists', title: 'List & Tabel',
        desc: 'Ordered list, unordered list, dan tabel data.',
        materi: {
          intro: 'HTML menyediakan elemen untuk membuat daftar (list) dan tabel data. Gunakan elemen yang tepat sesuai kebutuhan semantik.',
          sections: [
            {
              title: '📋 Jenis-jenis List',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Unordered List (bullet) --&gt;</span>
<span class="tag">&lt;ul&gt;</span>
  <span class="tag">&lt;li&gt;</span>HTML<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>CSS<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>JavaScript<span class="tag">&lt;/li&gt;</span>
<span class="tag">&lt;/ul&gt;</span>

<span class="cmt">&lt;!-- Ordered List (nomor) --&gt;</span>
<span class="tag">&lt;ol&gt;</span>
  <span class="tag">&lt;li&gt;</span>Belajar HTML<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>Belajar CSS<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>Belajar JavaScript<span class="tag">&lt;/li&gt;</span>
<span class="tag">&lt;/ol&gt;</span>

<span class="cmt">&lt;!-- Description List --&gt;</span>
<span class="tag">&lt;dl&gt;</span>
  <span class="tag">&lt;dt&gt;</span>HTML<span class="tag">&lt;/dt&gt;</span>
  <span class="tag">&lt;dd&gt;</span>HyperText Markup Language<span class="tag">&lt;/dd&gt;</span>
<span class="tag">&lt;/dl&gt;</span>` }
            },
            {
              title: '📊 Tabel HTML',
              code: { lang: 'html', code: `<span class="tag">&lt;table&gt;</span>
  <span class="tag">&lt;thead&gt;</span>
    <span class="tag">&lt;tr&gt;</span>
      <span class="tag">&lt;th</span> <span class="atr">scope</span>=<span class="val">"col"</span><span class="tag">&gt;</span>Nama<span class="tag">&lt;/th&gt;</span>
      <span class="tag">&lt;th</span> <span class="atr">scope</span>=<span class="val">"col"</span><span class="tag">&gt;</span>Nilai<span class="tag">&lt;/th&gt;</span>
    <span class="tag">&lt;/tr&gt;</span>
  <span class="tag">&lt;/thead&gt;</span>
  <span class="tag">&lt;tbody&gt;</span>
    <span class="tag">&lt;tr&gt;</span>
      <span class="tag">&lt;td&gt;</span>Budi<span class="tag">&lt;/td&gt;</span>
      <span class="tag">&lt;td&gt;</span>90<span class="tag">&lt;/td&gt;</span>
    <span class="tag">&lt;/tr&gt;</span>
  <span class="tag">&lt;/tbody&gt;</span>
<span class="tag">&lt;/table&gt;</span>` },
              tip: { type: 'note', text: '📌 Tabel hanya untuk data tabular, bukan untuk layout halaman. Gunakan CSS Flexbox atau Grid untuk layout.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'html-semantic', title: 'Semantik HTML5',
        desc: 'Elemen-elemen struktural modern HTML5.',
        materi: {
          intro: 'HTML5 memperkenalkan elemen semantik yang memberikan makna pada struktur halaman. Ini penting untuk aksesibilitas, SEO, dan keterbacaan kode.',
          sections: [
            {
              title: '🏗️ Elemen Semantik HTML5',
              content: 'Gunakan elemen semantik yang tepat sesuai peran kontennya.',
              code: { lang: 'html', code: `<span class="tag">&lt;body&gt;</span>
  <span class="tag">&lt;header&gt;</span>
    <span class="tag">&lt;nav&gt;</span>Menu navigasi<span class="tag">&lt;/nav&gt;</span>
  <span class="tag">&lt;/header&gt;</span>

  <span class="tag">&lt;main&gt;</span>
    <span class="tag">&lt;article&gt;</span>
      <span class="tag">&lt;h1&gt;</span>Judul Artikel<span class="tag">&lt;/h1&gt;</span>
      <span class="tag">&lt;section&gt;</span>
        <span class="tag">&lt;h2&gt;</span>Bagian 1<span class="tag">&lt;/h2&gt;</span>
        <span class="tag">&lt;p&gt;</span>Konten bagian...<span class="tag">&lt;/p&gt;</span>
      <span class="tag">&lt;/section&gt;</span>
    <span class="tag">&lt;/article&gt;</span>

    <span class="tag">&lt;aside&gt;</span>Sidebar<span class="tag">&lt;/aside&gt;</span>
  <span class="tag">&lt;/main&gt;</span>

  <span class="tag">&lt;footer&gt;</span>Footer halaman<span class="tag">&lt;/footer&gt;</span>
<span class="tag">&lt;/body&gt;</span>` },
              tip: { type: 'tip', text: '💡 Screen reader dan search engine memahami elemen semantik. &lt;div&gt; dan &lt;span&gt; tidak punya makna, gunakan hanya sebagai wrapper styling.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'html-forms', title: 'Form & Input',
        desc: 'Membuat form interaktif dan berbagai tipe input.',
        materi: {
          intro: 'Form HTML digunakan untuk mengumpulkan data dari pengguna. HTML5 memperkaya jenis input dan validasi bawaan browser.',
          sections: [
            {
              title: '📝 Struktur Form',
              code: { lang: 'html', code: `<span class="tag">&lt;form</span> <span class="atr">action</span>=<span class="val">"/submit"</span> <span class="atr">method</span>=<span class="val">"POST"</span> <span class="atr">novalidate</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Teks --&gt;</span>
  <span class="tag">&lt;label</span> <span class="atr">for</span>=<span class="val">"nama"</span><span class="tag">&gt;</span>Nama Lengkap<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span> <span class="atr">type</span>=<span class="val">"text"</span> <span class="atr">id</span>=<span class="val">"nama"</span> <span class="atr">name</span>=<span class="val">"nama"</span>
         <span class="atr">required</span> <span class="atr">minlength</span>=<span class="val">"2"</span> <span class="atr">placeholder</span>=<span class="val">"Masukkan nama"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Email --&gt;</span>
  <span class="tag">&lt;input</span> <span class="atr">type</span>=<span class="val">"email"</span> <span class="atr">id</span>=<span class="val">"email"</span> <span class="atr">name</span>=<span class="val">"email"</span> <span class="atr">required</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Dropdown --&gt;</span>
  <span class="tag">&lt;select</span> <span class="atr">name</span>=<span class="val">"kota"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;option</span> <span class="atr">value</span>=<span class="val">""</span><span class="tag">&gt;</span>Pilih kota<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="atr">value</span>=<span class="val">"jakarta"</span><span class="tag">&gt;</span>Jakarta<span class="tag">&lt;/option&gt;</span>
  <span class="tag">&lt;/select&gt;</span>

  <span class="tag">&lt;button</span> <span class="atr">type</span>=<span class="val">"submit"</span><span class="tag">&gt;</span>Kirim<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/form&gt;</span>` }
            },
            {
              title: '🎛️ Tipe Input HTML5',
              list: [
                '<strong>text</strong> — Teks biasa',
                '<strong>email</strong> — Validasi format email otomatis',
                '<strong>password</strong> — Input tersembunyi',
                '<strong>number</strong> — Angka dengan min/max/step',
                '<strong>date</strong> — Date picker',
                '<strong>checkbox</strong> — Pilihan ganda (boleh lebih dari satu)',
                '<strong>radio</strong> — Pilihan tunggal dari beberapa opsi',
                '<strong>file</strong> — Upload file',
                '<strong>range</strong> — Slider nilai',
                '<strong>color</strong> — Color picker',
                '<strong>search</strong> — Input pencarian dengan tombol clear'
              ]
            }
          ]
        }
      },
      {
        step: '08', id: 'html-a11y', title: 'Aksesibilitas',
        desc: 'ARIA, alt text, dan praktik HTML yang inklusif.',
        materi: {
          intro: 'Aksesibilitas web (a11y) memastikan konten dapat diakses oleh semua pengguna, termasuk penyandang disabilitas. HTML semantik yang benar adalah fondasi aksesibilitas.',
          sections: [
            {
              title: '♿ Praktik Aksesibilitas',
              list: [
                '<strong>alt text</strong> pada semua gambar yang bermakna (kosongkan alt="" untuk gambar dekoratif)',
                '<strong>label</strong> terhubung ke setiap input form via atribut for/id',
                '<strong>lang</strong> attribute pada &lt;html&gt; untuk menentukan bahasa halaman',
                '<strong>Urutan heading</strong> logis (h1 → h2 → h3, jangan skip)',
                '<strong>Kontras warna</strong> minimal 4.5:1 untuk teks normal',
                '<strong>Focus visible</strong> untuk navigasi keyboard'
              ],
              tip: { type: 'tip', text: '💡 Coba navigasi hanya dengan keyboard (Tab, Enter, Space, Arrow keys). Jika website bisa digunakan, aksesibilitasnya sudah baik.' }
            },
            {
              title: '🔤 ARIA Dasar',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- role untuk elemen non-semantik --&gt;</span>
<span class="tag">&lt;div</span> <span class="atr">role</span>=<span class="val">"button"</span> <span class="atr">tabindex</span>=<span class="val">"0"</span>
     <span class="atr">aria-label</span>=<span class="val">"Tutup dialog"</span><span class="tag">&gt;</span>✕<span class="tag">&lt;/div&gt;</span>

<span class="cmt">&lt;!-- aria-label untuk ikon tanpa teks --&gt;</span>
<span class="tag">&lt;button</span> <span class="atr">aria-label</span>=<span class="val">"Cari"</span><span class="tag">&gt;</span>🔍<span class="tag">&lt;/button&gt;</span>

<span class="cmt">&lt;!-- aria-live untuk konten dinamis --&gt;</span>
<span class="tag">&lt;div</span> <span class="atr">aria-live</span>=<span class="val">"polite"</span> <span class="atr">id</span>=<span class="val">"notifikasi"</span><span class="tag">&gt;&lt;/div&gt;</span>` },
              tip: { type: 'note', text: '📌 Gunakan elemen semantik HTML5 terlebih dahulu. ARIA hanya diperlukan saat elemen bawaan HTML tidak cukup.' }
            }
          ]
        }
      }
    ]
  },

  // ══════════════════════════════════════════
  // CSS STYLING & LAYOUT
  // ══════════════════════════════════════════
  {
    id: 'css', color: 'cyan', icon: 'CSS', category: 'frontend', level: 'Pemula',
    title: 'CSS Styling & Layout',
    desc: 'Kuasai styling, Flexbox, CSS Grid, variabel CSS, animasi, dan prinsip desain responsif.',
    topics: ['Pengenalan CSS', 'Selektor & Spesifisitas', 'Box Model', 'Tipografi & Warna', 'Flexbox', 'CSS Grid', 'Posisi & Z-index', 'Animasi & Transisi', 'CSS Variables', 'Responsive Design'],
    duration: '4-5 jam',
    resources: [
      { type: 'docs',    name: 'MDN CSS Reference',                url: 'developer.mozilla.org/en-US/docs/Web/CSS' },
      { type: 'tool',    name: 'Flexbox Froggy (Game Interaktif)', url: 'flexboxfroggy.com' },
      { type: 'tool',    name: 'CSS Grid Garden (Game Interaktif)',url: 'cssgridgarden.com' },
      { type: 'article', name: 'CSS Tricks — Guide to Flexbox',    url: 'css-tricks.com/snippets/css/a-guide-to-flexbox' },
      { type: 'article', name: 'CSS Tricks — Guide to Grid',       url: 'css-tricks.com/snippets/css/complete-guide-grid' },
      { type: 'tool',    name: 'Can I Use (Kompatibilitas Browser)',url: 'caniuse.com' },
    ],
    roadmap: [
      {
        step: '01', id: 'css-intro', title: 'Pengenalan CSS',
        desc: 'Cara kerja CSS, cara menyisipkan CSS, dan cascade.',
        materi: {
          intro: 'CSS (Cascading Style Sheets) adalah bahasa yang mengontrol tampilan visual dokumen HTML. Kata "Cascading" mengacu pada cara aturan CSS diterapkan — aturan yang lebih spesifik menimpa yang lebih umum.',
          sections: [
            {
              title: '🎨 Cara Menyisipkan CSS',
              content: 'Ada tiga cara menyisipkan CSS ke HTML, masing-masing dengan kegunaannya.',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- 1. External (direkomendasikan) --&gt;</span>
<span class="tag">&lt;link</span> <span class="atr">rel</span>=<span class="val">"stylesheet"</span> <span class="atr">href</span>=<span class="val">"style.css"</span><span class="tag">&gt;</span>

<span class="cmt">&lt;!-- 2. Internal (dalam &lt;head&gt;) --&gt;</span>
<span class="tag">&lt;style&gt;</span>
  <span class="sel">p</span> { <span class="prp">color</span>: <span class="val">blue</span>; }
<span class="tag">&lt;/style&gt;</span>

<span class="cmt">&lt;!-- 3. Inline (hindari untuk styling umum) --&gt;</span>
<span class="tag">&lt;p</span> <span class="atr">style</span>=<span class="val">"color: blue;"</span><span class="tag">&gt;</span>Teks biru<span class="tag">&lt;/p&gt;</span>` },
              tip: { type: 'tip', text: '💡 Selalu gunakan external CSS (file .css terpisah). Internal dan inline CSS membuat kode sulit dimaintain.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'css-selectors', title: 'Selektor & Spesifisitas',
        desc: 'Cara CSS memilih elemen dan aturan spesifisitas.',
        materi: {
          intro: 'Selektor CSS menentukan elemen mana yang akan di-style. Spesifisitas menentukan aturan mana yang menang saat ada konflik.',
          sections: [
            {
              title: '🎯 Jenis Selektor',
              code: { lang: 'css', code: `<span class="cmt">/* Elemen */</span>
<span class="sel">p</span> { <span class="prp">color</span>: <span class="val">black</span>; }

<span class="cmt">/* Class (.) */</span>
<span class="sel">.kartu</span> { <span class="prp">background</span>: <span class="val">white</span>; }

<span class="cmt">/* ID (#) — gunakan jarang */</span>
<span class="sel">#header</span> { <span class="prp">height</span>: <span class="val">60px</span>; }

<span class="cmt">/* Pseudo-class */</span>
<span class="sel">a:hover</span> { <span class="prp">color</span>: <span class="val">blue</span>; }
<span class="sel">li:nth-child(odd)</span> { <span class="prp">background</span>: <span class="val">#f5f5f5</span>; }

<span class="cmt">/* Pseudo-element */</span>
<span class="sel">p::first-line</span> { <span class="prp">font-weight</span>: <span class="val">bold</span>; }
<span class="sel">.btn::after</span> { <span class="prp">content</span>: <span class="val">' →'</span>; }

<span class="cmt">/* Kombinasi */</span>
<span class="sel">.nav a:hover</span> { <span class="prp">text-decoration</span>: <span class="val">underline</span>; }` },
              tip: { type: 'note', text: '📌 Spesifisitas dari rendah ke tinggi: * → elemen → class/pseudo-class → ID → inline style → !important. Hindari !important.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'css-boxmodel', title: 'Box Model',
        desc: 'Content, padding, border, margin, dan box-sizing.',
        materi: {
          intro: 'Setiap elemen HTML adalah sebuah kotak (box). Box Model mendefinisikan bagaimana ruang elemen dihitung: content → padding → border → margin.',
          sections: [
            {
              title: '📦 Box Model',
              code: { lang: 'css', code: `<span class="sel">.kotak</span> {
  <span class="cmt">/* Content */</span>
  <span class="prp">width</span>:  <span class="val">200px</span>;
  <span class="prp">height</span>: <span class="val">100px</span>;

  <span class="cmt">/* Padding — ruang dalam */</span>
  <span class="prp">padding</span>: <span class="val">16px 24px</span>; <span class="cmt">/* atas-bawah kiri-kanan */</span>

  <span class="cmt">/* Border */</span>
  <span class="prp">border</span>: <span class="val">2px solid #333</span>;
  <span class="prp">border-radius</span>: <span class="val">8px</span>;

  <span class="cmt">/* Margin — ruang luar */</span>
  <span class="prp">margin</span>: <span class="val">0 auto</span>; <span class="cmt">/* tengah horizontal */</span>
}

<span class="cmt">/* box-sizing: border-box — SELALU gunakan ini! */</span>
<span class="sel">*, *::before, *::after</span> {
  <span class="prp">box-sizing</span>: <span class="val">border-box</span>;
}` },
              tip: { type: 'warn', text: '⚠️ Tanpa box-sizing: border-box, padding dan border MENAMBAH lebar elemen. Dengan border-box, width adalah ukuran total termasuk padding dan border.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'css-typo', title: 'Tipografi & Warna',
        desc: 'Font, ukuran teks, warna, dan satuan CSS.',
        materi: {
          intro: 'Tipografi dan warna adalah dua elemen visual paling dominan di web. CSS menyediakan kontrol lengkap atas keduanya.',
          sections: [
            {
              title: '🖋️ Tipografi CSS',
              code: { lang: 'css', code: `<span class="sel">body</span> {
  <span class="prp">font-family</span>: <span class="val">'Inter', sans-serif</span>;
  <span class="prp">font-size</span>:   <span class="val">16px</span>;      <span class="cmt">/* basis */</span>
  <span class="prp">line-height</span>: <span class="val">1.6</span>;       <span class="cmt">/* 1.5-1.8 ideal */</span>
  <span class="prp">font-weight</span>: <span class="val">400</span>;
}

<span class="sel">h1</span> {
  <span class="prp">font-size</span>:   <span class="kw">clamp</span>(<span class="val">2rem, 5vw, 4rem</span>); <span class="cmt">/* fluid */</span>
  <span class="prp">font-weight</span>: <span class="val">700</span>;
  <span class="prp">letter-spacing</span>: <span class="val">-0.02em</span>;
}` }
            },
            {
              title: '🎨 Warna CSS',
              code: { lang: 'css', code: `<span class="sel">.elemen</span> {
  <span class="cmt">/* Berbagai format warna */</span>
  <span class="prp">color</span>: <span class="val">#0077cc</span>;            <span class="cmt">/* Hex */</span>
  <span class="prp">color</span>: <span class="val">rgb(0, 119, 204)</span>;    <span class="cmt">/* RGB */</span>
  <span class="prp">color</span>: <span class="val">hsl(207, 100%, 40%)</span>; <span class="cmt">/* HSL (terbaik!) */</span>
  <span class="prp">color</span>: <span class="val">oklch(50% 0.2 230)</span>;  <span class="cmt">/* Modern */</span>

  <span class="cmt">/* Transparan */</span>
  <span class="prp">background</span>: <span class="val">rgba(0, 119, 204, 0.1)</span>;
  <span class="prp">background</span>: <span class="val">hsl(207 100% 40% / 0.1)</span>;
}` },
              tip: { type: 'tip', text: '💡 HSL (Hue Saturation Lightness) lebih intuitif dari Hex/RGB. Mudah membuat variasi warna: hue sama, ubah lightness untuk terang/gelap.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'css-flexbox', title: 'Flexbox',
        desc: 'Layout satu dimensi — baris atau kolom.',
        materi: {
          intro: 'Flexbox (Flexible Box Layout) adalah sistem layout satu dimensi yang powerful. Ideal untuk menyusun item dalam satu baris atau kolom dengan kontrol penuh atas perataan dan distribusi ruang.',
          sections: [
            {
              title: '📦 Flexbox Dasar',
              code: { lang: 'css', code: `<span class="sel">.container</span> {
  <span class="prp">display</span>:          <span class="val">flex</span>;
  <span class="prp">flex-direction</span>:   <span class="val">row</span>;          <span class="cmt">/* row | column */</span>
  <span class="prp">justify-content</span>:  <span class="val">space-between</span>; <span class="cmt">/* sumbu utama */</span>
  <span class="prp">align-items</span>:      <span class="val">center</span>;        <span class="cmt">/* sumbu silang */</span>
  <span class="prp">gap</span>:              <span class="val">16px</span>;
  <span class="prp">flex-wrap</span>:        <span class="val">wrap</span>;
}

<span class="sel">.item</span> {
  <span class="prp">flex</span>: <span class="val">1</span>;           <span class="cmt">/* grow shrink basis */</span>
  <span class="prp">flex</span>: <span class="val">0 0 200px</span>;  <span class="cmt">/* lebar tetap 200px */</span>
  <span class="prp">align-self</span>: <span class="val">flex-start</span>; <span class="cmt">/* override align-items */</span>
}` },
              tip: { type: 'tip', text: '💡 justify-content = sumbu utama (main axis). align-items = sumbu silang (cross axis). Keduanya berganti peran saat flex-direction: column.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'css-grid', title: 'CSS Grid',
        desc: 'Layout dua dimensi untuk desain kompleks.',
        materi: {
          intro: 'CSS Grid adalah sistem layout dua dimensi yang memungkinkan kontrol penuh atas baris DAN kolom secara bersamaan. Sempurna untuk layout halaman yang kompleks.',
          sections: [
            {
              title: '🔲 CSS Grid Dasar',
              code: { lang: 'css', code: `<span class="sel">.grid</span> {
  <span class="prp">display</span>:               <span class="val">grid</span>;
  <span class="prp">grid-template-columns</span>: <span class="kw">repeat</span>(<span class="val">3, 1fr</span>);
  <span class="prp">grid-template-rows</span>:    <span class="val">auto</span>;
  <span class="prp">gap</span>:                   <span class="val">20px</span>;
}

<span class="cmt">/* Grid area (layout kompleks) */</span>
<span class="sel">.layout</span> {
  <span class="prp">display</span>: <span class="val">grid</span>;
  <span class="prp">grid-template-areas</span>:
    <span class="val">"header header header"</span>
    <span class="val">"sidebar main   main"</span>
    <span class="val">"footer footer footer"</span>;
  <span class="prp">grid-template-columns</span>: <span class="val">240px 1fr</span>;
}

<span class="sel">.header</span>  { <span class="prp">grid-area</span>: <span class="val">header</span>;  }
<span class="sel">.sidebar</span> { <span class="prp">grid-area</span>: <span class="val">sidebar</span>; }
<span class="sel">.main</span>    { <span class="prp">grid-area</span>: <span class="val">main</span>;    }` }
            }
          ]
        }
      },
      {
        step: '07', id: 'css-position', title: 'Posisi & Z-index',
        desc: 'static, relative, absolute, fixed, sticky.',
        materi: {
          intro: 'Properti position mengatur bagaimana elemen diposisikan dalam dokumen. Ini dasar untuk membuat overlay, dropdown, tooltip, dan elemen yang "mengambang".',
          sections: [
            {
              title: '📍 Nilai Position',
              list: [
                '<strong>static</strong> — Default. Mengikuti flow dokumen normal',
                '<strong>relative</strong> — Geser dari posisi normal, flow tetap terjaga',
                '<strong>absolute</strong> — Keluar dari flow, posisi relatif terhadap parent positioned',
                '<strong>fixed</strong> — Posisi relatif terhadap viewport, tetap saat scroll',
                '<strong>sticky</strong> — Relative sampai threshold, lalu fixed'
              ]
            },
            {
              title: '🧱 Contoh Penggunaan',
              code: { lang: 'css', code: `<span class="cmt">/* Navbar fixed di atas */</span>
<span class="sel">.navbar</span> {
  <span class="prp">position</span>: <span class="val">fixed</span>;
  <span class="prp">top</span>: <span class="val">0</span>; <span class="prp">left</span>: <span class="val">0</span>; <span class="prp">right</span>: <span class="val">0</span>;
  <span class="prp">z-index</span>: <span class="val">1000</span>;
}

<span class="cmt">/* Badge di pojok card */</span>
<span class="sel">.card</span>    { <span class="prp">position</span>: <span class="val">relative</span>; }
<span class="sel">.badge</span>   {
  <span class="prp">position</span>: <span class="val">absolute</span>;
  <span class="prp">top</span>: <span class="val">-8px</span>; <span class="prp">right</span>: <span class="val">-8px</span>;
}

<span class="cmt">/* Sticky sidebar */</span>
<span class="sel">.sidebar</span> {
  <span class="prp">position</span>: <span class="val">sticky</span>;
  <span class="prp">top</span>: <span class="val">80px</span>;
}` },
              tip: { type: 'note', text: '📌 z-index hanya bekerja pada elemen yang punya position selain static. Buat sistem z-index yang konsisten misalnya: content=1, dropdown=100, modal=1000, toast=2000.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'css-animation', title: 'Animasi & Transisi',
        desc: 'transition, @keyframes, dan animation.',
        materi: {
          intro: 'CSS menyediakan dua cara untuk membuat animasi: transition (perubahan antar state) dan animation (@keyframes untuk animasi yang lebih kompleks).',
          sections: [
            {
              title: '⚡ CSS Transition',
              code: { lang: 'css', code: `<span class="sel">.tombol</span> {
  <span class="prp">background</span>:  <span class="val">#0077cc</span>;
  <span class="prp">transform</span>:   <span class="val">translateY(0)</span>;
  <span class="prp">box-shadow</span>:  <span class="val">none</span>;

  <span class="cmt">/* properti durasi easing delay */</span>
  <span class="prp">transition</span>: <span class="val">all 0.25s cubic-bezier(0.4, 0, 0.2, 1)</span>;
}

<span class="sel">.tombol:hover</span> {
  <span class="prp">background</span>: <span class="val">#005fa3</span>;
  <span class="prp">transform</span>:  <span class="val">translateY(-2px)</span>;
  <span class="prp">box-shadow</span>: <span class="val">0 4px 12px rgba(0,0,0,0.2)</span>;
}` }
            },
            {
              title: '🎬 CSS Animation (@keyframes)',
              code: { lang: 'css', code: `<span class="kw">@keyframes</span> <span class="fn">fadeInUp</span> {
  <span class="kw">from</span> {
    <span class="prp">opacity</span>:   <span class="val">0</span>;
    <span class="prp">transform</span>: <span class="val">translateY(20px)</span>;
  }
  <span class="kw">to</span> {
    <span class="prp">opacity</span>:   <span class="val">1</span>;
    <span class="prp">transform</span>: <span class="val">translateY(0)</span>;
  }
}

<span class="sel">.animasi</span> {
  <span class="prp">animation</span>: <span class="val">fadeInUp 0.5s ease forwards</span>;
  <span class="cmt">/* nama durasi easing fill-mode */</span>
}` },
              tip: { type: 'tip', text: '💡 Animasikan hanya transform dan opacity untuk performa terbaik — keduanya diproses oleh GPU. Hindari animasi width, height, margin, atau top/left.' }
            }
          ]
        }
      },
      {
        step: '09', id: 'css-variables', title: 'CSS Variables',
        desc: 'Custom properties untuk sistem desain yang konsisten.',
        materi: {
          intro: 'CSS Custom Properties (variabel CSS) memungkinkan kamu mendefinisikan nilai yang bisa digunakan ulang di seluruh stylesheet. Ini dasar dari sistem desain yang maintainable.',
          sections: [
            {
              title: '🎨 CSS Custom Properties',
              code: { lang: 'css', code: `<span class="cmt">/* Deklarasi di :root (global) */</span>
<span class="sel">:root</span> {
  <span class="prp">--warna-primer</span>:   <span class="val">#0077cc</span>;
  <span class="prp">--warna-teks</span>:     <span class="val">#1a1a2e</span>;
  <span class="prp">--spasi-md</span>:       <span class="val">16px</span>;
  <span class="prp">--radius</span>:         <span class="val">8px</span>;
  <span class="prp">--transisi</span>:       <span class="val">0.25s ease</span>;
}

<span class="cmt">/* Penggunaan */</span>
<span class="sel">.tombol</span> {
  <span class="prp">background</span>:    <span class="kw">var</span>(<span class="val">--warna-primer</span>);
  <span class="prp">padding</span>:       <span class="kw">var</span>(<span class="val">--spasi-md</span>);
  <span class="prp">border-radius</span>: <span class="kw">var</span>(<span class="val">--radius</span>);
  <span class="prp">transition</span>:    <span class="kw">var</span>(<span class="val">--transisi</span>);
}

<span class="cmt">/* Dark mode dengan satu blok! */</span>
<span class="sel">[data-theme="dark"]</span> {
  <span class="prp">--warna-teks</span>: <span class="val">#e8edf5</span>;
}` },
              tip: { type: 'tip', text: '💡 Gunakan var(--nama, fallback) untuk nilai default. Contoh: var(--warna-primer, #0077cc) — jika variabel tidak ada, gunakan #0077cc.' }
            }
          ]
        }
      },
      {
        step: '10', id: 'css-responsive', title: 'Responsive Design',
        desc: 'Media queries, mobile-first, dan layout adaptif.',
        materi: {
          intro: 'Responsive Design memastikan website tampil baik di semua ukuran layar. Pendekatan mobile-first berarti mendesain untuk mobile terlebih dahulu, lalu expand ke desktop.',
          sections: [
            {
              title: '📱 Mobile-First Media Queries',
              code: { lang: 'css', code: `<span class="cmt">/* Base: Mobile (< 768px) */</span>
<span class="sel">.grid</span> {
  <span class="prp">display</span>: <span class="val">grid</span>;
  <span class="prp">grid-template-columns</span>: <span class="val">1fr</span>;
  <span class="prp">gap</span>: <span class="val">16px</span>;
}

<span class="cmt">/* Tablet: min-width 768px */</span>
<span class="kw">@media</span> (<span class="prp">min-width</span>: <span class="val">768px</span>) {
  <span class="sel">.grid</span> {
    <span class="prp">grid-template-columns</span>: <span class="val">repeat(2, 1fr)</span>;
    <span class="prp">gap</span>: <span class="val">20px</span>;
  }
}

<span class="cmt">/* Desktop: min-width 1024px */</span>
<span class="kw">@media</span> (<span class="prp">min-width</span>: <span class="val">1024px</span>) {
  <span class="sel">.grid</span> {
    <span class="prp">grid-template-columns</span>: <span class="val">repeat(3, 1fr)</span>;
  }
}

<span class="cmt">/* Fluid typography tanpa media query */</span>
<span class="sel">h1</span> {
  <span class="prp">font-size</span>: <span class="kw">clamp</span>(<span class="val">1.8rem, 4vw, 3.5rem</span>);
}` },
              tip: { type: 'note', text: '📌 Breakpoint umum: 480px (mobile landscape), 768px (tablet), 1024px (desktop), 1280px (wide). Selalu test di device nyata!' }
            }
          ]
        }
      }
    ]
  },

  // ══════════════════════════════════════════
  // JAVASCRIPT ESSENTIALS
  // ══════════════════════════════════════════
  {
    id: 'js', color: 'yellow', icon: 'JS', category: 'frontend', level: 'Menengah',
    title: 'JavaScript Essentials',
    desc: 'Pelajari logika pemrograman, manipulasi DOM, event handling, dan fitur ES6+ modern.',
    topics: ['Pengenalan JS', 'Variabel & Tipe Data', 'Operator & Kondisi', 'Loop & Iterasi', 'Fungsi', 'Array & Object', 'DOM Manipulation', 'Event Handling', 'ES6+ Modern', 'Async & Fetch API', 'Error Handling', 'localStorage'],
    duration: '5-6 jam',
    resources: [
      { type: 'docs',    name: 'JavaScript.info — Tutorial Lengkap', url: 'javascript.info' },
      { type: 'docs',    name: 'MDN JavaScript Guide',               url: 'developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
      { type: 'article', name: 'You Don\'t Know JS (Buku Gratis)',    url: 'github.com/getify/You-Dont-Know-JS' },
      { type: 'tool',    name: 'JS Visualizer 9000 (Debugging)',      url: 'jsvisualizer.com' },
      { type: 'tool',    name: 'JSFiddle (Playground)',               url: 'jsfiddle.net' },
    ],
    roadmap: [
      {
        step: '01', id: 'js-intro', title: 'Pengenalan JavaScript',
        desc: 'Apa itu JS, cara kerja di browser, dan hello world.',
        materi: {
          intro: 'JavaScript adalah bahasa pemrograman satu-satunya yang berjalan langsung di browser. Bersama HTML dan CSS, JS melengkapi trilogi teknologi web. JS membuat halaman interaktif dan dinamis.',
          sections: [
            {
              title: '⚡ Menjalankan JavaScript',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Di dalam HTML --&gt;</span>
<span class="tag">&lt;script&gt;</span>
  console.log(<span class="str">'Halo dari JS!'</span>);
<span class="tag">&lt;/script&gt;</span>

<span class="cmt">&lt;!-- File eksternal (direkomendasikan) --&gt;</span>
<span class="tag">&lt;script</span> <span class="atr">src</span>=<span class="val">"script.js"</span> <span class="atr">defer</span><span class="tag">&gt;&lt;/script&gt;</span>` },
              tip: { type: 'tip', text: '💡 Selalu gunakan atribut defer saat menyisipkan script eksternal. Ini memastikan script berjalan setelah HTML selesai diparsing.' }
            },
            {
              title: '🖥️ Console Browser',
              content: 'Console adalah alat debugging paling penting. Buka dengan F12 → Console.',
              code: { lang: 'javascript', code: `console.<span class="fn">log</span>(<span class="str">'Info biasa'</span>);
console.<span class="fn">warn</span>(<span class="str">'Peringatan'</span>);
console.<span class="fn">error</span>(<span class="str">'Error!'</span>);
console.<span class="fn">table</span>([{ nama: <span class="str">'Budi'</span>, umur: <span class="num">20</span> }]);
console.<span class="fn">time</span>(<span class="str">'proses'</span>);
<span class="cmt">// ... kode ...</span>
console.<span class="fn">timeEnd</span>(<span class="str">'proses'</span>); <span class="cmt">// mengukur durasi</span>` }
            }
          ]
        }
      },
      {
        step: '02', id: 'js-variables', title: 'Variabel & Tipe Data',
        desc: 'var, let, const dan tipe data primitif.',
        materi: {
          intro: 'Variabel adalah wadah untuk menyimpan data. JavaScript memiliki beberapa tipe data: string, number, boolean, null, undefined, bigint, symbol (primitif) dan object (referensi).',
          sections: [
            {
              title: '📦 Deklarasi Variabel',
              code: { lang: 'javascript', code: `<span class="cmt">// const — nilai tidak bisa di-reassign (GUNAKAN INI)</span>
<span class="kw">const</span> nama    = <span class="str">'Budi'</span>;
<span class="kw">const</span> umur    = <span class="num">20</span>;
<span class="kw">const</span> aktif   = <span class="kw">true</span>;
<span class="kw">const</span> hobi    = [<span class="str">'coding'</span>, <span class="str">'gaming'</span>];
<span class="kw">const</span> profil  = { nama: <span class="str">'Budi'</span>, umur: <span class="num">20</span> };

<span class="cmt">// let — nilai bisa berubah</span>
<span class="kw">let</span> skor = <span class="num">0</span>;
skor = <span class="num">10</span>; <span class="cmt">// ok</span>

<span class="cmt">// var — HINDARI (hoisting dan function scope)</span>
<span class="kw">var</span> lama = <span class="str">'jangan pakai ini'</span>;` },
              tip: { type: 'tip', text: '💡 Aturan praktis: selalu gunakan const. Ubah ke let hanya jika perlu reassign. Jangan pernah gunakan var di kode modern.' }
            },
            {
              title: '🔍 Pengecekan Tipe',
              code: { lang: 'javascript', code: `<span class="fn">typeof</span> <span class="str">'hello'</span>    <span class="cmt">// "string"</span>
<span class="fn">typeof</span> <span class="num">42</span>         <span class="cmt">// "number"</span>
<span class="fn">typeof</span> <span class="kw">true</span>       <span class="cmt">// "boolean"</span>
<span class="fn">typeof</span> <span class="kw">undefined</span>  <span class="cmt">// "undefined"</span>
<span class="fn">typeof</span> <span class="kw">null</span>       <span class="cmt">// "object" ← BUG terkenal JS!</span>
<span class="fn">typeof</span> []         <span class="cmt">// "object"</span>
<span class="fn">typeof</span> {}         <span class="cmt">// "object"</span>

<span class="cmt">// Cek array dengan benar</span>
Array.<span class="fn">isArray</span>([])  <span class="cmt">// true</span>
[] <span class="kw">instanceof</span> Array <span class="cmt">// true</span>` }
            }
          ]
        }
      },
      {
        step: '03', id: 'js-operators', title: 'Operator & Kondisi',
        desc: 'Operator perbandingan, logika, dan if/switch.',
        materi: {
          intro: 'Operator dan kondisi adalah dasar logika pemrograman. JavaScript memiliki beberapa operator unik yang perlu dipahami untuk menghindari bug.',
          sections: [
            {
              title: '⚖️ Operator Perbandingan',
              code: { lang: 'javascript', code: `<span class="cmt">// == vs === (SELALU gunakan ===)</span>
<span class="num">5</span> == <span class="str">'5'</span>   <span class="cmt">// true  (type coercion!)</span>
<span class="num">5</span> === <span class="str">'5'</span>  <span class="cmt">// false (strict equality)</span>
<span class="num">0</span> == <span class="kw">false</span> <span class="cmt">// true  (berbahaya!)</span>
<span class="num">0</span> === <span class="kw">false</span><span class="cmt">// false (benar)</span>

<span class="cmt">// Nullish coalescing (??) — ES2020</span>
<span class="kw">const</span> nilai = <span class="kw">null</span> ?? <span class="str">'default'</span>; <span class="cmt">// 'default'</span>
<span class="kw">const</span> x     = <span class="num">0</span>    ?? <span class="str">'default'</span>; <span class="cmt">// 0 (0 bukan null)</span>

<span class="cmt">// Optional chaining (?.) — ES2020</span>
<span class="kw">const</span> kota = user?.alamat?.kota ?? <span class="str">'Tidak ada'</span>;` },
              tip: { type: 'warn', text: '⚠️ Selalu gunakan === bukan ==. Operator == melakukan type coercion yang bisa menghasilkan hasil tak terduga.' }
            },
            {
              title: '🔀 Kondisi',
              code: { lang: 'javascript', code: `<span class="cmt">// if / else if / else</span>
<span class="kw">if</span> (skor >= <span class="num">90</span>) {
  console.<span class="fn">log</span>(<span class="str">'A'</span>);
} <span class="kw">else if</span> (skor >= <span class="num">70</span>) {
  console.<span class="fn">log</span>(<span class="str">'B'</span>);
} <span class="kw">else</span> {
  console.<span class="fn">log</span>(<span class="str">'C'</span>);
}

<span class="cmt">// Ternary operator</span>
<span class="kw">const</span> status = umur >= <span class="num">17</span> ? <span class="str">'Dewasa'</span> : <span class="str">'Remaja'</span>;

<span class="cmt">// Switch</span>
<span class="kw">switch</span> (hari) {
  <span class="kw">case</span> <span class="str">'Senin'</span>:
  <span class="kw">case</span> <span class="str">'Jumat'</span>: console.<span class="fn">log</span>(<span class="str">'Weekday'</span>); <span class="kw">break</span>;
  <span class="kw">default</span>:      console.<span class="fn">log</span>(<span class="str">'Lainnya'</span>);
}` }
            }
          ]
        }
      },
      {
        step: '04', id: 'js-loops', title: 'Loop & Iterasi',
        desc: 'for, while, forEach, for...of, for...in.',
        materi: {
          intro: 'Loop digunakan untuk mengulang eksekusi kode. JavaScript menyediakan berbagai jenis loop untuk berbagai kebutuhan.',
          sections: [
            {
              title: '🔁 Jenis-jenis Loop',
              code: { lang: 'javascript', code: `<span class="kw">const</span> buah = [<span class="str">'apel'</span>, <span class="str">'mangga'</span>, <span class="str">'jeruk'</span>];

<span class="cmt">// for klasik</span>
<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < buah.length; i++) {
  console.<span class="fn">log</span>(buah[i]);
}

<span class="cmt">// for...of (untuk iterable)</span>
<span class="kw">for</span> (<span class="kw">const</span> item <span class="kw">of</span> buah) {
  console.<span class="fn">log</span>(item);
}

<span class="cmt">// forEach (untuk array)</span>
buah.<span class="fn">forEach</span>((item, index) => {
  console.<span class="fn">log</span>(index, item);
});

<span class="cmt">// for...in (untuk object keys)</span>
<span class="kw">const</span> user = { nama: <span class="str">'Budi'</span>, umur: <span class="num">20</span> };
<span class="kw">for</span> (<span class="kw">const</span> key <span class="kw">in</span> user) {
  console.<span class="fn">log</span>(key, user[key]);
}` },
              tip: { type: 'tip', text: '💡 Untuk array, gunakan forEach atau for...of. Hindari for...in untuk array karena bisa mengiterasi properti prototype.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'js-functions', title: 'Fungsi',
        desc: 'Deklarasi fungsi, arrow function, closure, dan scope.',
        materi: {
          intro: 'Fungsi adalah blok kode yang dapat digunakan ulang. JavaScript memiliki beberapa cara mendefinisikan fungsi, masing-masing dengan perilaku yang sedikit berbeda.',
          sections: [
            {
              title: '🔧 Jenis Fungsi',
              code: { lang: 'javascript', code: `<span class="cmt">// Function declaration (hoisted)</span>
<span class="kw">function</span> <span class="fn">sapa</span>(nama) {
  <span class="kw">return</span> <span class="str">\`Halo, \${nama}!\`</span>;
}

<span class="cmt">// Function expression</span>
<span class="kw">const</span> <span class="fn">sapa</span> = <span class="kw">function</span>(nama) {
  <span class="kw">return</span> <span class="str">\`Halo, \${nama}!\`</span>;
};

<span class="cmt">// Arrow function (tidak punya this sendiri)</span>
<span class="kw">const</span> <span class="fn">sapa</span>  = (nama) => <span class="str">\`Halo, \${nama}!\`</span>;
<span class="kw">const</span> <span class="fn">kuadrat</span> = n => n * n; <span class="cmt">// 1 param, bisa tanpa ()</span>

<span class="cmt">// Default parameter</span>
<span class="kw">const</span> <span class="fn">tambah</span> = (a, b = <span class="num">0</span>) => a + b;
<span class="fn">tambah</span>(<span class="num">5</span>); <span class="cmt">// 5 (b default ke 0)</span>` }
            },
            {
              title: '🔒 Closure',
              code: { lang: 'javascript', code: `<span class="cmt">// Closure: fungsi yang mengakses scope luarnya</span>
<span class="kw">function</span> <span class="fn">buatCounter</span>() {
  <span class="kw">let</span> hitung = <span class="num">0</span>; <span class="cmt">// private!</span>

  <span class="kw">return</span> {
    <span class="fn">tambah</span>: () => ++hitung,
    <span class="fn">kurang</span>: () => --hitung,
    <span class="fn">nilai</span>:  () => hitung
  };
}

<span class="kw">const</span> counter = <span class="fn">buatCounter</span>();
counter.<span class="fn">tambah</span>(); <span class="cmt">// 1</span>
counter.<span class="fn">tambah</span>(); <span class="cmt">// 2</span>
counter.<span class="fn">nilai</span>();  <span class="cmt">// 2</span>` },
              tip: { type: 'note', text: '📌 Closure adalah fondasi dari banyak pola JS: module pattern, factory function, memoization, dan lainnya.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'js-array-object', title: 'Array & Object',
        desc: 'Method array modern: map, filter, reduce, dan manipulasi object.',
        materi: {
          intro: 'Array dan Object adalah struktur data paling sering digunakan dalam JavaScript. Method array modern memungkinkan manipulasi data yang ekspresif dan fungsional.',
          sections: [
            {
              title: '📋 Method Array Modern',
              code: { lang: 'javascript', code: `<span class="kw">const</span> siswa = [
  { nama: <span class="str">'Budi'</span>,  nilai: <span class="num">85</span> },
  { nama: <span class="str">'Ani'</span>,   nilai: <span class="num">92</span> },
  { nama: <span class="str">'Citra'</span>, nilai: <span class="num">78</span> },
];

<span class="cmt">// map — transformasi setiap elemen</span>
<span class="kw">const</span> nama = siswa.<span class="fn">map</span>(s => s.nama);
<span class="cmt">// ['Budi', 'Ani', 'Citra']</span>

<span class="cmt">// filter — saring berdasarkan kondisi</span>
<span class="kw">const</span> lulus = siswa.<span class="fn">filter</span>(s => s.nilai >= <span class="num">80</span>);
<span class="cmt">// [{Budi,85}, {Ani,92}]</span>

<span class="cmt">// reduce — akumulasi nilai</span>
<span class="kw">const</span> total = siswa.<span class="fn">reduce</span>((sum, s) => sum + s.nilai, <span class="num">0</span>);
<span class="cmt">// 255</span>

<span class="cmt">// find — elemen pertama yang cocok</span>
<span class="kw">const</span> ani = siswa.<span class="fn">find</span>(s => s.nama === <span class="str">'Ani'</span>);` }
            },
            {
              title: '🏗️ Manipulasi Object',
              code: { lang: 'javascript', code: `<span class="kw">const</span> user = { nama: <span class="str">'Budi'</span>, umur: <span class="num">20</span>, kota: <span class="str">'Jakarta'</span> };

<span class="cmt">// Destructuring</span>
<span class="kw">const</span> { nama, umur, kota = <span class="str">'Tidak ada'</span> } = user;

<span class="cmt">// Spread — copy & merge</span>
<span class="kw">const</span> updated = { ...user, umur: <span class="num">21</span>, email: <span class="str">'budi@mail.com'</span> };

<span class="cmt">// Object.entries / keys / values</span>
Object.<span class="fn">keys</span>(user);    <span class="cmt">// ['nama', 'umur', 'kota']</span>
Object.<span class="fn">values</span>(user);  <span class="cmt">// ['Budi', 20, 'Jakarta']</span>
Object.<span class="fn">entries</span>(user); <span class="cmt">// [['nama','Budi'], ...]</span>` }
            }
          ]
        }
      },
      {
        step: '07', id: 'js-dom', title: 'DOM Manipulation',
        desc: 'Mengakses dan memodifikasi elemen HTML dengan JavaScript.',
        materi: {
          intro: 'DOM (Document Object Model) adalah representasi tree dari halaman HTML. JavaScript dapat mengakses dan memodifikasi DOM untuk membuat halaman dinamis.',
          sections: [
            {
              title: '🔍 Mengakses Elemen',
              code: { lang: 'javascript', code: `<span class="cmt">// Satu elemen</span>
<span class="kw">const</span> judul = document.<span class="fn">getElementById</span>(<span class="str">'judul'</span>);
<span class="kw">const</span> btn   = document.<span class="fn">querySelector</span>(<span class="str">'.tombol'</span>);

<span class="cmt">// Banyak elemen</span>
<span class="kw">const</span> semua = document.<span class="fn">querySelectorAll</span>(<span class="str">'.kartu'</span>);
semua.<span class="fn">forEach</span>(el => el.classList.<span class="fn">add</span>(<span class="str">'aktif'</span>));

<span class="cmt">// Memodifikasi konten</span>
judul.textContent  = <span class="str">'Judul Baru'</span>;  <span class="cmt">// aman</span>
judul.innerHTML    = <span class="str">'&lt;em&gt;Miring&lt;/em&gt;'</span>; <span class="cmt">// hati-hati XSS</span>

<span class="cmt">// Memodifikasi style & class</span>
btn.style.display    = <span class="str">'none'</span>;
btn.classList.<span class="fn">add</span>(<span class="str">'aktif'</span>);
btn.classList.<span class="fn">remove</span>(<span class="str">'nonaktif'</span>);
btn.classList.<span class="fn">toggle</span>(<span class="str">'terpilih'</span>);` }
            },
            {
              title: '🏗️ Membuat & Menghapus Elemen',
              code: { lang: 'javascript', code: `<span class="cmt">// Membuat elemen baru</span>
<span class="kw">const</span> li = document.<span class="fn">createElement</span>(<span class="str">'li'</span>);
li.textContent         = <span class="str">'Item baru'</span>;
li.className           = <span class="str">'item-list'</span>;
li.dataset.id          = <span class="str">'123'</span>;

<span class="cmt">// Menambahkan ke DOM</span>
document.<span class="fn">querySelector</span>(<span class="str">'ul'</span>).<span class="fn">appendChild</span>(li);
<span class="cmt">// Atau dengan insertAdjacentHTML (lebih cepat)</span>
document.<span class="fn">querySelector</span>(<span class="str">'ul'</span>)
  .<span class="fn">insertAdjacentHTML</span>(<span class="str">'beforeend'</span>,
    <span class="str">'&lt;li class="item-list"&gt;Item baru&lt;/li&gt;'</span>
  );

<span class="cmt">// Menghapus elemen</span>
li.<span class="fn">remove</span>();` },
              tip: { type: 'warn', text: '⚠️ Hindari innerHTML dengan data dari user karena rentan XSS. Gunakan textContent untuk data teks, atau sanitize terlebih dahulu.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'js-events', title: 'Event Handling',
        desc: 'addEventListener, event delegation, dan event object.',
        materi: {
          intro: 'Event adalah aksi yang terjadi di browser (klik, input, scroll, dll). Event handling memungkinkan JavaScript merespons interaksi pengguna.',
          sections: [
            {
              title: '🖱️ Event Listener',
              code: { lang: 'javascript', code: `<span class="kw">const</span> btn = document.<span class="fn">getElementById</span>(<span class="str">'tombol'</span>);

<span class="cmt">// Menambahkan event listener</span>
btn.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (event) => {
  event.<span class="fn">preventDefault</span>(); <span class="cmt">// cegah default behavior</span>
  event.<span class="fn">stopPropagation</span>(); <span class="cmt">// hentikan bubbling</span>
  console.<span class="fn">log</span>(<span class="str">'Diklik!'</span>, event.target);
});

<span class="cmt">// Event umum yang sering dipakai</span>
el.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, handler);
el.<span class="fn">addEventListener</span>(<span class="str">'input'</span>, handler);    <span class="cmt">// setiap ketukan</span>
el.<span class="fn">addEventListener</span>(<span class="str">'change'</span>, handler);   <span class="cmt">// selesai diubah</span>
el.<span class="fn">addEventListener</span>(<span class="str">'submit'</span>, handler);   <span class="cmt">// form submit</span>
el.<span class="fn">addEventListener</span>(<span class="str">'keydown'</span>, handler);  <span class="cmt">// tombol ditekan</span>
window.<span class="fn">addEventListener</span>(<span class="str">'scroll'</span>, handler);` }
            },
            {
              title: '🎯 Event Delegation',
              code: { lang: 'javascript', code: `<span class="cmt">// ❌ Kurang efisien — listener per item</span>
document.<span class="fn">querySelectorAll</span>(<span class="str">'.item'</span>)
  .<span class="fn">forEach</span>(el => el.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, handler));

<span class="cmt">// ✅ Event Delegation — satu listener di parent</span>
document.<span class="fn">querySelector</span>(<span class="str">'.list'</span>)
  .<span class="fn">addEventListener</span>(<span class="str">'click'</span>, (e) => {
    <span class="kw">if</span> (e.target.<span class="fn">matches</span>(<span class="str">'.item'</span>)) {
      console.<span class="fn">log</span>(<span class="str">'Item diklik:'</span>, e.target);
    }
  });` },
              tip: { type: 'tip', text: '💡 Event delegation jauh lebih efisien untuk list dinamis. Satu listener di parent menangani semua child, termasuk yang ditambahkan belakangan.' }
            }
          ]
        }
      },
      {
        step: '09', id: 'js-es6', title: 'ES6+ Modern Syntax',
        desc: 'Destructuring, spread, template literal, modules.',
        materi: {
          intro: 'ES6 (2015) dan versi-versi setelahnya memperkenalkan banyak fitur baru yang membuat JavaScript lebih ekspresif dan mudah dibaca.',
          sections: [
            {
              title: '✨ Fitur ES6+ Penting',
              code: { lang: 'javascript', code: `<span class="cmt">// Template Literals</span>
<span class="kw">const</span> pesan = <span class="str">\`Halo \${nama}, skor kamu \${skor}\`</span>;

<span class="cmt">// Destructuring Array & Object</span>
<span class="kw">const</span> [x, y, ...sisa] = [<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>];
<span class="kw">const</span> { nama, umur, kota = <span class="str">'Bandung'</span> } = user;

<span class="cmt">// Spread Operator</span>
<span class="kw">const</span> arr2  = [...arr1, <span class="num">4</span>, <span class="num">5</span>];
<span class="kw">const</span> obj2  = { ...obj1, baru: <span class="kw">true</span> };
<span class="fn">ambilData</span>(...args);

<span class="cmt">// Shorthand Properties</span>
<span class="kw">const</span> nama = <span class="str">'Budi'</span>;
<span class="kw">const</span> user = { nama, umur: <span class="num">20</span> }; <span class="cmt">// {nama: 'Budi', umur: 20}</span>

<span class="cmt">// Nullish Assignment (ES2021)</span>
user.kota ??= <span class="str">'Jakarta'</span>; <span class="cmt">// assign jika null/undefined</span>` }
            }
          ]
        }
      },
      {
        step: '10', id: 'js-async', title: 'Async & Fetch API',
        desc: 'Promise, async/await, dan mengambil data dari API.',
        materi: {
          intro: 'JavaScript bersifat single-threaded dan non-blocking. Async/await adalah cara modern untuk menangani operasi asinkron seperti fetch data dari API.',
          sections: [
            {
              title: '⏳ Async/Await',
              code: { lang: 'javascript', code: `<span class="cmt">// Fetch data dari API</span>
<span class="kw">async function</span> <span class="fn">ambilPengguna</span>(id) {
  <span class="kw">try</span> {
    <span class="kw">const</span> res  = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/users/\${id}\`</span>);

    <span class="kw">if</span> (!res.ok) {
      <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">\`HTTP \${res.status}\`</span>);
    }

    <span class="kw">const</span> data = <span class="kw">await</span> res.<span class="fn">json</span>();
    <span class="kw">return</span> data;
  } <span class="kw">catch</span> (err) {
    console.<span class="fn">error</span>(<span class="str">'Gagal:'</span>, err.message);
    <span class="kw">throw</span> err; <span class="cmt">// re-throw supaya caller tau</span>
  }
}

<span class="cmt">// Panggil fungsi async</span>
<span class="fn">ambilPengguna</span>(<span class="num">1</span>)
  .<span class="fn">then</span>(data => console.<span class="fn">log</span>(data))
  .<span class="fn">catch</span>(err => console.<span class="fn">error</span>(err));` }
            }
          ]
        }
      },
      {
        step: '11', id: 'js-error', title: 'Error Handling',
        desc: 'try/catch/finally, throw, dan custom error.',
        materi: {
          intro: 'Error handling yang baik membuat aplikasi lebih robust dan memberikan pengalaman pengguna yang lebih baik saat sesuatu berjalan tidak sesuai ekspektasi.',
          sections: [
            {
              title: '🚨 try / catch / finally',
              code: { lang: 'javascript', code: `<span class="kw">function</span> <span class="fn">bagiAngka</span>(a, b) {
  <span class="kw">if</span> (b === <span class="num">0</span>) {
    <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">'Tidak bisa bagi dengan 0!'</span>);
  }
  <span class="kw">return</span> a / b;
}

<span class="kw">try</span> {
  <span class="kw">const</span> hasil = <span class="fn">bagiAngka</span>(<span class="num">10</span>, <span class="num">0</span>);
  console.<span class="fn">log</span>(hasil);
} <span class="kw">catch</span> (error) {
  <span class="kw">if</span> (error <span class="kw">instanceof</span> TypeError) {
    console.<span class="fn">error</span>(<span class="str">'Tipe salah:'</span>, error.message);
  } <span class="kw">else</span> {
    console.<span class="fn">error</span>(<span class="str">'Error:'</span>, error.message);
  }
} <span class="kw">finally</span> {
  console.<span class="fn">log</span>(<span class="str">'Blok ini SELALU jalan'</span>);
}` },
              tip: { type: 'note', text: '📌 finally selalu dieksekusi, baik ada error maupun tidak. Gunakan untuk cleanup seperti menutup koneksi atau menyembunyikan loading spinner.' }
            }
          ]
        }
      },
      {
        step: '12', id: 'js-storage', title: 'localStorage & sessionStorage',
        desc: 'Menyimpan data di browser tanpa backend.',
        materi: {
          intro: 'Web Storage API menyediakan cara menyimpan key-value di browser. localStorage persisten hingga dihapus, sessionStorage hilang saat tab ditutup.',
          sections: [
            {
              title: '💾 Web Storage API',
              code: { lang: 'javascript', code: `<span class="cmt">// localStorage — persisten</span>
localStorage.<span class="fn">setItem</span>(<span class="str">'tema'</span>, <span class="str">'dark'</span>);
<span class="kw">const</span> tema = localStorage.<span class="fn">getItem</span>(<span class="str">'tema'</span>);
localStorage.<span class="fn">removeItem</span>(<span class="str">'tema'</span>);
localStorage.<span class="fn">clear</span>(); <span class="cmt">// hapus semua</span>

<span class="cmt">// Menyimpan object/array (harus JSON)</span>
<span class="kw">const</span> user = { nama: <span class="str">'Budi'</span>, skor: <span class="num">90</span> };
localStorage.<span class="fn">setItem</span>(<span class="str">'user'</span>, JSON.<span class="fn">stringify</span>(user));

<span class="kw">const</span> saved = JSON.<span class="fn">parse</span>(
  localStorage.<span class="fn">getItem</span>(<span class="str">'user'</span>) ?? <span class="str">'null'</span>
);

<span class="cmt">// Helper yang aman</span>
<span class="kw">function</span> <span class="fn">simpan</span>(key, val) {
  <span class="kw">try</span> {
    localStorage.<span class="fn">setItem</span>(key, JSON.<span class="fn">stringify</span>(val));
  } <span class="kw">catch</span> (e) { console.<span class="fn">warn</span>(<span class="str">'Storage penuh'</span>); }
}` },
              tip: { type: 'warn', text: '⚠️ Jangan simpan data sensitif (password, token) di localStorage — bisa dibaca oleh JavaScript apapun di halaman yang sama (XSS risk).' }
            }
          ]
        }
      }
    ]
  },

  // ══════════════════════════════════════════
  // PHP BACKEND DEVELOPMENT
  // ══════════════════════════════════════════
  {
    id: 'php', color: 'purple', icon: 'PHP', category: 'backend', level: 'Menengah',
    title: 'PHP Backend Development',
    desc: 'Bangun logika sisi server dengan PHP: sintaks dasar, OOP, session, form handling, dan koneksi database.',
    topics: ['Pengenalan PHP', 'Sintaks & Tipe Data', 'Control Flow', 'Array & Loop', 'Function', 'OOP', 'Form Handling', 'Session & Cookie', 'PDO & MySQLi'],
    duration: '5-6 jam',
    resources: [
      { type: 'docs',    name: 'PHP Manual Resmi',             url: 'php.net/manual/en' },
      { type: 'article', name: 'PHP The Right Way',            url: 'phptherightway.com' },
      { type: 'tool',    name: 'XAMPP (Local Server)',         url: 'apachefriends.org/download.html' },
      { type: 'tool',    name: 'PHP Sandbox (Online Runner)',  url: 'sandbox.onlinephpfunctions.com' },
      { type: 'article', name: 'W3Schools PHP Tutorial',      url: 'w3schools.com/php' },
      { type: 'docs',    name: 'Composer (Package Manager)',   url: 'getcomposer.org/doc' },
    ],
    roadmap: [
      {
        step: '01', id: 'php-intro', title: 'Pengenalan PHP',
        desc: 'Apa itu PHP, cara kerja server-side, dan setup lingkungan.',
        materi: {
          intro: 'PHP (Hypertext Preprocessor) adalah bahasa scripting sisi server yang paling banyak digunakan di web. PHP berjalan di server dan menghasilkan HTML yang dikirim ke browser. Berbeda dengan JavaScript yang berjalan di sisi klien, PHP dieksekusi sepenuhnya di server.',
          sections: [
            {
              title: '🖥️ Bagaimana PHP Bekerja?',
              content: 'Ketika browser meminta halaman .php, server menjalankan kode PHP, menghasilkan output HTML, lalu mengirimkannya ke browser. Browser tidak pernah melihat kode PHP — hanya melihat hasilnya.',
              tip: { type: 'note', text: '📌 Alur: Browser → Request .php → Server jalankan PHP → Hasilkan HTML → Kirim ke Browser.' }
            },
            {
              title: '⚙️ Setup dengan XAMPP',
              content: 'XAMPP adalah paket instalasi yang mencakup Apache (web server), MySQL (database), dan PHP. Ideal untuk belajar di komputer lokal.',
              code: { lang: 'php', code: `<span class="cmt">// File pertama: hello.php</span>
<span class="tag">&lt;?php</span>
  <span class="fn">echo</span> <span class="str">"Halo Dunia!"</span>;
  <span class="fn">echo</span> <span class="str">"&lt;br&gt;"</span>;

  <span class="cmt">// phpinfo() menampilkan info PHP</span>
  <span class="fn">phpinfo</span>();
<span class="tag">?&gt;</span>` },
              tip: { type: 'tip', text: '💡 Simpan file di folder htdocs XAMPP (misal: C:\\xampp\\htdocs\\latihan\\hello.php) lalu akses lewat http://localhost/latihan/hello.php' }
            }
          ]
        }
      },
      {
        step: '02', id: 'php-syntax', title: 'Sintaks & Tipe Data',
        desc: 'Variabel, tipe data, string, dan echo/print.',
        materi: {
          intro: 'PHP menggunakan sintaks yang mirip C/Java. Variabel dimulai dengan tanda $, dan tidak perlu deklarasi tipe data karena PHP bersifat loosely typed (tipe ditentukan otomatis).',
          sections: [
            {
              title: '📦 Variabel & Tipe Data',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// Variabel selalu diawali $</span>
<span class="var">$nama</span>    = <span class="str">"Budi"</span>;          <span class="cmt">// String</span>
<span class="var">$umur</span>    = <span class="num">20</span>;             <span class="cmt">// Integer</span>
<span class="var">$tinggi</span>  = <span class="num">172.5</span>;          <span class="cmt">// Float</span>
<span class="var">$aktif</span>   = <span class="kw">true</span>;           <span class="cmt">// Boolean</span>
<span class="var">$kosong</span>  = <span class="kw">null</span>;           <span class="cmt">// Null</span>

<span class="cmt">// Cek tipe data</span>
<span class="fn">var_dump</span>(<span class="var">$nama</span>);   <span class="cmt">// string(4) "Budi"</span>
<span class="fn">gettype</span>(<span class="var">$umur</span>);   <span class="cmt">// "integer"</span>
<span class="fn">is_string</span>(<span class="var">$nama</span>); <span class="cmt">// true</span>
<span class="tag">?&gt;</span>` }
            },
            {
              title: '✂️ String & Manipulasi',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="var">$nama</span> = <span class="str">"Budi Santoso"</span>;

<span class="cmt">// Fungsi string umum</span>
<span class="fn">strlen</span>(<span class="var">$nama</span>);              <span class="cmt">// 12</span>
<span class="fn">strtoupper</span>(<span class="var">$nama</span>);         <span class="cmt">// "BUDI SANTOSO"</span>
<span class="fn">strtolower</span>(<span class="var">$nama</span>);         <span class="cmt">// "budi santoso"</span>
<span class="fn">str_replace</span>(<span class="str">"Budi"</span>, <span class="str">"Ani"</span>, <span class="var">$nama</span>); <span class="cmt">// "Ani Santoso"</span>
<span class="fn">substr</span>(<span class="var">$nama</span>, <span class="num">0</span>, <span class="num">4</span>);        <span class="cmt">// "Budi"</span>
<span class="fn">trim</span>(<span class="str">"  spasi  "</span>);          <span class="cmt">// "spasi"</span>

<span class="cmt">// String interpolation dengan double quote</span>
<span class="var">$pesan</span> = <span class="str">"Halo, <span class="var">{$nama}</span>!"</span>;

<span class="cmt">// Heredoc (multi-line)</span>
<span class="var">$html</span> = <span class="kw">&lt;&lt;&lt;EOT</span>
  <span class="tag">&lt;h1&gt;</span>Judul<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;p&gt;</span>Nama: <span class="var">{$nama}</span><span class="tag">&lt;/p&gt;</span>
<span class="kw">EOT;</span>
<span class="tag">?&gt;</span>` },
              tip: { type: 'tip', text: '💡 Gunakan double quote ("") jika ada variabel di dalam string. Gunakan single quote (\'\') jika tidak ada variabel — sedikit lebih cepat.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'php-control', title: 'Control Flow',
        desc: 'If/else, switch, dan perulangan (for, while, foreach).',
        materi: {
          intro: 'Control flow menentukan alur eksekusi program. PHP memiliki struktur kondisional dan perulangan yang mirip dengan bahasa C/JavaScript.',
          sections: [
            {
              title: '🔀 Kondisi & Perulangan',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="var">$nilai</span> = <span class="num">85</span>;

<span class="cmt">// if / elseif / else</span>
<span class="kw">if</span> (<span class="var">$nilai</span> >= <span class="num">90</span>) {
  <span class="fn">echo</span> <span class="str">"A"</span>;
} <span class="kw">elseif</span> (<span class="var">$nilai</span> >= <span class="num">80</span>) {
  <span class="fn">echo</span> <span class="str">"B"</span>;
} <span class="kw">else</span> {
  <span class="fn">echo</span> <span class="str">"C"</span>;
}

<span class="cmt">// for loop</span>
<span class="kw">for</span> (<span class="var">$i</span> = <span class="num">1</span>; <span class="var">$i</span> <= <span class="num">5</span>; <span class="var">$i</span>++) {
  <span class="fn">echo</span> <span class="var">$i</span> . <span class="str">" "</span>;
}

<span class="cmt">// foreach — untuk array</span>
<span class="var">$buah</span> = [<span class="str">"apel"</span>, <span class="str">"mangga"</span>, <span class="str">"jeruk"</span>];
<span class="kw">foreach</span> (<span class="var">$buah</span> <span class="kw">as</span> <span class="var">$item</span>) {
  <span class="fn">echo</span> <span class="var">$item</span> . <span class="str">"&lt;br&gt;"</span>;
}

<span class="cmt">// while</span>
<span class="var">$hitung</span> = <span class="num">0</span>;
<span class="kw">while</span> (<span class="var">$hitung</span> < <span class="num">3</span>) {
  <span class="fn">echo</span> <span class="var">$hitung</span>;
  <span class="var">$hitung</span>++;
}
<span class="tag">?&gt;</span>` }
            }
          ]
        }
      },
      {
        step: '04', id: 'php-array', title: 'Array & Fungsi Array',
        desc: 'Array indexed, associative, multidimensi, dan fungsi array.',
        materi: {
          intro: 'Array PHP sangat fleksibel — bisa berupa indexed (numerik), associative (key-value), atau multidimensi. PHP menyediakan puluhan fungsi bawaan untuk manipulasi array.',
          sections: [
            {
              title: '📋 Jenis Array PHP',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// Array Indexed</span>
<span class="var">$warna</span> = [<span class="str">"merah"</span>, <span class="str">"hijau"</span>, <span class="str">"biru"</span>];
<span class="fn">echo</span> <span class="var">$warna</span>[<span class="num">0</span>]; <span class="cmt">// merah</span>

<span class="cmt">// Array Associative (key => value)</span>
<span class="var">$siswa</span> = [
  <span class="str">"nama"</span>  => <span class="str">"Budi"</span>,
  <span class="str">"umur"</span>  => <span class="num">20</span>,
  <span class="str">"kelas"</span> => <span class="str">"XII RPL"</span>
];
<span class="fn">echo</span> <span class="var">$siswa</span>[<span class="str">"nama"</span>]; <span class="cmt">// Budi</span>

<span class="cmt">// Fungsi array penting</span>
<span class="fn">count</span>(<span class="var">$warna</span>);             <span class="cmt">// 3</span>
<span class="fn">array_push</span>(<span class="var">$warna</span>, <span class="str">"kuning"</span>); <span class="cmt">// tambah di akhir</span>
<span class="fn">array_pop</span>(<span class="var">$warna</span>);         <span class="cmt">// hapus elemen terakhir</span>
<span class="fn">in_array</span>(<span class="str">"merah"</span>, <span class="var">$warna</span>); <span class="cmt">// true</span>
<span class="fn">sort</span>(<span class="var">$warna</span>);               <span class="cmt">// urutkan ascending</span>
<span class="fn">array_map</span>(<span class="str">"strtoupper"</span>, <span class="var">$warna</span>); <span class="cmt">// transformasi</span>
<span class="fn">array_filter</span>(<span class="var">$warna</span>, fn(<span class="var">$v</span>) => <span class="fn">strlen</span>(<span class="var">$v</span>) > <span class="num">4</span>);
<span class="tag">?&gt;</span>` },
              tip: { type: 'tip', text: '💡 array_map(), array_filter(), dan array_reduce() adalah pendekatan fungsional PHP — lebih bersih dari loop manual.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'php-function', title: 'Fungsi & Scope',
        desc: 'Deklarasi fungsi, parameter, return value, dan scope variabel.',
        materi: {
          intro: 'Fungsi adalah blok kode yang dapat digunakan ulang. PHP mendukung parameter default, type hints, variadic arguments, dan anonymous function (closure).',
          sections: [
            {
              title: '🔧 Deklarasi & Tipe Fungsi',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// Fungsi dasar</span>
<span class="kw">function</span> <span class="fn">sapa</span>(<span class="kw">string</span> <span class="var">$nama</span>, <span class="kw">int</span> <span class="var">$umur</span> = <span class="num">0</span>): <span class="kw">string</span> {
  <span class="kw">return</span> <span class="str">"Halo <span class="var">{$nama}</span>, umur <span class="var">{$umur}</span>!"</span>;
}
<span class="fn">echo</span> <span class="fn">sapa</span>(<span class="str">"Budi"</span>, <span class="num">20</span>);

<span class="cmt">// Variadic arguments (...)</span>
<span class="kw">function</span> <span class="fn">jumlah</span>(<span class="kw">int</span> ...<span class="var">$angka</span>): <span class="kw">int</span> {
  <span class="kw">return</span> <span class="fn">array_sum</span>(<span class="var">$angka</span>);
}
<span class="fn">echo</span> <span class="fn">jumlah</span>(<span class="num">1</span>, <span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>); <span class="cmt">// 10</span>

<span class="cmt">// Arrow function (PHP 7.4+)</span>
<span class="var">$kali</span> = fn(<span class="var">$a</span>, <span class="var">$b</span>) => <span class="var">$a</span> * <span class="var">$b</span>;
<span class="fn">echo</span> <span class="var">$kali</span>(<span class="num">3</span>, <span class="num">4</span>); <span class="cmt">// 12</span>

<span class="cmt">// Scope — variabel global vs lokal</span>
<span class="var">$global</span> = <span class="str">"luar"</span>;
<span class="kw">function</span> <span class="fn">tes</span>() {
  <span class="kw">global</span> <span class="var">$global</span>; <span class="cmt">// pakai keyword global</span>
  <span class="fn">echo</span> <span class="var">$global</span>;
}
<span class="tag">?&gt;</span>` },
              tip: { type: 'note', text: '📌 Gunakan type hints (string, int, array, dll) sejak PHP 7 untuk kode yang lebih aman dan mudah dibaca.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'php-oop', title: 'OOP — Class & Object',
        desc: 'Class, property, method, constructor, dan inheritance.',
        materi: {
          intro: 'Object-Oriented Programming (OOP) di PHP memungkinkan kamu mengelompokkan data (property) dan fungsi (method) dalam sebuah class. OOP membuat kode lebih terstruktur dan mudah dikelola.',
          sections: [
            {
              title: '🏛️ Class, Property & Method',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="kw">class</span> <span class="fn">Mahasiswa</span> {
  <span class="cmt">// Property</span>
  <span class="kw">public</span>    <span class="kw">string</span> <span class="var">$nama</span>;
  <span class="kw">protected</span> <span class="kw">int</span>    <span class="var">$umur</span>;
  <span class="kw">private</span>   <span class="kw">float</span>  <span class="var">$ipk</span>;

  <span class="cmt">// Constructor</span>
  <span class="kw">public function</span> <span class="fn">__construct</span>(<span class="kw">string</span> <span class="var">$nama</span>, <span class="kw">int</span> <span class="var">$umur</span>, <span class="kw">float</span> <span class="var">$ipk</span>) {
    <span class="var">$this</span>->nama = <span class="var">$nama</span>;
    <span class="var">$this</span>->umur = <span class="var">$umur</span>;
    <span class="var">$this</span>->ipk  = <span class="var">$ipk</span>;
  }

  <span class="cmt">// Method</span>
  <span class="kw">public function</span> <span class="fn">getInfo</span>(): <span class="kw">string</span> {
    <span class="kw">return</span> <span class="str">"<span class="var">{$this->nama}</span>, IPK: <span class="var">{$this->ipk}</span>"</span>;
  }
}

<span class="cmt">// Inheritance</span>
<span class="kw">class</span> <span class="fn">MahasiswaBerprestasi</span> <span class="kw">extends</span> <span class="fn">Mahasiswa</span> {
  <span class="kw">public function</span> <span class="fn">getInfo</span>(): <span class="kw">string</span> {
    <span class="kw">return</span> <span class="kw">parent</span>::<span class="fn">getInfo</span>() . <span class="str">" ⭐ Berprestasi"</span>;
  }
}

<span class="var">$mhs</span> = <span class="kw">new</span> <span class="fn">Mahasiswa</span>(<span class="str">"Budi"</span>, <span class="num">20</span>, <span class="num">3.85</span>);
<span class="fn">echo</span> <span class="var">$mhs</span>-><span class="fn">getInfo</span>();
<span class="tag">?&gt;</span>` },
              tip: { type: 'tip', text: '💡 public = bisa diakses dari mana saja. protected = hanya class dan turunannya. private = hanya class itu sendiri.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'php-form', title: 'Form Handling',
        desc: 'Menerima data dari form HTML via $_GET dan $_POST.',
        materi: {
          intro: 'PHP sangat unggul dalam memproses form HTML. Data dari form dikirim ke server dan diakses melalui superglobal $_GET (method GET) atau $_POST (method POST).',
          sections: [
            {
              title: '📝 Memproses Form HTML',
              code: { lang: 'php', code: `<span class="cmt">&lt;!-- form.html --&gt;</span>
<span class="tag">&lt;form</span> <span class="atr">action</span>=<span class="val">"proses.php"</span> <span class="atr">method</span>=<span class="val">"POST"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;input</span> <span class="atr">type</span>=<span class="val">"text"</span> <span class="atr">name</span>=<span class="val">"nama"</span> <span class="atr">required</span><span class="tag">&gt;</span>
  <span class="tag">&lt;button</span> <span class="atr">type</span>=<span class="val">"submit"</span><span class="tag">&gt;</span>Kirim<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/form&gt;</span>

<span class="cmt">&lt;?php // proses.php ?&gt;</span>
<span class="tag">&lt;?php</span>
<span class="kw">if</span> (<span class="var">$_SERVER</span>[<span class="str">"REQUEST_METHOD"</span>] === <span class="str">"POST"</span>) {

  <span class="cmt">// Sanitasi input — WAJIB untuk keamanan</span>
  <span class="var">$nama</span> = <span class="fn">htmlspecialchars</span>(<span class="fn">trim</span>(<span class="var">$_POST</span>[<span class="str">"nama"</span>] ?? <span class="str">""</span>));

  <span class="kw">if</span> (<span class="fn">empty</span>(<span class="var">$nama</span>)) {
    <span class="fn">echo</span> <span class="str">"Nama wajib diisi!"</span>;
  } <span class="kw">else</span> {
    <span class="fn">echo</span> <span class="str">"Halo, <span class="var">{$nama}</span>!"</span>;
  }
}
<span class="tag">?&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ SELALU sanitasi input dari user dengan htmlspecialchars() untuk mencegah XSS, dan gunakan prepared statements untuk query database.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'php-session', title: 'Session & Cookie',
        desc: 'Menyimpan data user antar request dengan session dan cookie.',
        materi: {
          intro: 'HTTP bersifat stateless — setiap request berdiri sendiri. Session dan cookie memungkinkan server "mengingat" data antar request, seperti status login pengguna.',
          sections: [
            {
              title: '🔐 Session & Cookie',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// SESSION — disimpan di server</span>
<span class="fn">session_start</span>(); <span class="cmt">// harus di baris pertama!</span>

<span class="var">$_SESSION</span>[<span class="str">"user_id"</span>]   = <span class="num">42</span>;
<span class="var">$_SESSION</span>[<span class="str">"username"</span>]  = <span class="str">"Budi"</span>;
<span class="var">$_SESSION</span>[<span class="str">"is_logged"</span>] = <span class="kw">true</span>;

<span class="cmt">// Cek session</span>
<span class="kw">if</span> (<span class="fn">isset</span>(<span class="var">$_SESSION</span>[<span class="str">"is_logged"</span>]) && <span class="var">$_SESSION</span>[<span class="str">"is_logged"</span>]) {
  <span class="fn">echo</span> <span class="str">"Halo, "</span> . <span class="var">$_SESSION</span>[<span class="str">"username"</span>];
}

<span class="cmt">// Hapus session (logout)</span>
<span class="fn">session_destroy</span>();

<span class="cmt">// COOKIE — disimpan di browser</span>
<span class="fn">setcookie</span>(<span class="str">"tema"</span>, <span class="str">"dark"</span>, <span class="fn">time</span>() + (<span class="num">86400</span> * <span class="num">30</span>), <span class="str">"/"</span>);
<span class="cmt">// nama,  nilai,  kedaluwarsa (30 hari), path</span>

<span class="fn">echo</span> <span class="var">$_COOKIE</span>[<span class="str">"tema"</span>] ?? <span class="str">"light"</span>;
<span class="tag">?&gt;</span>` },
              tip: { type: 'note', text: '📌 Session lebih aman dari cookie karena data disimpan di server. Cookie cocok untuk preferensi non-sensitif seperti tema. Jangan simpan password di cookie!' }
            }
          ]
        }
      },
      {
        step: '09', id: 'php-pdo', title: 'Koneksi Database (PDO)',
        desc: 'Menghubungkan PHP ke MySQL dengan PDO dan prepared statements.',
        materi: {
          intro: 'PDO (PHP Data Objects) adalah cara modern dan aman untuk berinteraksi dengan database di PHP. PDO mendukung banyak jenis database dan wajib menggunakan prepared statements untuk mencegah SQL Injection.',
          sections: [
            {
              title: '🗄️ Koneksi & Query dengan PDO',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="kw">try</span> {
  <span class="cmt">// Koneksi ke MySQL</span>
  <span class="var">$pdo</span> = <span class="kw">new</span> <span class="fn">PDO</span>(
    <span class="str">"mysql:host=localhost;dbname=sekolah;charset=utf8mb4"</span>,
    <span class="str">"root"</span>,    <span class="cmt">// username</span>
    <span class="str">""</span>,         <span class="cmt">// password</span>
    [PDO::<span class="var">ATTR_ERRMODE</span> => PDO::<span class="var">ERRMODE_EXCEPTION</span>]
  );

  <span class="cmt">// SELECT dengan prepared statement</span>
  <span class="var">$stmt</span> = <span class="var">$pdo</span>-><span class="fn">prepare</span>(<span class="str">"SELECT * FROM siswa WHERE kelas = :kelas"</span>);
  <span class="var">$stmt</span>-><span class="fn">execute</span>([<span class="str">":kelas"</span> => <span class="str">"XII RPL"</span>]);
  <span class="var">$siswa</span> = <span class="var">$stmt</span>-><span class="fn">fetchAll</span>(PDO::<span class="var">FETCH_ASSOC</span>);

  <span class="kw">foreach</span> (<span class="var">$siswa</span> <span class="kw">as</span> <span class="var">$row</span>) {
    <span class="fn">echo</span> <span class="var">$row</span>[<span class="str">"nama"</span>] . <span class="str">"&lt;br&gt;"</span>;
  }

  <span class="cmt">// INSERT dengan prepared statement</span>
  <span class="var">$ins</span> = <span class="var">$pdo</span>-><span class="fn">prepare</span>(
    <span class="str">"INSERT INTO siswa (nama, kelas) VALUES (:nama, :kelas)"</span>
  );
  <span class="var">$ins</span>-><span class="fn">execute</span>([<span class="str">":nama"</span> => <span class="str">"Budi"</span>, <span class="str">":kelas"</span> => <span class="str">"X RPL"</span>]);

} <span class="kw">catch</span> (PDOException <span class="var">$e</span>) {
  <span class="fn">die</span>(<span class="str">"Koneksi gagal: "</span> . <span class="var">$e</span>-><span class="fn">getMessage</span>());
}
<span class="tag">?&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ JANGAN pernah langsung memasukkan variabel ke query SQL (contoh: "SELECT * FROM siswa WHERE nama = $nama"). Ini mengundang SQL Injection! Selalu gunakan prepared statements.' }
            }
          ]
        }
      }
    ]
  },

  // ══════════════════════════════════════════
  // MYSQL & DATABASE
  // ══════════════════════════════════════════
  {
    id: 'mysql', color: 'orange', icon: 'SQL', category: 'backend', level: 'Menengah',
    title: 'MySQL & Database',
    desc: 'Pelajari database relasional, query SQL lengkap, desain tabel, relasi, JOIN, agregasi, dan normalisasi.',
    topics: ['Pengenalan Database', 'DDL — Struktur', 'DML — Manipulasi', 'WHERE & Filter', 'JOIN Tabel', 'Agregasi & GROUP BY', 'Index & Performa', 'Relasi & Foreign Key', 'Normalisasi'],
    duration: '4-5 jam',
    resources: [
      { type: 'docs',    name: 'MySQL Official Documentation',    url: 'dev.mysql.com/doc/refman/8.0/en' },
      { type: 'tool',    name: 'phpMyAdmin (GUI Database)',       url: 'phpmyadmin.net' },
      { type: 'tool',    name: 'DB Fiddle (Online SQL Sandbox)',  url: 'dbfiddle.uk' },
      { type: 'tool',    name: 'DB Diagram (ERD Design)',         url: 'dbdiagram.io' },
      { type: 'article', name: 'W3Schools SQL Tutorial',         url: 'w3schools.com/sql' },
      { type: 'article', name: 'MySQL Tutorial (mysqltutorial)', url: 'mysqltutorial.org' },
    ],
    roadmap: [
      {
        step: '01', id: 'sql-intro', title: 'Pengenalan Database Relasional',
        desc: 'Apa itu RDBMS, tabel, kolom, baris, dan konsep dasar.',
        materi: {
          intro: 'Database relasional menyimpan data dalam bentuk tabel (relasi) yang saling berhubungan. MySQL adalah sistem manajemen database relasional (RDBMS) open-source yang paling populer, digunakan oleh Facebook, Twitter, dan jutaan website lainnya.',
          sections: [
            {
              title: '🗄️ Konsep Dasar',
              list: [
                '<strong>Database</strong> — Kumpulan tabel yang saling berhubungan',
                '<strong>Tabel</strong> — Struktur data dalam baris dan kolom (seperti spreadsheet)',
                '<strong>Kolom (Field)</strong> — Atribut data (nama, umur, email)',
                '<strong>Baris (Record)</strong> — Satu entri data',
                '<strong>Primary Key</strong> — Kolom unik pengenal setiap baris',
                '<strong>Foreign Key</strong> — Kolom yang merujuk Primary Key tabel lain'
              ],
              tip: { type: 'note', text: '📌 Hubungan antar tabel inilah yang membuat database relasional powerful. Data tidak duplikat — cukup disimpan sekali dan dihubungkan dengan foreign key.' }
            },
            {
              title: '🚀 Setup & Akses MySQL',
              code: { lang: 'sql', code: `<span class="cmt">-- Akses MySQL via terminal</span>
<span class="cmt">-- mysql -u root -p</span>

<span class="cmt">-- Lihat semua database</span>
<span class="kw">SHOW</span> <span class="kw">DATABASES</span>;

<span class="cmt">-- Buat dan pilih database</span>
<span class="kw">CREATE DATABASE</span> sekolah;
<span class="kw">USE</span> sekolah;

<span class="cmt">-- Lihat semua tabel di database aktif</span>
<span class="kw">SHOW</span> <span class="kw">TABLES</span>;` }
            }
          ]
        }
      },
      {
        step: '02', id: 'sql-ddl', title: 'DDL — Struktur Database',
        desc: 'CREATE TABLE, ALTER TABLE, DROP, dan tipe data kolom.',
        materi: {
          intro: 'DDL (Data Definition Language) adalah perintah SQL untuk mendefinisikan struktur database: membuat tabel, mengubah struktur, dan menghapusnya.',
          sections: [
            {
              title: '🏗️ CREATE TABLE & Tipe Data',
              code: { lang: 'sql', code: `<span class="cmt">-- Membuat tabel siswa</span>
<span class="kw">CREATE TABLE</span> siswa (
  id       <span class="kw">INT</span>          <span class="kw">AUTO_INCREMENT PRIMARY KEY</span>,
  nama     <span class="kw">VARCHAR</span>(<span class="num">100</span>) <span class="kw">NOT NULL</span>,
  email    <span class="kw">VARCHAR</span>(<span class="num">150</span>) <span class="kw">UNIQUE</span>,
  kelas    <span class="kw">VARCHAR</span>(<span class="num">20</span>),
  nilai    <span class="kw">DECIMAL</span>(<span class="num">5</span>,<span class="num">2</span>) <span class="kw">DEFAULT</span> <span class="num">0.00</span>,
  aktif    <span class="kw">TINYINT</span>(<span class="num">1</span>)   <span class="kw">DEFAULT</span> <span class="num">1</span>,
  dibuat   <span class="kw">TIMESTAMP</span>    <span class="kw">DEFAULT CURRENT_TIMESTAMP</span>
);

<span class="cmt">-- Ubah struktur tabel</span>
<span class="kw">ALTER TABLE</span> siswa <span class="kw">ADD COLUMN</span> telepon <span class="kw">VARCHAR</span>(<span class="num">15</span>);
<span class="kw">ALTER TABLE</span> siswa <span class="kw">MODIFY COLUMN</span> nama <span class="kw">VARCHAR</span>(<span class="num">150</span>);
<span class="kw">ALTER TABLE</span> siswa <span class="kw">DROP COLUMN</span> aktif;

<span class="cmt">-- Lihat struktur tabel</span>
<span class="kw">DESCRIBE</span> siswa;

<span class="cmt">-- Hapus tabel (hati-hati!)</span>
<span class="kw">DROP TABLE IF EXISTS</span> siswa;` },
              tip: { type: 'tip', text: '💡 Tipe data umum: INT (bilangan bulat), VARCHAR(n) (teks maks n karakter), TEXT (teks panjang), DECIMAL(p,s) (desimal), DATE, DATETIME, BOOLEAN/TINYINT(1).' }
            }
          ]
        }
      },
      {
        step: '03', id: 'sql-dml', title: 'DML — Manipulasi Data',
        desc: 'INSERT, SELECT, UPDATE, DELETE — operasi CRUD dasar.',
        materi: {
          intro: 'DML (Data Manipulation Language) adalah perintah SQL untuk mengoperasikan data: menambah, membaca, mengubah, dan menghapus. Ini adalah inti dari semua operasi database.',
          sections: [
            {
              title: '✏️ CRUD Dasar',
              code: { lang: 'sql', code: `<span class="cmt">-- CREATE: INSERT data baru</span>
<span class="kw">INSERT INTO</span> siswa (nama, email, kelas, nilai)
<span class="kw">VALUES</span>
  (<span class="str">'Budi Santoso'</span>, <span class="str">'budi@mail.com'</span>, <span class="str">'XII RPL'</span>, <span class="num">88.50</span>),
  (<span class="str">'Ani Lestari'</span>,  <span class="str">'ani@mail.com'</span>,  <span class="str">'XII RPL'</span>, <span class="num">92.00</span>),
  (<span class="str">'Citra Dewi'</span>,   <span class="str">'citra@mail.com'</span>,<span class="str">'XI IPA'</span>,  <span class="num">78.75</span>);

<span class="cmt">-- READ: SELECT data</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa;
<span class="kw">SELECT</span> nama, email <span class="kw">FROM</span> siswa;

<span class="cmt">-- UPDATE: ubah data</span>
<span class="kw">UPDATE</span> siswa
<span class="kw">SET</span>   nilai = <span class="num">95.00</span>, kelas = <span class="str">'XII RPL 2'</span>
<span class="kw">WHERE</span> id = <span class="num">1</span>;

<span class="cmt">-- DELETE: hapus data</span>
<span class="kw">DELETE FROM</span> siswa <span class="kw">WHERE</span> id = <span class="num">3</span>;` },
              tip: { type: 'warn', text: '⚠️ SELALU sertakan WHERE saat UPDATE dan DELETE! UPDATE tanpa WHERE akan mengubah SEMUA baris, DELETE tanpa WHERE akan menghapus SEMUA data.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'sql-where', title: 'WHERE, ORDER BY & LIMIT',
        desc: 'Filter, pengurutan, LIKE, IN, BETWEEN, dan pembatasan data.',
        materi: {
          intro: 'Klausa WHERE memfilter baris yang dikembalikan. ORDER BY untuk pengurutan, LIMIT untuk membatasi jumlah baris. Ketiganya sering digunakan bersama.',
          sections: [
            {
              title: '🔍 Filter & Pengurutan',
              code: { lang: 'sql', code: `<span class="cmt">-- WHERE dengan berbagai kondisi</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> nilai >= <span class="num">80</span>;
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> kelas = <span class="str">'XII RPL'</span> <span class="kw">AND</span> nilai > <span class="num">85</span>;
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> kelas = <span class="str">'XII RPL'</span> <span class="kw">OR</span>  kelas = <span class="str">'XI IPA'</span>;

<span class="cmt">-- LIKE — pencarian pola</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> nama <span class="kw">LIKE</span> <span class="str">'B%'</span>;     <span class="cmt">-- diawali B</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> email <span class="kw">LIKE</span> <span class="str">'%@gmail%'</span>; <span class="cmt">-- mengandung @gmail</span>

<span class="cmt">-- IN — salah satu dari daftar</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> kelas <span class="kw">IN</span> (<span class="str">'XII RPL'</span>, <span class="str">'XI IPA'</span>);

<span class="cmt">-- BETWEEN — rentang nilai</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> nilai <span class="kw">BETWEEN</span> <span class="num">75</span> <span class="kw">AND</span> <span class="num">90</span>;

<span class="cmt">-- ORDER BY & LIMIT</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">ORDER BY</span> nilai <span class="kw">DESC LIMIT</span> <span class="num">5</span>;
<span class="cmt">-- 5 siswa dengan nilai tertinggi</span>

<span class="cmt">-- OFFSET untuk paginasi</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">LIMIT</span> <span class="num">10</span> <span class="kw">OFFSET</span> <span class="num">20</span>; <span class="cmt">-- halaman 3</span>` }
            }
          ]
        }
      },
      {
        step: '05', id: 'sql-join', title: 'JOIN Tabel',
        desc: 'INNER JOIN, LEFT JOIN, RIGHT JOIN — menghubungkan data antar tabel.',
        materi: {
          intro: 'JOIN menggabungkan baris dari dua atau lebih tabel berdasarkan kolom yang berhubungan. Ini adalah fitur terpenting dari database relasional.',
          sections: [
            {
              title: '🔗 Jenis-jenis JOIN',
              code: { lang: 'sql', code: `<span class="cmt">-- Setup: tabel kelas dan siswa</span>
<span class="cmt">-- kelas: id, nama_kelas, wali_kelas</span>
<span class="cmt">-- siswa: id, nama, kelas_id (FK)</span>

<span class="cmt">-- INNER JOIN — hanya baris yang cocok di kedua tabel</span>
<span class="kw">SELECT</span> s.nama, k.nama_kelas, k.wali_kelas
<span class="kw">FROM</span>  siswa   s
<span class="kw">INNER JOIN</span> kelas k <span class="kw">ON</span> s.kelas_id = k.id;

<span class="cmt">-- LEFT JOIN — semua baris kiri + cocok dari kanan</span>
<span class="cmt">-- Siswa tanpa kelas tetap muncul (kelas_id NULL)</span>
<span class="kw">SELECT</span> s.nama, k.nama_kelas
<span class="kw">FROM</span>  siswa s
<span class="kw">LEFT JOIN</span> kelas k <span class="kw">ON</span> s.kelas_id = k.id;

<span class="cmt">-- RIGHT JOIN — kebalikan LEFT JOIN</span>
<span class="cmt">-- Semua kelas muncul, meski tidak ada siswanya</span>
<span class="kw">SELECT</span> s.nama, k.nama_kelas
<span class="kw">FROM</span>  siswa s
<span class="kw">RIGHT JOIN</span> kelas k <span class="kw">ON</span> s.kelas_id = k.id;` },
              tip: { type: 'tip', text: '💡 INNER JOIN paling sering digunakan. Gunakan alias (s, k) agar query lebih singkat dan mudah dibaca.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'sql-aggregate', title: 'Agregasi & GROUP BY',
        desc: 'COUNT, SUM, AVG, MAX, MIN, GROUP BY, dan HAVING.',
        materi: {
          intro: 'Fungsi agregasi menghitung nilai dari sekumpulan baris. GROUP BY mengelompokkan data sebelum diagregasi. HAVING memfilter hasil GROUP BY (seperti WHERE tapi untuk grup).',
          sections: [
            {
              title: '📊 Fungsi Agregasi',
              code: { lang: 'sql', code: `<span class="cmt">-- Fungsi dasar</span>
<span class="kw">SELECT COUNT</span>(*) <span class="kw">AS</span> total_siswa  <span class="kw">FROM</span> siswa;
<span class="kw">SELECT AVG</span>(nilai) <span class="kw">AS</span> rata_rata  <span class="kw">FROM</span> siswa;
<span class="kw">SELECT MAX</span>(nilai) <span class="kw">AS</span> nilai_max  <span class="kw">FROM</span> siswa;
<span class="kw">SELECT MIN</span>(nilai) <span class="kw">AS</span> nilai_min  <span class="kw">FROM</span> siswa;
<span class="kw">SELECT SUM</span>(nilai) <span class="kw">AS</span> total      <span class="kw">FROM</span> siswa;

<span class="cmt">-- GROUP BY — statistik per kelas</span>
<span class="kw">SELECT</span>
  kelas,
  <span class="kw">COUNT</span>(*) <span class="kw">AS</span> jumlah,
  <span class="kw">AVG</span>(nilai) <span class="kw">AS</span> rata_rata,
  <span class="kw">MAX</span>(nilai) <span class="kw">AS</span> nilai_max
<span class="kw">FROM</span>  siswa
<span class="kw">GROUP BY</span> kelas
<span class="kw">ORDER BY</span> rata_rata <span class="kw">DESC</span>;

<span class="cmt">-- HAVING — filter setelah GROUP BY</span>
<span class="cmt">-- Tampilkan kelas yang rata-ratanya di atas 80</span>
<span class="kw">SELECT</span> kelas, <span class="kw">AVG</span>(nilai) <span class="kw">AS</span> rata
<span class="kw">FROM</span>  siswa
<span class="kw">GROUP BY</span> kelas
<span class="kw">HAVING</span>   rata > <span class="num">80</span>;` },
              tip: { type: 'note', text: '📌 WHERE dieksekusi SEBELUM GROUP BY, HAVING dieksekusi SESUDAH GROUP BY. Jadi: WHERE untuk filter baris, HAVING untuk filter hasil grup.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'sql-index', title: 'Index & Optimasi',
        desc: 'Index untuk mempercepat query, EXPLAIN, dan best practice.',
        materi: {
          intro: 'Index membuat database membuat struktur data khusus yang mempercepat pencarian. Tanpa index, MySQL harus membaca seluruh tabel (full table scan) untuk setiap query.',
          sections: [
            {
              title: '⚡ Membuat & Menganalisis Index',
              code: { lang: 'sql', code: `<span class="cmt">-- Buat index pada kolom yang sering di-WHERE</span>
<span class="kw">CREATE INDEX</span> idx_kelas <span class="kw">ON</span> siswa(kelas);
<span class="kw">CREATE INDEX</span> idx_nama  <span class="kw">ON</span> siswa(nama);

<span class="cmt">-- UNIQUE index</span>
<span class="kw">CREATE UNIQUE INDEX</span> idx_email <span class="kw">ON</span> siswa(email);

<span class="cmt">-- Lihat index yang ada</span>
<span class="kw">SHOW INDEX FROM</span> siswa;

<span class="cmt">-- EXPLAIN — analisis performa query</span>
<span class="kw">EXPLAIN SELECT</span> * <span class="kw">FROM</span> siswa <span class="kw">WHERE</span> kelas = <span class="str">'XII RPL'</span>;
<span class="cmt">-- Perhatikan kolom: type, key, rows</span>
<span class="cmt">-- type=ref (pakai index) jauh lebih baik dari type=ALL</span>

<span class="cmt">-- Hapus index</span>
<span class="kw">DROP INDEX</span> idx_kelas <span class="kw">ON</span> siswa;` },
              tip: { type: 'tip', text: '💡 Buat index pada kolom yang sering dipakai di WHERE, JOIN ON, dan ORDER BY. Tapi terlalu banyak index juga memperlambat INSERT/UPDATE — buat secukupnya.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'sql-relasi', title: 'Relasi & Foreign Key',
        desc: 'One-to-many, many-to-many, dan integritas referensial.',
        materi: {
          intro: 'Relasi antar tabel adalah jantung dari database relasional. Foreign Key memastikan integritas referensial — data tidak bisa "yatim piatu" (orphan record).',
          sections: [
            {
              title: '🔗 Tipe Relasi & Foreign Key',
              code: { lang: 'sql', code: `<span class="cmt">-- One-to-Many: satu kelas punya banyak siswa</span>
<span class="kw">CREATE TABLE</span> kelas (
  id          <span class="kw">INT AUTO_INCREMENT PRIMARY KEY</span>,
  nama_kelas  <span class="kw">VARCHAR</span>(<span class="num">20</span>) <span class="kw">NOT NULL</span>,
  wali_kelas  <span class="kw">VARCHAR</span>(<span class="num">100</span>)
);

<span class="kw">CREATE TABLE</span> siswa (
  id        <span class="kw">INT AUTO_INCREMENT PRIMARY KEY</span>,
  nama      <span class="kw">VARCHAR</span>(<span class="num">100</span>) <span class="kw">NOT NULL</span>,
  kelas_id  <span class="kw">INT</span>,
  <span class="kw">FOREIGN KEY</span> (kelas_id)
    <span class="kw">REFERENCES</span> kelas(id)
    <span class="kw">ON DELETE SET NULL</span>
    <span class="kw">ON UPDATE CASCADE</span>
);

<span class="cmt">-- Many-to-Many: siswa ikut banyak ekskul</span>
<span class="kw">CREATE TABLE</span> ekskul (id <span class="kw">INT PRIMARY KEY</span>, nama <span class="kw">VARCHAR</span>(<span class="num">50</span>));

<span class="kw">CREATE TABLE</span> siswa_ekskul (
  siswa_id  <span class="kw">INT</span>,
  ekskul_id <span class="kw">INT</span>,
  <span class="kw">PRIMARY KEY</span>(siswa_id, ekskul_id),
  <span class="kw">FOREIGN KEY</span>(siswa_id)  <span class="kw">REFERENCES</span> siswa(id),
  <span class="kw">FOREIGN KEY</span>(ekskul_id) <span class="kw">REFERENCES</span> ekskul(id)
);` },
              tip: { type: 'note', text: '📌 ON DELETE CASCADE: jika kelas dihapus, semua siswa di kelas itu ikut terhapus. ON DELETE SET NULL: jika kelas dihapus, kelas_id siswa jadi NULL. Pilih sesuai kebutuhan.' }
            }
          ]
        }
      },
      {
        step: '09', id: 'sql-normalisasi', title: 'Normalisasi Database',
        desc: 'Konsep 1NF, 2NF, 3NF untuk desain database yang efisien.',
        materi: {
          intro: 'Normalisasi adalah proses mengorganisir database untuk mengurangi redundansi dan anomali data. Ada beberapa bentuk normal (Normal Form/NF) yang menjadi standar desain database.',
          sections: [
            {
              title: '📐 Bentuk Normal (Normal Form)',
              list: [
                '<strong>1NF (First Normal Form)</strong> — Setiap kolom hanya menyimpan satu nilai atomik (tidak ada kolom berisi daftar)',
                '<strong>2NF (Second Normal Form)</strong> — Sudah 1NF + setiap kolom non-PK bergantung penuh pada Primary Key (bukan hanya sebagian)',
                '<strong>3NF (Third Normal Form)</strong> — Sudah 2NF + tidak ada ketergantungan transitif (kolom non-PK tidak bergantung pada kolom non-PK lain)'
              ],
              tip: { type: 'tip', text: '💡 Normalisasi mengurangi duplikasi data. Tapi terlalu banyak normalisasi bisa memperlambat query karena butuh banyak JOIN. Seimbangkan antara normalisasi dan performa.' }
            },
            {
              title: '🧩 Contoh Normalisasi',
              code: { lang: 'sql', code: `<span class="cmt">-- ❌ TIDAK NORMAL — redundansi data</span>
<span class="cmt">-- tabel_order: id, nama_pelanggan, email, produk, harga_produk</span>
<span class="cmt">-- email dan harga_produk muncul berulang</span>

<span class="cmt">-- ✅ SUDAH NORMAL — pisahkan entitas berbeda</span>
<span class="cmt">-- tabel: pelanggan (id, nama, email)</span>
<span class="cmt">-- tabel: produk (id, nama_produk, harga)</span>
<span class="cmt">-- tabel: order (id, pelanggan_id, tanggal)</span>
<span class="cmt">-- tabel: order_detail (order_id, produk_id, qty)</span>

<span class="cmt">-- Setiap entitas punya tabel sendiri</span>
<span class="cmt">-- Hubungkan dengan Foreign Key</span>` }
            }
          ]
        }
      }
    ]
  },

  // ══════════════════════════════════════════
  // GIT & GITHUB
  // ══════════════════════════════════════════
  {
    id: 'git', color: 'orange', icon: 'GIT', category: 'tools', level: 'Pemula',
    title: 'Git & GitHub',
    desc: 'Kuasai version control dengan Git: commit, branching, merge, remote, pull request, dan kolaborasi tim di GitHub.',
    topics: ['Pengenalan Version Control', 'Install & Konfigurasi', 'Init, Add & Commit', 'Branching & Checkout', 'Merge & Rebase', 'Remote & GitHub', 'Pull Request & Review', 'GitHub Flow'],
    duration: '2-3 jam',
    resources: [
      { type: 'docs',    name: 'Pro Git Book (Gratis & Lengkap)', url: 'git-scm.com/book/en/v2' },
      { type: 'tool',    name: 'GitHub',                          url: 'github.com' },
      { type: 'article', name: 'Conventional Commits',           url: 'conventionalcommits.org' },
      { type: 'tool',    name: 'Learn Git Branching (Visual)',   url: 'learngitbranching.js.org' },
      { type: 'article', name: 'GitHub Docs — Quickstart',       url: 'docs.github.com/en/get-started/quickstart' },
      { type: 'tool',    name: 'GitHub Desktop (GUI)',            url: 'desktop.github.com' },
    ],
    roadmap: [
      {
        step: '01', id: 'git-intro', title: 'Apa itu Version Control?',
        desc: 'Masalah yang dipecahkan Git dan konsep dasar VCS.',
        materi: {
          intro: 'Version Control System (VCS) adalah sistem yang merekam perubahan file dari waktu ke waktu. Kamu bisa kembali ke versi sebelumnya, melihat siapa yang mengubah apa, dan bekerja paralel dengan tim. Git adalah VCS terdistribusi paling populer di dunia.',
          sections: [
            {
              title: '🤔 Masalah yang Dipecahkan Git',
              list: [
                '<strong>Backup otomatis</strong> — Setiap perubahan tersimpan, tidak perlu takut file terhapus',
                '<strong>Riwayat perubahan</strong> — Lihat siapa mengubah apa dan kapan (git log)',
                '<strong>Kolaborasi tim</strong> — Banyak orang bisa bekerja di file yang sama tanpa konflik besar',
                '<strong>Eksperimen aman</strong> — Coba fitur baru di branch terpisah, tidak merusak kode utama',
                '<strong>Rollback mudah</strong> — Kembali ke versi sebelumnya kapan saja'
              ],
              tip: { type: 'note', text: '📌 Git vs GitHub: Git adalah program version control yang berjalan lokal. GitHub adalah platform hosting repository Git di cloud untuk kolaborasi.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'git-setup', title: 'Install & Konfigurasi',
        desc: 'Install Git dan setting identitas user pertama kali.',
        materi: {
          intro: 'Sebelum mulai, Git harus diinstall dan dikonfigurasi dengan identitas kamu. Identitas ini akan tercatat di setiap commit yang kamu buat.',
          sections: [
            {
              title: '⚙️ Install & Konfigurasi Awal',
              code: { lang: 'bash', code: `<span class="cmt"># Install Git</span>
<span class="cmt"># Windows: download di git-scm.com/downloads</span>
<span class="cmt"># Mac:     brew install git</span>
<span class="cmt"># Linux:   sudo apt install git</span>

<span class="cmt"># Cek versi Git</span>
git --version

<span class="cmt"># Konfigurasi identitas (WAJIB sekali saja)</span>
git config --global user.name  <span class="str">"Nama Kamu"</span>
git config --global user.email <span class="str">"email@kamu.com"</span>

<span class="cmt"># Konfigurasi editor default (opsional)</span>
git config --global core.editor <span class="str">"code --wait"</span>  <span class="cmt"># VS Code</span>

<span class="cmt"># Lihat semua konfigurasi</span>
git config --list` },
              tip: { type: 'tip', text: '💡 Konfigurasi --global berlaku untuk semua repository di komputermu. Konfigurasi tanpa --global hanya berlaku untuk satu repository.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'git-basics', title: 'Init, Add & Commit',
        desc: 'Workflow dasar Git: staging area dan commit.',
        materi: {
          intro: 'Workflow dasar Git terdiri dari tiga area: Working Directory (file yang sedang kamu edit), Staging Area (file yang siap di-commit), dan Repository (riwayat commit). Memahami alur ini adalah kunci.',
          sections: [
            {
              title: '🔄 Workflow Dasar Git',
              code: { lang: 'bash', code: `<span class="cmt"># Inisialisasi repository baru</span>
git init

<span class="cmt"># Cek status file</span>
git status

<span class="cmt"># Tambahkan ke staging area</span>
git add index.html          <span class="cmt"># file spesifik</span>
git add css/                <span class="cmt"># seluruh folder</span>
git add .                   <span class="cmt"># semua perubahan</span>
git add -p                  <span class="cmt"># interaktif, pilih bagian</span>

<span class="cmt"># Commit — simpan snapshot ke repository</span>
git commit -m <span class="str">"feat: add navbar component"</span>
git commit -m <span class="str">"fix: resolve mobile menu bug"</span>

<span class="cmt"># Lihat riwayat commit</span>
git log
git log --oneline --graph   <span class="cmt"># ringkas + visual</span>

<span class="cmt"># Lihat perubahan sebelum commit</span>
git diff                    <span class="cmt"># unstaged changes</span>
git diff --staged           <span class="cmt"># staged changes</span>` },
              tip: { type: 'tip', text: '💡 Pesan commit yang baik: gunakan imperative mood ("add", "fix", "update") bukan past tense. Contoh: "add login form" bukan "added login form".' }
            }
          ]
        }
      },
      {
        step: '04', id: 'git-branch', title: 'Branching & Checkout',
        desc: 'Membuat, berpindah, dan mengelola branch.',
        materi: {
          intro: 'Branch adalah "jalur paralel" pengembangan. Kamu bisa membuat fitur baru atau memperbaiki bug di branch terpisah tanpa mengganggu kode utama (main). Branch adalah fitur paling powerful Git.',
          sections: [
            {
              title: '🌿 Manajemen Branch',
              code: { lang: 'bash', code: `<span class="cmt"># Lihat semua branch</span>
git branch
git branch -a   <span class="cmt"># termasuk remote</span>

<span class="cmt"># Buat branch baru</span>
git branch feature/navbar

<span class="cmt"># Pindah ke branch</span>
git checkout feature/navbar
<span class="cmt"># Atau shortcut buat + pindah sekaligus:</span>
git checkout -b feature/navbar

<span class="cmt"># Cara modern (Git 2.23+)</span>
git switch -c feature/login  <span class="cmt"># buat + pindah</span>
git switch main              <span class="cmt"># kembali ke main</span>

<span class="cmt"># Hapus branch (setelah di-merge)</span>
git branch -d feature/navbar

<span class="cmt"># Rename branch</span>
git branch -m nama-lama nama-baru` },
              tip: { type: 'note', text: '📌 Konvensi penamaan branch: feature/nama-fitur, fix/nama-bug, hotfix/nama-masalah, release/v1.0.0. Gunakan lowercase dan tanda hubung.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'git-merge', title: 'Merge & Rebase',
        desc: 'Menggabungkan branch dengan merge dan rebase.',
        materi: {
          intro: 'Setelah selesai mengerjakan fitur di branch, kita perlu menggabungkannya kembali ke branch utama. Git menyediakan dua cara: merge (menggabungkan) dan rebase (menulis ulang riwayat).',
          sections: [
            {
              title: '🔀 Merge & Resolusi Konflik',
              code: { lang: 'bash', code: `<span class="cmt"># Merge branch ke main</span>
git checkout main
git merge feature/navbar

<span class="cmt"># Jika ada konflik, file akan ditandai:</span>
<span class="cmt"><<<<<<< HEAD (kode di main)</span>
<span class="cmt">const color = 'blue';</span>
<span class="cmt">=======</span>
<span class="cmt">const color = 'red';</span>
<span class="cmt">>>>>>>> feature/navbar (kode di branch)</span>

<span class="cmt"># 1. Edit file, hapus marker, pilih kode yang benar</span>
<span class="cmt"># 2. Tambahkan ke staging</span>
git add file-konflik.js
<span class="cmt"># 3. Commit resolusi</span>
git commit -m <span class="str">"fix: resolve merge conflict in color config"</span>

<span class="cmt"># Merge dengan --no-ff (buat merge commit eksplisit)</span>
git merge --no-ff feature/navbar -m <span class="str">"merge: navbar feature"</span>` },
              tip: { type: 'tip', text: '💡 Konflik terjadi saat dua branch mengubah baris yang sama. VS Code punya UI yang memudahkan resolusi konflik — klik "Accept Current/Incoming/Both Changes".' }
            }
          ]
        }
      },
      {
        step: '06', id: 'git-remote', title: 'Remote & GitHub',
        desc: 'Push ke GitHub, pull dari remote, dan clone repository.',
        materi: {
          intro: 'Remote adalah repository Git yang tersimpan di server (GitHub, GitLab, dll). Push berarti mengirim commit lokal ke remote. Pull berarti mengambil commit dari remote ke lokal.',
          sections: [
            {
              title: '☁️ Push, Pull & Clone',
              code: { lang: 'bash', code: `<span class="cmt"># Hubungkan repo lokal ke GitHub</span>
git remote add origin https://github.com/user/repo.git

<span class="cmt"># Kirim ke GitHub untuk pertama kali</span>
git push -u origin main
<span class="cmt"># -u = set upstream (selanjutnya cukup: git push)</span>

<span class="cmt"># Ambil perubahan dari remote</span>
git pull origin main
<span class="cmt"># = git fetch + git merge</span>

<span class="cmt"># Clone repository orang lain</span>
git clone https://github.com/user/repo.git
git clone https://github.com/user/repo.git folder-saya

<span class="cmt"># Lihat daftar remote</span>
git remote -v

<span class="cmt"># Push branch baru ke GitHub</span>
git push origin feature/navbar

<span class="cmt"># Fetch — lihat perubahan remote tanpa merge</span>
git fetch origin
git log origin/main --oneline  <span class="cmt"># lihat commit remote</span>` },
              tip: { type: 'tip', text: '💡 git pull = git fetch + git merge. Lebih aman: git fetch dulu, lihat perubahan remote, baru merge secara manual.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'git-pr', title: 'Pull Request & Review',
        desc: 'Kolaborasi tim dengan Pull Request dan code review di GitHub.',
        materi: {
          intro: 'Pull Request (PR) adalah cara meminta branch kamu di-merge ke branch utama. PR memungkinkan code review oleh anggota tim sebelum perubahan masuk ke production.',
          sections: [
            {
              title: '🔍 Alur Pull Request',
              list: [
                '<strong>1. Fork (opsional)</strong> — Salin repository ke akun kamu (untuk kontribusi open source)',
                '<strong>2. Buat Branch</strong> — Kerjakan fitur di branch baru (bukan langsung di main)',
                '<strong>3. Push Branch</strong> — Kirim branch ke GitHub',
                '<strong>4. Buat Pull Request</strong> — Di GitHub, klik "New Pull Request", tulis deskripsi jelas',
                '<strong>5. Code Review</strong> — Reviewer memberi komentar, request changes, atau approve',
                '<strong>6. Merge</strong> — Setelah disetujui, PR di-merge ke main',
                '<strong>7. Delete Branch</strong> — Hapus branch yang sudah di-merge'
              ],
              tip: { type: 'tip', text: '💡 Deskripsi PR yang baik: jelaskan APA yang berubah dan MENGAPA. Sertakan screenshot jika ada perubahan UI. Ini memudahkan reviewer memahami konteks.' }
            },
            {
              title: '📋 .gitignore — File yang Tidak Perlu di-track',
              code: { lang: 'bash', code: `<span class="cmt"># .gitignore — daftar file/folder yang diabaikan Git</span>
node_modules/
dist/
.env              <span class="cmt"># variabel lingkungan sensitif</span>
*.log
.DS_Store         <span class="cmt"># file sistem Mac</span>
Thumbs.db         <span class="cmt"># file sistem Windows</span>

<span class="cmt"># Generate .gitignore otomatis:</span>
<span class="cmt"># gitignore.io — pilih bahasa/framework</span>` }
            }
          ]
        }
      },
      {
        step: '08', id: 'git-flow', title: 'GitHub Flow & Best Practice',
        desc: 'Alur kerja tim yang efektif dan conventional commits.',
        materi: {
          intro: 'GitHub Flow adalah workflow sederhana yang cocok untuk tim kecil dan continuous deployment: main selalu siap deploy, semua fitur dikerjakan di branch, dan masuk via Pull Request.',
          sections: [
            {
              title: '🔄 GitHub Flow',
              list: [
                '<strong>main branch</strong> — Selalu dalam kondisi stabil dan siap deploy',
                '<strong>Branch per fitur/fix</strong> — Satu branch untuk satu pekerjaan',
                '<strong>Commit sering</strong> — Commit kecil yang fokus lebih mudah di-review',
                '<strong>PR sebelum merge</strong> — Tidak ada yang push langsung ke main',
                '<strong>Deploy setelah merge</strong> — Merge ke main = deploy otomatis'
              ]
            },
            {
              title: '✍️ Conventional Commits',
              code: { lang: 'bash', code: `<span class="cmt"># Format: type(scope): deskripsi singkat</span>

git commit -m <span class="str">"feat: add user authentication"</span>
git commit -m <span class="str">"fix: resolve navbar overflow on mobile"</span>
git commit -m <span class="str">"docs: update README installation guide"</span>
git commit -m <span class="str">"style: format code with prettier"</span>
git commit -m <span class="str">"refactor: extract header to component"</span>
git commit -m <span class="str">"test: add unit test for login function"</span>
git commit -m <span class="str">"chore: update dependencies"</span>

<span class="cmt"># Dengan scope (opsional)</span>
git commit -m <span class="str">"fix(auth): handle expired token gracefully"</span>
git commit -m <span class="str">"feat(ui): add dark mode toggle"</span>` },
              tip: { type: 'tip', text: '💡 Conventional Commits membuat riwayat commit mudah dibaca dan bisa dipakai untuk generate CHANGELOG otomatis. Ini standar industri yang banyak perusahaan gunakan.' }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'responsive', color: 'cyan', icon: 'RWD', category: 'frontend', level: 'Pemula',
    title: 'Responsive Web Design',
    desc: 'Buat website yang tampil sempurna di semua perangkat dengan viewport, media queries, flexbox, grid, dan fluid typography.',
    topics: ['Viewport & Meta Tag', 'Media Queries', 'Mobile-First Design', 'Fluid Typography', 'Responsive Images', 'Layout Patterns'],
    duration: '3-4 jam',
    resources: [
      { type: 'docs',    name: 'MDN — Responsive Design',          url: 'developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design' },
      { type: 'tool',    name: 'Responsively App (Multi-device Preview)', url: 'responsively.app' },
      { type: 'article', name: 'web.dev — Responsive Web Design Basics', url: 'web.dev/articles/responsive-web-design-basics' },
      { type: 'tool',    name: 'CSS clamp() Calculator',           url: 'clamp.font-size.app' },
      { type: 'article', name: 'Every Layout — Intrinsic Design',  url: 'every-layout.dev' },
      { type: 'docs',    name: 'MDN — Media Queries Guide',        url: 'developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries' },
    ],
    roadmap: [
      {
        step: '01', id: 'rwd-viewport', title: 'Viewport & Meta Tag',
        desc: 'Pengaturan dasar agar halaman tampil benar di mobile.',
        materi: {
          intro: 'Viewport adalah area yang terlihat oleh pengguna di browser. Tanpa meta viewport yang tepat, browser mobile akan merender halaman seolah-olah layarnya lebar seperti desktop, lalu memperkecilnya — hasilnya teks tidak terbaca dan user harus zoom-in.',
          sections: [
            {
              title: '📱 Meta Viewport Tag',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Wajib ada di &lt;head&gt; setiap halaman responsif --&gt;</span>
<span class="tag">&lt;meta</span>
  <span class="atr">name</span>=<span class="val">"viewport"</span>
  <span class="atr">content</span>=<span class="val">"width=device-width, initial-scale=1.0"</span>
<span class="tag">&gt;</span>

<span class="cmt">&lt;!-- width=device-width  : lebar viewport = lebar layar device --&gt;</span>
<span class="cmt">&lt;!-- initial-scale=1.0   : tidak zoom saat pertama dibuka --&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ Jangan tambahkan maximum-scale=1 atau user-scalable=no — ini merusak aksesibilitas. User dengan low vision butuh kemampuan zoom.' }
            },
            {
              title: '🔍 CSS Units untuk Responsivitas',
              list: [
                '<strong>px</strong> — Piksel absolut. Tidak responsif, gunakan seperlunya.',
                '<strong>%</strong> — Relatif terhadap parent. Berguna untuk layout fluid.',
                '<strong>vw / vh</strong> — Viewport width / height. 1vw = 1% lebar viewport.',
                '<strong>em</strong> — Relatif terhadap font-size parent.',
                '<strong>rem</strong> — Relatif terhadap font-size root (&lt;html&gt;). Konsisten dan mudah dikontrol.',
                '<strong>min() / max() / clamp()</strong> — Fungsi CSS untuk nilai adaptif.'
              ],
              tip: { type: 'tip', text: '💡 Gunakan rem untuk font dan spacing, % atau fr untuk layout, dan vw/vh untuk hero section penuh layar.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'rwd-mediaqueries', title: 'Media Queries',
        desc: 'Terapkan style berbeda berdasarkan ukuran layar.',
        materi: {
          intro: 'Media query memungkinkan CSS diterapkan secara kondisional berdasarkan karakteristik perangkat — paling sering lebar layar. Ini fondasi utama responsive web design.',
          sections: [
            {
              title: '🎯 Sintaks & Breakpoint Umum',
              code: { lang: 'css', code: `<span class="cmt">/* Breakpoint umum yang banyak digunakan */</span>

<span class="cmt">/* Mobile-first: default CSS untuk mobile */</span>
<span class="sel">.container</span> { <span class="prp">padding</span>: <span class="val">16px</span>; }

<span class="cmt">/* Tablet: min-width 640px */</span>
<span class="kw">@media</span> (min-width: <span class="val">640px</span>) {
  <span class="sel">.container</span> { <span class="prp">padding</span>: <span class="val">24px</span>; }
}

<span class="cmt">/* Desktop: min-width 1024px */</span>
<span class="kw">@media</span> (min-width: <span class="val">1024px</span>) {
  <span class="sel">.container</span> { <span class="prp">padding</span>: <span class="val">32px</span>; <span class="prp">max-width</span>: <span class="val">1200px</span>; <span class="prp">margin</span>: <span class="val">0 auto</span>; }
}

<span class="cmt">/* Kombinasi kondisi */</span>
<span class="kw">@media</span> (min-width: <span class="val">640px</span>) <span class="kw">and</span> (max-width: <span class="val">1023px</span>) {
  <span class="cmt">/* Hanya tablet */</span>
}

<span class="cmt">/* Deteksi dark mode */</span>
<span class="kw">@media</span> (prefers-color-scheme: dark) {
  <span class="sel">body</span> { <span class="prp">background</span>: <span class="val">#111</span>; }
}

<span class="cmt">/* Deteksi preferensi gerak sedikit */</span>
<span class="kw">@media</span> (prefers-reduced-motion: reduce) {
  <span class="sel">*</span> { <span class="prp">animation</span>: <span class="val">none !important</span>; }
}` },
              tip: { type: 'note', text: '📌 Mobile-first (min-width) lebih direkomendasikan dari desktop-first (max-width). Kode lebih efisien: CSS mobile dimuat semua device, CSS desktop hanya saat dibutuhkan.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'rwd-mobilefirst', title: 'Mobile-First Design',
        desc: 'Pendekatan desain dari layar terkecil ke terbesar.',
        materi: {
          intro: 'Mobile-first adalah pendekatan di mana kamu mendesain dan menulis CSS untuk mobile terlebih dahulu, kemudian secara progresif menambahkan kompleksitas untuk layar yang lebih besar. Ini bukan sekadar teknik CSS — ini cara berpikir yang mengutamakan pengalaman mobile.',
          sections: [
            {
              title: '📐 Mobile-First vs Desktop-First',
              list: [
                '<strong>Mobile-First (min-width)</strong> — Tulis CSS default untuk mobile → tambahkan media query min-width untuk tablet/desktop. Lebih ringan untuk mobile.',
                '<strong>Desktop-First (max-width)</strong> — Tulis CSS default untuk desktop → tambahkan media query max-width untuk mengecilkan. Mobile harus override lebih banyak CSS.',
                '<strong>Kenapa Mobile-First lebih baik?</strong> — 60%+ traffic web dari mobile. Progressive enhancement lebih natural. Browser mobile tidak perlu memproses CSS yang di-override.'
              ]
            },
            {
              title: '🏗️ Implementasi Mobile-First',
              code: { lang: 'css', code: `<span class="cmt">/* ✅ Mobile-First (Benar) */</span>

<span class="cmt">/* Default: Mobile */</span>
<span class="sel">.nav</span> { <span class="prp">display</span>: <span class="val">flex</span>; <span class="prp">flex-direction</span>: <span class="val">column</span>; }
<span class="sel">.grid</span> { <span class="prp">grid-template-columns</span>: <span class="val">1fr</span>; }
<span class="sel">.hero-title</span> { <span class="prp">font-size</span>: <span class="val">1.8rem</span>; }

<span class="cmt">/* Tablet ke atas */</span>
<span class="kw">@media</span> (min-width: <span class="val">768px</span>) {
  <span class="sel">.nav</span> { <span class="prp">flex-direction</span>: <span class="val">row</span>; }
  <span class="sel">.grid</span> { <span class="prp">grid-template-columns</span>: <span class="val">repeat(2, 1fr)</span>; }
  <span class="sel">.hero-title</span> { <span class="prp">font-size</span>: <span class="val">2.5rem</span>; }
}

<span class="cmt">/* Desktop */</span>
<span class="kw">@media</span> (min-width: <span class="val">1024px</span>) {
  <span class="sel">.grid</span> { <span class="prp">grid-template-columns</span>: <span class="val">repeat(3, 1fr)</span>; }
  <span class="sel">.hero-title</span> { <span class="prp">font-size</span>: <span class="val">3.5rem</span>; }
}` },
              tip: { type: 'tip', text: '💡 Mulai dengan layout single column, navigation vertikal, dan font yang cukup besar (min 16px). Dari situ, tambahkan kolom dan kompleksitas untuk layar lebih besar.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'rwd-typography', title: 'Fluid Typography',
        desc: 'Teks yang menyesuaikan ukuran layar dengan clamp() dan rem.',
        materi: {
          intro: 'Fluid typography membuat ukuran teks berubah secara mulus sesuai lebar viewport — bukan melompat di breakpoint tertentu. Fungsi CSS clamp() adalah solusi modern yang elegan.',
          sections: [
            {
              title: '🔤 CSS clamp() untuk Font Fluid',
              code: { lang: 'css', code: `<span class="cmt">/* clamp(minimum, preferred, maximum) */</span>

<span class="sel">h1</span> {
  <span class="cmt">/* min: 1.8rem, ideal: 4vw, max: 3rem */</span>
  <span class="prp">font-size</span>: <span class="fn">clamp</span>(<span class="val">1.8rem</span>, <span class="val">4vw</span>, <span class="val">3rem</span>);
}

<span class="sel">p</span> {
  <span class="prp">font-size</span>: <span class="fn">clamp</span>(<span class="val">1rem</span>, <span class="val">2.5vw</span>, <span class="val">1.25rem</span>);
  <span class="prp">line-height</span>: <span class="val">1.6</span>;
  <span class="cmt">/* max-width untuk readability (45-75 karakter per baris) */</span>
  <span class="prp">max-width</span>: <span class="val">65ch</span>;
}

<span class="cmt">/* Fluid spacing juga */</span>
<span class="sel">.section</span> {
  <span class="prp">padding</span>: <span class="fn">clamp</span>(<span class="val">2rem</span>, <span class="val">5vw</span>, <span class="val">5rem</span>);
}

<span class="cmt">/* CSS Custom Properties untuk sistem tipografi */</span>
<span class="sel">:root</span> {
  <span class="prp">--text-sm</span>:   <span class="fn">clamp</span>(<span class="val">0.875rem</span>, <span class="val">2vw</span>, <span class="val">1rem</span>);
  <span class="prp">--text-base</span>: <span class="fn">clamp</span>(<span class="val">1rem</span>,     <span class="val">2.5vw</span>, <span class="val">1.125rem</span>);
  <span class="prp">--text-lg</span>:   <span class="fn">clamp</span>(<span class="val">1.125rem</span>, <span class="val">3vw</span>, <span class="val">1.5rem</span>);
  <span class="prp">--text-xl</span>:   <span class="fn">clamp</span>(<span class="val">1.5rem</span>,   <span class="val">4vw</span>, <span class="val">2.5rem</span>);
  <span class="prp">--text-2xl</span>:  <span class="fn">clamp</span>(<span class="val">2rem</span>,     <span class="val">5vw</span>, <span class="val">3.5rem</span>);
}` },
              tip: { type: 'tip', text: '💡 Gunakan clamp.font-size.app untuk menghitung nilai clamp() yang tepat secara visual. Satuan ch sangat berguna: 1ch ≈ lebar karakter "0", ideal untuk max-width teks.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'rwd-images', title: 'Responsive Images',
        desc: 'srcset, sizes, dan elemen <picture> untuk gambar adaptif.',
        materi: {
          intro: 'Gambar responsif memastikan browser memuat gambar yang tepat — tidak terlalu besar untuk mobile, tidak terlalu kecil untuk desktop retina. Ini menghemat bandwidth sekaligus menjaga kualitas visual.',
          sections: [
            {
              title: '🖼️ srcset & sizes',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- srcset: daftar file + lebar aslinya --&gt;</span>
<span class="cmt">&lt;!-- sizes: berapa lebar gambar ditampilkan per breakpoint --&gt;</span>
<span class="tag">&lt;img</span>
  <span class="atr">src</span>=<span class="val">"hero-800.jpg"</span>
  <span class="atr">srcset</span>=<span class="val">"
    hero-400.jpg   400w,
    hero-800.jpg   800w,
    hero-1200.jpg 1200w
  "</span>
  <span class="atr">sizes</span>=<span class="val">"
    (max-width: 640px)  100vw,
    (max-width: 1024px) 50vw,
    800px
  "</span>
  <span class="atr">alt</span>=<span class="val">"Hero image"</span>
  <span class="atr">loading</span>=<span class="val">"lazy"</span>
  <span class="atr">width</span>=<span class="val">"1200"</span>
  <span class="atr">height</span>=<span class="val">"630"</span>
<span class="tag">&gt;</span>

<span class="cmt">&lt;!-- &lt;picture&gt; untuk art direction atau format berbeda --&gt;</span>
<span class="tag">&lt;picture&gt;</span>
  <span class="tag">&lt;source</span>
    <span class="atr">media</span>=<span class="val">"(max-width: 640px)"</span>
    <span class="atr">srcset</span>=<span class="val">"hero-mobile.webp"</span>
    <span class="atr">type</span>=<span class="val">"image/webp"</span>
  <span class="tag">&gt;</span>
  <span class="tag">&lt;source</span>
    <span class="atr">srcset</span>=<span class="val">"hero-desktop.webp"</span>
    <span class="atr">type</span>=<span class="val">"image/webp"</span>
  <span class="tag">&gt;</span>
  <span class="tag">&lt;img</span> <span class="atr">src</span>=<span class="val">"hero-desktop.jpg"</span> <span class="atr">alt</span>=<span class="val">"Hero"</span><span class="tag">&gt;</span>
<span class="tag">&lt;/picture&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ Selalu sertakan width dan height pada tag img untuk mencegah layout shift (CLS). Browser bisa mereservasi ruang sebelum gambar selesai dimuat.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'rwd-layout', title: 'Layout Patterns',
        desc: 'Pola layout responsif: card grid, sidebar, dan navbar collapse.',
        materi: {
          intro: 'Ada beberapa pola layout responsif yang sangat umum digunakan. Menguasai pola-pola ini memungkinkan kamu membangun hampir semua jenis halaman web yang responsif dengan cepat.',
          sections: [
            {
              title: '🃏 Responsive Card Grid',
              code: { lang: 'css', code: `<span class="cmt">/* Auto-fill grid — jumlah kolom otomatis */</span>
<span class="sel">.card-grid</span> {
  <span class="prp">display</span>: <span class="val">grid</span>;
  <span class="prp">grid-template-columns</span>:
    <span class="fn">repeat</span>(<span class="val">auto-fill</span>, <span class="fn">minmax</span>(<span class="val">280px</span>, <span class="val">1fr</span>));
  <span class="prp">gap</span>: <span class="val">24px</span>;
}
<span class="cmt">/* 1 kolom di mobile, 2 di tablet, 3 di desktop
   — otomatis tanpa media query! */</span>

<span class="cmt">/* Sidebar layout */</span>
<span class="sel">.with-sidebar</span> {
  <span class="prp">display</span>: <span class="val">grid</span>;
  <span class="prp">grid-template-columns</span>: <span class="val">1fr</span>; <span class="cmt">/* mobile: satu kolom */</span>
}
<span class="kw">@media</span> (min-width: <span class="val">768px</span>) {
  <span class="sel">.with-sidebar</span> {
    <span class="prp">grid-template-columns</span>: <span class="val">250px 1fr</span>; <span class="cmt">/* sidebar + konten */</span>
  }
}

<span class="cmt">/* Holy Grail Layout */</span>
<span class="sel">.holy-grail</span> {
  <span class="prp">display</span>: <span class="val">grid</span>;
  <span class="prp">grid-template</span>:
    <span class="val">"header"  auto</span>
    <span class="val">"main"    1fr</span>
    <span class="val">"footer"  auto</span>
    / <span class="val">1fr</span>;
  <span class="prp">min-height</span>: <span class="val">100vh</span>;
}
<span class="kw">@media</span> (min-width: <span class="val">768px</span>) {
  <span class="sel">.holy-grail</span> {
    <span class="prp">grid-template</span>:
      <span class="val">"header header  header"  auto</span>
      <span class="val">"nav    main    aside"   1fr</span>
      <span class="val">"footer footer  footer"  auto</span>
      / <span class="val">200px  1fr     160px</span>;
  }
}` },
              tip: { type: 'tip', text: '💡 repeat(auto-fill, minmax(280px, 1fr)) adalah pola paling powerful untuk card grid — responsif tanpa satupun media query. Browser menentukan jumlah kolom secara otomatis.' }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'api', color: 'green', icon: 'API', category: 'frontend', level: 'Menengah',
    title: 'REST API & Fetch',
    desc: 'Pahami konsep REST API, HTTP methods, Fetch API, JSON, async/await, error handling, dan autentikasi.',
    topics: ['HTTP & Status Codes', 'Konsep REST API', 'Fetch GET & JSON', 'POST PUT DELETE', 'Error Handling Fetch', 'Headers & Auth', 'CORS', 'Async Patterns'],
    duration: '4-5 jam',
    resources: [
      { type: 'tool',    name: 'JSONPlaceholder (Free Test API)', url: 'jsonplaceholder.typicode.com' },
      { type: 'tool',    name: 'Postman (API Testing)',           url: 'postman.com' },
      { type: 'docs',    name: 'MDN — Fetch API',                 url: 'developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
      { type: 'tool',    name: 'ReqRes (Test API with Auth)',      url: 'reqres.in' },
      { type: 'docs',    name: 'MDN — HTTP Status Codes',         url: 'developer.mozilla.org/en-US/docs/Web/HTTP/Status' },
      { type: 'article', name: 'REST API Tutorial',               url: 'restapitutorial.com' },
    ],
    roadmap: [
      {
        step: '01', id: 'api-http', title: 'HTTP & Status Codes',
        desc: 'Protokol HTTP, request/response, dan kode status penting.',
        materi: {
          intro: 'HTTP (HyperText Transfer Protocol) adalah protokol komunikasi antara browser dan server. Setiap interaksi dengan API adalah siklus request–response HTTP. Memahami anatomi HTTP adalah fondasi untuk bekerja dengan API.',
          sections: [
            {
              title: '📡 Anatomi HTTP Request & Response',
              code: { lang: 'bash', code: `<span class="cmt"># HTTP Request</span>
GET /api/users/1 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer token123

<span class="cmt"># HTTP Response</span>
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 85

{ "id": 1, "name": "Budi", "email": "budi@mail.com" }` }
            },
            {
              title: '🔢 Status Code Penting',
              list: [
                '<strong>2xx Sukses</strong> — 200 OK, 201 Created, 204 No Content',
                '<strong>3xx Redirect</strong> — 301 Moved Permanently, 304 Not Modified',
                '<strong>4xx Client Error</strong> — 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 Unprocessable Entity, 429 Too Many Requests',
                '<strong>5xx Server Error</strong> — 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable'
              ],
              tip: { type: 'tip', text: '💡 Cara mudah ingat: 2xx = berhasil, 4xx = salah kamu (client), 5xx = salah server. 401 = belum login, 403 = sudah login tapi tidak punya izin.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'api-rest', title: 'Konsep REST API',
        desc: 'Prinsip REST, endpoint, dan struktur resource.',
        materi: {
          intro: 'REST (Representational State Transfer) adalah gaya arsitektur API yang menggunakan HTTP secara semantik. REST API mengekspos resource (data) melalui URL, dan operasi dilakukan dengan HTTP method yang tepat.',
          sections: [
            {
              title: '🏗️ Prinsip & Konvensi REST',
              code: { lang: 'bash', code: `<span class="cmt"># Resource: /users (collection) & /users/1 (individual)</span>

GET    /api/users        <span class="cmt"># Ambil semua user</span>
GET    /api/users/1      <span class="cmt"># Ambil user id=1</span>
POST   /api/users        <span class="cmt"># Buat user baru</span>
PUT    /api/users/1      <span class="cmt"># Update penuh user id=1</span>
PATCH  /api/users/1      <span class="cmt"># Update sebagian user id=1</span>
DELETE /api/users/1      <span class="cmt"># Hapus user id=1</span>

<span class="cmt"># Nested resource</span>
GET    /api/users/1/posts      <span class="cmt"># Semua post milik user 1</span>
GET    /api/users/1/posts/5    <span class="cmt"># Post id=5 milik user 1</span>

<span class="cmt"># Query parameters untuk filter, sort, paginate</span>
GET    /api/users?role=admin&sort=name&page=2&limit=10` },
              tip: { type: 'note', text: '📌 Gunakan kata benda (nouns) untuk URL, bukan kata kerja. /api/users bukan /api/getUsers. HTTP method yang menyatakan aksi, bukan URL.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'api-fetch-get', title: 'Fetch GET & JSON',
        desc: 'Mengambil data dari API dengan Fetch dan async/await.',
        materi: {
          intro: 'Fetch API adalah cara modern JavaScript untuk melakukan HTTP request. Menggunakan Promise dan sangat cocok dikombinasikan dengan async/await untuk kode yang bersih dan mudah dibaca.',
          sections: [
            {
              title: '📥 Fetch GET dengan async/await',
              code: { lang: 'javascript', code: `<span class="cmt">// Fetch sederhana</span>
<span class="kw">async function</span> <span class="fn">getUsers</span>() {
  <span class="kw">try</span> {
    <span class="kw">const</span> response = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'https://jsonplaceholder.typicode.com/users'</span>);

    <span class="cmt">// Cek apakah response berhasil</span>
    <span class="kw">if</span> (!response.ok) {
      <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">\`HTTP error: \${response.status}\`</span>);
    }

    <span class="cmt">// Parse JSON</span>
    <span class="kw">const</span> users = <span class="kw">await</span> response.<span class="fn">json</span>();
    console.<span class="fn">log</span>(users);
    <span class="kw">return</span> users;

  } <span class="kw">catch</span> (error) {
    console.<span class="fn">error</span>(<span class="str">'Fetch gagal:'</span>, error);
  }
}

<span class="fn">getUsers</span>();` },
              tip: { type: 'warn', text: '⚠️ Fetch tidak throw error untuk status 4xx/5xx — response.ok akan false tapi tidak throw. Selalu cek response.ok setelah fetch.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'api-post-put', title: 'POST, PUT & DELETE',
        desc: 'Mengirim, mengubah, dan menghapus data via API.',
        materi: {
          intro: 'Selain GET, kita sering perlu mengirim data baru (POST), mengubah data (PUT/PATCH), atau menghapus data (DELETE). Semua ini dilakukan dengan menambahkan opsi pada Fetch API.',
          sections: [
            {
              title: '📤 POST, PUT, DELETE dengan Fetch',
              code: { lang: 'javascript', code: `<span class="cmt">// POST — kirim data baru</span>
<span class="kw">async function</span> <span class="fn">createUser</span>(userData) {
  <span class="kw">const</span> response = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'/api/users'</span>, {
    method: <span class="str">'POST'</span>,
    headers: { <span class="str">'Content-Type'</span>: <span class="str">'application/json'</span> },
    body: JSON.<span class="fn">stringify</span>(userData)
  });
  <span class="kw">return</span> response.<span class="fn">json</span>();
}

<span class="cmt">// PUT — update seluruh resource</span>
<span class="kw">async function</span> <span class="fn">updateUser</span>(id, data) {
  <span class="kw">const</span> response = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/users/\${id}\`</span>, {
    method: <span class="str">'PUT'</span>,
    headers: { <span class="str">'Content-Type'</span>: <span class="str">'application/json'</span> },
    body: JSON.<span class="fn">stringify</span>(data)
  });
  <span class="kw">return</span> response.<span class="fn">json</span>();
}

<span class="cmt">// DELETE — hapus resource</span>
<span class="kw">async function</span> <span class="fn">deleteUser</span>(id) {
  <span class="kw">const</span> response = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">\`/api/users/\${id}\`</span>, {
    method: <span class="str">'DELETE'</span>
  });
  <span class="kw">return</span> response.status === <span class="num">204</span>; <span class="cmt">// true jika berhasil</span>
}` },
              tip: { type: 'note', text: '📌 Content-Type: application/json wajib untuk POST/PUT yang mengirim JSON. Tanpanya, server mungkin tidak bisa membaca body request.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'api-error', title: 'Error Handling Fetch',
        desc: 'Menangani error network, HTTP error, dan timeout.',
        materi: {
          intro: 'Error handling yang baik membuat aplikasi tidak crash dan memberikan feedback yang tepat kepada user. Ada dua jenis error di Fetch: network error (throw otomatis) dan HTTP error (perlu cek manual).',
          sections: [
            {
              title: '🛡️ Pola Error Handling Lengkap',
              code: { lang: 'javascript', code: `<span class="cmt">// Helper function fetch dengan error handling lengkap</span>
<span class="kw">async function</span> <span class="fn">apiFetch</span>(url, options = {}) {
  <span class="kw">const</span> controller = <span class="kw">new</span> <span class="fn">AbortController</span>();
  <span class="kw">const</span> timeoutId = <span class="fn">setTimeout</span>(
    () => controller.<span class="fn">abort</span>(), <span class="num">10000</span> <span class="cmt">// 10 detik timeout</span>
  );

  <span class="kw">try</span> {
    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(url, {
      ...options,
      signal: controller.signal
    });
    <span class="fn">clearTimeout</span>(timeoutId);

    <span class="kw">if</span> (!res.ok) {
      <span class="kw">const</span> err = <span class="kw">await</span> res.<span class="fn">json</span>().<span class="fn">catch</span>(() => ({}));
      <span class="kw">throw new</span> <span class="fn">Error</span>(err.message || <span class="str">\`HTTP \${res.status}\`</span>);
    }

    <span class="kw">return await</span> res.<span class="fn">json</span>();

  } <span class="kw">catch</span> (err) {
    <span class="kw">if</span> (err.name === <span class="str">'AbortError'</span>) <span class="kw">throw new</span> <span class="fn">Error</span>(<span class="str">'Request timeout'</span>);
    <span class="kw">throw</span> err;
  }
}` },
              tip: { type: 'tip', text: '💡 AbortController memungkinkan kamu membatalkan fetch yang terlalu lama. Sangat penting untuk UX — user tidak perlu menunggu selamanya jika server lambat.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'api-auth', title: 'Headers & Autentikasi',
        desc: 'Request headers, Bearer token, dan API key.',
        materi: {
          intro: 'Banyak API membutuhkan autentikasi — membuktikan siapa kamu sebelum mengizinkan akses. Cara paling umum adalah Bearer token (JWT) yang dikirim melalui header Authorization.',
          sections: [
            {
              title: '🔑 Bearer Token & API Key',
              code: { lang: 'javascript', code: `<span class="cmt">// Kirim JWT Bearer token di Authorization header</span>
<span class="kw">const</span> token = localStorage.<span class="fn">getItem</span>(<span class="str">'jwt_token'</span>);

<span class="kw">const</span> response = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'/api/profile'</span>, {
  headers: {
    <span class="str">'Authorization'</span>: <span class="str">\`Bearer \${token}\`</span>,
    <span class="str">'Content-Type'</span>:  <span class="str">'application/json'</span>,
    <span class="str">'Accept'</span>:         <span class="str">'application/json'</span>
  }
});

<span class="cmt">// Login: dapatkan token dari API</span>
<span class="kw">async function</span> <span class="fn">login</span>(email, password) {
  <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'/api/auth/login'</span>, {
    method: <span class="str">'POST'</span>,
    headers: { <span class="str">'Content-Type'</span>: <span class="str">'application/json'</span> },
    body: JSON.<span class="fn">stringify</span>({ email, password })
  });
  <span class="kw">const</span> { token } = <span class="kw">await</span> res.<span class="fn">json</span>();
  localStorage.<span class="fn">setItem</span>(<span class="str">'jwt_token'</span>, token);
}` },
              tip: { type: 'warn', text: '⚠️ Jangan simpan token sensitif di localStorage untuk produksi — rentan XSS. Pertimbangkan httpOnly cookie sebagai alternatif yang lebih aman.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'api-cors', title: 'CORS',
        desc: 'Apa itu CORS, mengapa terjadi, dan cara mengatasinya.',
        materi: {
          intro: 'CORS (Cross-Origin Resource Sharing) adalah mekanisme keamanan browser yang memblokir request dari domain berbeda secara default. Ini adalah salah satu error paling umum yang ditemui developer saat bekerja dengan API.',
          sections: [
            {
              title: '🚧 CORS — Penyebab & Solusi',
              code: { lang: 'bash', code: `<span class="cmt"># Error: CORS policy blocked</span>
<span class="cmt"># Terjadi saat: frontend di localhost:3000</span>
<span class="cmt"># Request ke: api.example.com (domain berbeda)</span>

<span class="cmt"># Solusi 1: Server menambahkan header CORS</span>
Access-Control-Allow-Origin: *
<span class="cmt"># atau spesifik:</span>
Access-Control-Allow-Origin: https://app.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization` },
              code2: { lang: 'javascript', code: `<span class="cmt">// Solusi 2: Proxy di development (Vite/webpack)</span>
<span class="cmt">// vite.config.js</span>
<span class="kw">export default</span> {
  server: {
    proxy: {
      <span class="str">'/api'</span>: {
        target: <span class="str">'http://localhost:8000'</span>,
        changeOrigin: <span class="kw">true</span>
      }
    }
  }
}` },
              tip: { type: 'note', text: '📌 CORS hanya terjadi di browser, bukan di server-to-server. Jika fetch dari Node.js tidak ada error CORS — itu normal. Error CORS = masalah di server API, bukan di kode frontend kamu.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'api-async', title: 'Async Patterns',
        desc: 'Promise.all, request berurutan, loading state, dan caching.',
        materi: {
          intro: 'Di aplikasi nyata, kamu sering perlu melakukan beberapa request sekaligus atau secara berurutan. Promise.all memungkinkan request paralel — lebih cepat dari request satu per satu.',
          sections: [
            {
              title: '⚡ Promise.all & Concurrent Requests',
              code: { lang: 'javascript', code: `<span class="cmt">// ❌ Lambat: request berurutan (sequential)</span>
<span class="kw">const</span> users    = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'/api/users'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>());
<span class="kw">const</span> products = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'/api/products'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>());
<span class="cmt">// Total: 200ms + 300ms = 500ms</span>

<span class="cmt">// ✅ Cepat: request paralel dengan Promise.all</span>
<span class="kw">const</span> [users, products] = <span class="kw">await</span> Promise.<span class="fn">all</span>([
  <span class="fn">fetch</span>(<span class="str">'/api/users'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
  <span class="fn">fetch</span>(<span class="str">'/api/products'</span>).<span class="fn">then</span>(r => r.<span class="fn">json</span>()),
]);
<span class="cmt">// Total: max(200ms, 300ms) = 300ms</span>

<span class="cmt">// Simple in-memory cache</span>
<span class="kw">const</span> cache = <span class="kw">new</span> <span class="fn">Map</span>();
<span class="kw">async function</span> <span class="fn">fetchWithCache</span>(url) {
  <span class="kw">if</span> (cache.<span class="fn">has</span>(url)) <span class="kw">return</span> cache.<span class="fn">get</span>(url);
  <span class="kw">const</span> data = <span class="kw">await</span> <span class="fn">fetch</span>(url).<span class="fn">then</span>(r => r.<span class="fn">json</span>());
  cache.<span class="fn">set</span>(url, data);
  <span class="kw">return</span> data;
}` },
              tip: { type: 'tip', text: '💡 Gunakan Promise.allSettled() jika ingin semua request selesai meskipun ada yang gagal — berbeda dari Promise.all yang akan reject jika satu saja gagal.' }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'deployment', color: 'green', icon: 'DEV', category: 'devops', level: 'Menengah',
    title: 'Deployment & Hosting',
    desc: 'Deploy website ke internet: static hosting, domain, HTTPS, CI/CD, environment variables, dan VPS dengan Nginx.',
    topics: ['Static Hosting', 'Domain & DNS', 'HTTPS & SSL', 'CI/CD Pipeline', 'Environment Variables', 'VPS & Nginx'],
    duration: '4-5 jam',
    resources: [
      { type: 'tool',    name: 'Vercel (Deploy Gratis)',            url: 'vercel.com/docs' },
      { type: 'tool',    name: 'Netlify (Static & Serverless)',     url: 'docs.netlify.com' },
      { type: 'docs',    name: 'GitHub Pages Docs',                 url: 'docs.github.com/en/pages' },
      { type: 'article', name: 'DigitalOcean — Deploy Node.js',    url: 'digitalocean.com/community/tutorials/how-to-set-up-a-node-js-application-for-production-on-ubuntu' },
      { type: 'tool',    name: 'Lets Encrypt (SSL Gratis)',       url: 'letsencrypt.org/getting-started' },
      { type: 'article', name: 'Nginx Beginners Guide',           url: 'nginx.org/en/docs/beginners_guide.html' },
    ],
    roadmap: [
      {
        step: '01', id: 'dep-static', title: 'Static Hosting',
        desc: 'Deploy ke GitHub Pages, Vercel, dan Netlify.',
        materi: {
          intro: 'Static hosting adalah cara termudah dan tercepat untuk mempublikasikan website HTML, CSS, dan JavaScript. Platform seperti Vercel dan Netlify menyediakan layanan gratis dengan performa tinggi melalui CDN global.',
          sections: [
            {
              title: '🚀 Deploy ke Vercel (Paling Mudah)',
              code: { lang: 'bash', code: `<span class="cmt"># Cara 1: Via CLI</span>
npm install -g vercel

vercel login
vercel          <span class="cmt"># deploy dari folder saat ini</span>
vercel --prod   <span class="cmt"># deploy ke production</span>

<span class="cmt"># Cara 2: Via GitHub (Recommended)</span>
<span class="cmt"># 1. Push project ke GitHub</span>
<span class="cmt"># 2. Buka vercel.com → Import Git Repository</span>
<span class="cmt"># 3. Pilih repo → Deploy</span>
<span class="cmt"># 4. Setiap push ke main = auto-deploy!</span>

<span class="cmt"># GitHub Pages untuk project statis</span>
<span class="cmt"># Settings repo → Pages → Source: Deploy from branch → main</span>
<span class="cmt"># URL: username.github.io/nama-repo</span>` },
              tip: { type: 'tip', text: '💡 Vercel dan Netlify menyediakan preview URL untuk setiap Pull Request — sangat berguna untuk review perubahan sebelum merge ke production.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'dep-domain', title: 'Domain & DNS',
        desc: 'Beli domain, konfigurasi DNS, dan hubungkan ke hosting.',
        materi: {
          intro: 'Domain adalah alamat yang mudah diingat untuk website kamu (misal: namasite.com). DNS (Domain Name System) adalah sistem yang menerjemahkan nama domain ke alamat IP server. Memahami DNS penting untuk menghubungkan domain ke hosting.',
          sections: [
            {
              title: '🌐 Konsep DNS & Record',
              list: [
                '<strong>A Record</strong> — Menghubungkan domain ke alamat IP server (IPv4)',
                '<strong>AAAA Record</strong> — Seperti A record tapi untuk IPv6',
                '<strong>CNAME Record</strong> — Alias domain ke domain lain. Digunakan untuk www → domain utama atau subdomain ke hosting',
                '<strong>MX Record</strong> — Menentukan server email untuk domain',
                '<strong>TXT Record</strong> — Data teks, digunakan untuk verifikasi domain dan SPF email',
                '<strong>NS Record</strong> — Nameserver — menentukan siapa yang mengelola DNS domain'
              ],
              tip: { type: 'note', text: '📌 Perubahan DNS membutuhkan waktu propagasi 1-48 jam untuk menyebar ke seluruh dunia. Gunakan whatsmydns.net untuk memantau propagasi DNS.' }
            },
            {
              title: '⚙️ Hubungkan Domain ke Vercel/Netlify',
              code: { lang: 'bash', code: `<span class="cmt"># Di Vercel: Settings → Domains → Add Domain</span>
<span class="cmt"># Vercel akan memberikan DNS record yang perlu dikonfigurasi:</span>

<span class="cmt"># Tambahkan di panel DNS domain registrar kamu:</span>
Type: A
Name: @  (atau kosong)
Value: 76.76.21.21  (IP Vercel)

Type: CNAME
Name: www
Value: cname.vercel-dns.com

<span class="cmt"># Untuk Netlify:</span>
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: namasite.netlify.app` }
            }
          ]
        }
      },
      {
        step: '03', id: 'dep-https', title: 'HTTPS & SSL',
        desc: 'Aktifkan SSL/TLS gratis dengan Letss Encrypt dan konfigurasi redirect.',
        materi: {
          intro: 'HTTPS wajib untuk semua website modern — melindungi data user, meningkatkan kepercayaan, dan memengaruhi SEO. Lets Encrypt menyediakan sertifikat SSL gratis dan otomatis. Platform seperti Vercel dan Netlify mengaktifkan HTTPS otomatis.',
          sections: [
            {
              title: '🔒 HTTPS di Platform Hosting',
              list: [
                '<strong>Vercel & Netlify</strong> — HTTPS otomatis aktif saat domain terhubung. Zero konfigurasi.',
                '<strong>GitHub Pages</strong> — Aktifkan di Settings → Pages → Enforce HTTPS.',
                '<strong>VPS manual</strong> — Install Certbot + Lets Encrypt, perbarui otomatis setiap 90 hari.'
              ]
            },
            {
              title: '🤖 Certbot di VPS Ubuntu',
              code: { lang: 'bash', code: `<span class="cmt"># Install Certbot</span>
sudo apt update
sudo apt install certbot python3-certbot-nginx

<span class="cmt"># Generate sertifikat untuk domain</span>
sudo certbot --nginx -d example.com -d www.example.com

<span class="cmt"># Certbot otomatis konfigurasi Nginx + redirect HTTP→HTTPS</span>

<span class="cmt"># Cek status auto-renew</span>
sudo systemctl status certbot.timer

<span class="cmt"># Test renew manual</span>
sudo certbot renew --dry-run` },
              tip: { type: 'tip', text: '💡 Sertifikat Lets Encrypt berlaku 90 hari. Certbot otomatis memperbarui via systemd timer. Kamu tidak perlu melakukan apapun setelah setup awal.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'dep-cicd', title: 'CI/CD Pipeline',
        desc: 'Auto-deploy dengan GitHub Actions setiap push ke main.',
        materi: {
          intro: 'CI/CD (Continuous Integration / Continuous Deployment) mengotomasi proses testing dan deployment. Setiap push ke repository memicu pipeline yang menjalankan tes, build, dan deploy ke server secara otomatis.',
          sections: [
            {
              title: '⚙️ GitHub Actions untuk Deploy',
              code: { lang: 'bash', code: `<span class="cmt"># .github/workflows/deploy.yml</span>
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build project
        run: npm run build

      - name: Deploy ke Vercel
        run: npx vercel --prod --token=\${{ secrets.VERCEL_TOKEN }}` },
              tip: { type: 'note', text: '📌 Simpan API key dan token di GitHub Secrets (Settings → Secrets), bukan di file konfigurasi. Secrets dienkripsi dan tidak terlihat di log.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'dep-envvars', title: 'Environment Variables',
        desc: 'Kelola konfigurasi berbeda antara development dan production.',
        materi: {
          intro: 'Environment variables memungkinkan konfigurasi yang berbeda antara development (lokal) dan production (server) tanpa mengubah kode. API key, database URL, dan setting sensitif lainnya disimpan sebagai env vars.',
          sections: [
            {
              title: '⚙️ Env Vars di Berbagai Platform',
              code: { lang: 'bash', code: `<span class="cmt"># .env.local (development — JANGAN commit ke Git)</span>
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=MyApp Dev
DATABASE_URL=mysql://root:@localhost/mydb

<span class="cmt"># .env.example (template — boleh di-commit)</span>
VITE_API_URL=
VITE_APP_NAME=
DATABASE_URL=

<span class="cmt"># Vercel: Settings → Environment Variables</span>
<span class="cmt"># Set VITE_API_URL=https://api.myapp.com untuk production</span>

<span class="cmt"># Akses di JavaScript (Vite)</span>
<span class="kw">const</span> apiUrl = import.meta.env.VITE_API_URL;

<span class="cmt"># Akses di Node.js</span>
<span class="kw">const</span> dbUrl = process.env.DATABASE_URL;` },
              tip: { type: 'warn', text: '⚠️ Di Vite, hanya variabel dengan prefix VITE_ yang terekspos ke browser. Variabel tanpa prefix hanya tersedia di server-side. Jangan taruh secret di variabel VITE_.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'dep-vps', title: 'VPS & Nginx',
        desc: 'Deploy ke VPS dengan Nginx sebagai reverse proxy.',
        materi: {
          intro: 'VPS (Virtual Private Server) memberikan kontrol penuh atas server. Nginx berperan sebagai web server dan reverse proxy — menerima request dari internet dan meneruskannya ke aplikasi Node.js yang berjalan di port lokal.',
          sections: [
            {
              title: '🖥️ Setup VPS + Node.js + Nginx',
              code: { lang: 'bash', code: `<span class="cmt"># 1. Install Node.js di Ubuntu</span>
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

<span class="cmt"># 2. Install PM2 (process manager)</span>
npm install -g pm2

<span class="cmt"># 3. Jalankan aplikasi</span>
pm2 start server.js --name myapp
pm2 startup   <span class="cmt"># auto-start saat server reboot</span>
pm2 save

<span class="cmt"># 4. Konfigurasi Nginx sebagai reverse proxy</span>
<span class="cmt"># /etc/nginx/sites-available/myapp</span>
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}` },
              tip: { type: 'tip', text: '💡 PM2 adalah process manager untuk Node.js — memastikan aplikasi otomatis restart jika crash, dan berjalan di background tanpa terminal terbuka.' }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'performance', color: 'yellow', icon: 'PERF', category: 'frontend', level: 'Lanjutan',
    title: 'Web Performance',
    desc: 'Optimalkan kecepatan loading dengan Lighthouse, lazy loading, optimasi gambar, caching, dan Core Web Vitals.',
    topics: ['Core Web Vitals', 'Lighthouse & DevTools', 'Optimasi Gambar', 'Lazy Loading', 'Minifikasi Asset', 'Caching Strategy', 'Critical Rendering Path', 'Code Splitting'],
    duration: '3-4 jam',
    resources: [
      { type: 'tool',    name: 'Google PageSpeed Insights',        url: 'pagespeed.web.dev' },
      { type: 'docs',    name: 'web.dev — Learn Performance',      url: 'web.dev/learn/performance' },
      { type: 'tool',    name: 'Squoosh (Kompresi Gambar Online)', url: 'squoosh.app' },
      { type: 'tool',    name: 'Bundlephobia (Cek Ukuran npm)',    url: 'bundlephobia.com' },
      { type: 'article', name: 'MDN — Web Performance Guide',      url: 'developer.mozilla.org/en-US/docs/Web/Performance' },
      { type: 'tool',    name: 'WebPageTest (Analisis Detail)',     url: 'webpagetest.org' },
    ],
    roadmap: [
      {
        step: '01', id: 'perf-lighthouse', title: 'Lighthouse & Core Web Vitals',
        desc: 'Audit performa dengan Lighthouse dan memahami metrik Core Web Vitals.',
        materi: {
          intro: 'Sebelum mengoptimasi, kita harus mengukur. Lighthouse adalah tool audit otomatis dari Google yang menilai performa, aksesibilitas, SEO, dan best practice website. Core Web Vitals adalah tiga metrik utama yang digunakan Google untuk mengukur pengalaman pengguna nyata.',
          sections: [
            {
              title: '📊 Core Web Vitals — 3 Metrik Utama',
              list: [
                '<strong>LCP (Largest Contentful Paint)</strong> — Waktu render elemen terbesar di viewport. Target: < 2.5 detik. Biasanya gambar hero atau heading utama.',
                '<strong>FID (First Input Delay) / INP</strong> — Waktu respons dari interaksi pertama user (klik, tap). Target: < 100ms. Dipengaruhi JS berat di main thread.',
                '<strong>CLS (Cumulative Layout Shift)</strong> — Seberapa banyak elemen bergeser saat halaman dimuat. Target: < 0.1. Sering disebabkan gambar tanpa dimensi atau font swap.'
              ],
              tip: { type: 'note', text: '📌 Core Web Vitals adalah faktor ranking Google sejak 2021. Website dengan CWV baik berpotensi lebih tinggi di hasil pencarian.' }
            },
            {
              title: '🔦 Cara Menggunakan Lighthouse',
              content: 'Lighthouse tersedia di Chrome DevTools (F12 → Lighthouse tab) dan sebagai tool online di PageSpeed Insights.',
              code: { lang: 'bash', code: `<span class="cmt"># Install Lighthouse CLI (opsional)</span>
npm install -g lighthouse

<span class="cmt"># Audit via CLI</span>
lighthouse https://example.com --view

<span class="cmt"># Audit mobile dan desktop sekaligus</span>
lighthouse https://example.com \\
  --preset=desktop \\
  --output=html \\
  --output-path=./report.html` },
              tip: { type: 'tip', text: '💡 Selalu audit dalam mode Incognito (tanpa ekstensi) dan dengan throttling network diaktifkan untuk hasil yang konsisten.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'perf-images', title: 'Optimasi Gambar',
        desc: 'Format modern (WebP/AVIF), kompresi, dan responsive images.',
        materi: {
          intro: 'Gambar biasanya menyumbang 50–80% dari total ukuran halaman web. Mengoptimasi gambar adalah cara termudah dan paling berdampak untuk mempercepat website.',
          sections: [
            {
              title: '🖼️ Format Gambar Modern',
              list: [
                '<strong>JPEG</strong> — Foto dan gambar kompleks. Kompresi lossy. Gunakan kualitas 70-85%.',
                '<strong>PNG</strong> — Gambar dengan transparansi atau teks tajam. Lebih besar dari JPEG.',
                '<strong>WebP</strong> — Format Google, 25-35% lebih kecil dari JPEG/PNG. Dukungan browser 95%+.',
                '<strong>AVIF</strong> — Format terbaru, 50% lebih kecil dari JPEG. Dukungan browser ~90%.',
                '<strong>SVG</strong> — Ikon dan ilustrasi vektor. Ukuran kecil, bisa discale tanpa pecah.'
              ],
              tip: { type: 'tip', text: '💡 Gunakan WebP sebagai default dengan fallback JPEG/PNG menggunakan elemen <picture>. Tools: Squoosh (online), Sharp (Node.js), cwebp (CLI).' }
            },
            {
              title: '📱 Responsive Images & Lazy Loading',
              code: { lang: 'html', code: `<span class="cmt">&lt;!-- Responsive images dengan srcset --&gt;</span>
<span class="tag">&lt;img</span>
  <span class="atr">src</span>=<span class="val">"hero-800.webp"</span>
  <span class="atr">srcset</span>=<span class="val">"hero-400.webp 400w,
          hero-800.webp 800w,
          hero-1200.webp 1200w"</span>
  <span class="atr">sizes</span>=<span class="val">"(max-width: 600px) 400px,
         (max-width: 1000px) 800px,
         1200px"</span>
  <span class="atr">alt</span>=<span class="val">"Hero image"</span>
  <span class="atr">loading</span>=<span class="val">"lazy"</span>
  <span class="atr">decoding</span>=<span class="val">"async"</span>
  <span class="atr">width</span>=<span class="val">"1200"</span>
  <span class="atr">height</span>=<span class="val">"630"</span>
<span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Format modern dengan fallback --&gt;</span>
<span class="tag">&lt;picture&gt;</span>
  <span class="tag">&lt;source</span> <span class="atr">srcset</span>=<span class="val">"foto.avif"</span> <span class="atr">type</span>=<span class="val">"image/avif"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;source</span> <span class="atr">srcset</span>=<span class="val">"foto.webp"</span> <span class="atr">type</span>=<span class="val">"image/webp"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;img</span> <span class="atr">src</span>=<span class="val">"foto.jpg"</span> <span class="atr">alt</span>=<span class="val">"Foto"</span> <span class="atr">loading</span>=<span class="val">"lazy"</span><span class="tag">&gt;</span>
<span class="tag">&lt;/picture&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ Selalu tambahkan atribut width dan height pada tag <img> untuk mencegah Layout Shift (CLS). Browser perlu tahu ukuran sebelum gambar dimuat.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'perf-minify', title: 'Minifikasi & Kompresi Asset',
        desc: 'Minify CSS/JS, tree shaking, dan kompresi Gzip/Brotli.',
        materi: {
          intro: 'Minifikasi menghapus karakter tidak perlu (spasi, komentar, nama variabel panjang) dari CSS dan JavaScript tanpa mengubah fungsionalitas. Ini mengurangi ukuran file yang harus diunduh browser.',
          sections: [
            {
              title: '⚡ Teknik Pengurangan Ukuran File',
              list: [
                '<strong>Minifikasi CSS</strong> — Hapus spasi, komentar, dan karakter tidak perlu. Tools: cssnano, cleancss.',
                '<strong>Minifikasi JS</strong> — Hapus whitespace, persingkat nama variabel. Tools: Terser, UglifyJS.',
                '<strong>Tree Shaking</strong> — Hapus kode JS yang tidak pernah dipanggil (dead code). Dilakukan otomatis oleh bundler modern.',
                '<strong>Gzip</strong> — Kompresi server-side, kurangi ukuran transfer 60–80%. Aktifkan di web server.',
                '<strong>Brotli</strong> — Kompresi lebih efisien dari Gzip (15–20% lebih kecil). Dukungan browser 95%+.'
              ]
            },
            {
              title: '🔧 Konfigurasi Nginx untuk Kompresi',
              code: { lang: 'bash', code: `<span class="cmt"># nginx.conf — aktifkan Gzip</span>
gzip on;
gzip_vary on;
gzip_min_length 1000;
gzip_types
  text/plain
  text/css
  text/javascript
  application/javascript
  application/json
  image/svg+xml;

<span class="cmt"># Aktifkan Brotli (butuh modul ngx_brotli)</span>
brotli on;
brotli_comp_level 6;
brotli_types text/plain text/css application/javascript;

<span class="cmt"># Cek apakah kompresi aktif</span>
curl -I -H "Accept-Encoding: gzip" https://example.com` },
              tip: { type: 'tip', text: '💡 Untuk proyek tanpa build tool, gunakan layanan CDN seperti Cloudflare yang otomatis mengaktifkan Gzip/Brotli dan minifikasi asset.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'perf-caching', title: 'Caching Strategy',
        desc: 'Browser cache, Cache-Control header, CDN, dan Service Worker.',
        materi: {
          intro: 'Caching menyimpan salinan resource agar tidak perlu diunduh ulang setiap kali. Strategi caching yang tepat bisa menghilangkan hampir semua waktu loading untuk kunjungan berulang.',
          sections: [
            {
              title: '🗄️ Cache-Control Header',
              code: { lang: 'bash', code: `<span class="cmt"># nginx.conf — strategi caching per tipe file</span>

<span class="cmt"># Asset dengan hash (JS/CSS di-bundle)</span>
<span class="cmt"># Bisa cache sangat lama karena nama file berubah saat update</span>
location ~* \\.(js|css)$ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}

<span class="cmt"># Gambar — cache 1 tahun</span>
location ~* \\.(jpg|jpeg|png|webp|avif|svg|ico)$ {
  add_header Cache-Control "public, max-age=31536000";
}

<span class="cmt"># HTML — jangan cache lama (konten bisa berubah)</span>
location ~* \\.html$ {
  add_header Cache-Control "no-cache, must-revalidate";
}` },
              tip: { type: 'note', text: '📌 "immutable" memberitahu browser bahwa file tidak akan pernah berubah, sehingga browser tidak perlu validasi ulang. Hanya gunakan untuk file dengan content hash di nama filenya.' }
            },
            {
              title: '🌐 CDN (Content Delivery Network)',
              content: 'CDN mendistribusikan asset ke server di seluruh dunia. User mendapatkan file dari server terdekat, mengurangi latency secara signifikan.',
              list: [
                '<strong>Cloudflare</strong> — CDN gratis dengan fitur lengkap, mudah dikonfigurasi',
                '<strong>Vercel Edge Network</strong> — Otomatis aktif saat deploy ke Vercel',
                '<strong>AWS CloudFront</strong> — CDN enterprise dengan kontrol penuh',
                '<strong>Bunny.net</strong> — CDN terjangkau dengan performa tinggi'
              ]
            }
          ]
        }
      },
      {
        step: '05', id: 'perf-crp', title: 'Critical Rendering Path',
        desc: 'Render-blocking resource, preload, defer, dan optimasi font.',
        materi: {
          intro: 'Critical Rendering Path (CRP) adalah urutan langkah browser untuk mengubah HTML, CSS, dan JS menjadi piksel di layar. Mengoptimasi CRP berarti mempercepat tampilnya konten pertama di layar (First Contentful Paint).',
          sections: [
            {
              title: '🚧 Render-Blocking Resources',
              content: 'CSS dan JS yang dimuat di <head> secara default memblokir rendering — browser menunggu file selesai diunduh sebelum menampilkan apapun.',
              code: { lang: 'html', code: `<span class="tag">&lt;head&gt;</span>
  <span class="cmt">&lt;!-- CSS: preload critical CSS, defer sisanya --&gt;</span>
  <span class="tag">&lt;link</span> <span class="atr">rel</span>=<span class="val">"preload"</span> <span class="atr">href</span>=<span class="val">"critical.css"</span> <span class="atr">as</span>=<span class="val">"style"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;link</span> <span class="atr">rel</span>=<span class="val">"stylesheet"</span> <span class="atr">href</span>=<span class="val">"critical.css"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Font: preconnect dan display=swap --&gt;</span>
  <span class="tag">&lt;link</span> <span class="atr">rel</span>=<span class="val">"preconnect"</span> <span class="atr">href</span>=<span class="val">"https://fonts.googleapis.com"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;link</span> <span class="atr">href</span>=<span class="val">"...?display=swap"</span> <span class="atr">rel</span>=<span class="val">"stylesheet"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- JS: defer = download paralel, jalankan setelah HTML --&gt;</span>
  <span class="tag">&lt;script</span> <span class="atr">src</span>=<span class="val">"app.js"</span> <span class="atr">defer</span><span class="tag">&gt;&lt;/script&gt;</span>

  <span class="cmt">&lt;!-- JS async = download paralel, jalankan segera --&gt;</span>
  <span class="tag">&lt;script</span> <span class="atr">src</span>=<span class="val">"analytics.js"</span> <span class="atr">async</span><span class="tag">&gt;&lt;/script&gt;</span>
<span class="tag">&lt;/head&gt;</span>` },
              tip: { type: 'tip', text: '💡 defer vs async: defer menjaga urutan eksekusi dan menunggu DOM selesai. async tidak menjamin urutan. Gunakan defer untuk script yang bergantung satu sama lain.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'perf-lazy', title: 'Lazy Loading & Code Splitting',
        desc: 'Muat resource hanya saat dibutuhkan untuk performa optimal.',
        materi: {
          intro: 'Lazy loading adalah teknik menunda pemuatan resource (gambar, video, komponen JS) hingga benar-benar dibutuhkan (masuk viewport atau dipicu user). Code splitting memecah bundle JS besar menjadi potongan kecil.',
          sections: [
            {
              title: '🔄 Lazy Loading dengan Intersection Observer',
              code: { lang: 'javascript', code: `<span class="cmt">// Lazy load gambar tanpa library</span>
<span class="kw">const</span> observer = <span class="kw">new</span> <span class="fn">IntersectionObserver</span>((entries) => {
  entries.<span class="fn">forEach</span>(entry => {
    <span class="kw">if</span> (entry.isIntersecting) {
      <span class="kw">const</span> img = entry.target;

      <span class="cmt">// Pindahkan data-src ke src</span>
      img.src         = img.dataset.src;
      img.srcset      = img.dataset.srcset || <span class="str">''</span>;
      img.classList.<span class="fn">add</span>(<span class="str">'loaded'</span>);

      observer.<span class="fn">unobserve</span>(img);
    }
  });
}, {
  rootMargin: <span class="str">'200px'</span>  <span class="cmt">// mulai load 200px sebelum masuk viewport</span>
});

document.<span class="fn">querySelectorAll</span>(<span class="str">'img[data-src]'</span>)
  .<span class="fn">forEach</span>(img => observer.<span class="fn">observe</span>(img));` }
            },
            {
              title: '✂️ Dynamic Import (Code Splitting)',
              code: { lang: 'javascript', code: `<span class="cmt">// Load modul hanya saat dibutuhkan</span>
document.<span class="fn">getElementById</span>(<span class="str">'btn-chart'</span>)
  .<span class="fn">addEventListener</span>(<span class="str">'click'</span>, <span class="kw">async</span> () => {
    <span class="cmt">// Chart library (~200KB) hanya dimuat saat diklik</span>
    <span class="kw">const</span> { Chart } = <span class="kw">await</span> <span class="fn">import</span>(<span class="str">'./chart.js'</span>);
    <span class="kw">new</span> <span class="fn">Chart</span>(ctx, config);
  });

<span class="cmt">// Preload module yang kemungkinan dibutuhkan</span>
<span class="tag">&lt;link</span> <span class="atr">rel</span>=<span class="val">"modulepreload"</span> <span class="atr">href</span>=<span class="val">"./chart.js"</span><span class="tag">&gt;</span>` },
              tip: { type: 'note', text: '📌 loading="lazy" bawaan HTML sudah cukup untuk gambar. Gunakan IntersectionObserver untuk kontrol lebih detail atau untuk elemen non-gambar.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'perf-runtime', title: 'Performa Runtime JavaScript',
        desc: 'Debounce, throttle, Web Worker, dan optimasi DOM.',
        materi: {
          intro: 'Performa tidak hanya soal ukuran file yang diunduh, tapi juga seberapa efisien JavaScript berjalan. JavaScript yang berat memblokir main thread dan membuat UI terasa lambat dan tidak responsif.',
          sections: [
            {
              title: '⏱️ Debounce & Throttle',
              code: { lang: 'javascript', code: `<span class="cmt">// DEBOUNCE — jalankan hanya setelah berhenti N ms</span>
<span class="cmt">// Ideal: search input, resize handler</span>
<span class="kw">function</span> <span class="fn">debounce</span>(fn, delay) {
  <span class="kw">let</span> timer;
  <span class="kw">return</span> (...args) => {
    <span class="fn">clearTimeout</span>(timer);
    timer = <span class="fn">setTimeout</span>(() => <span class="fn">fn</span>(...args), delay);
  };
}

<span class="kw">const</span> cariDebounce = <span class="fn">debounce</span>((q) => <span class="fn">fetch</span>(<span class="str">\`/api?q=\${q}\`</span>), <span class="num">300</span>);
input.<span class="fn">addEventListener</span>(<span class="str">'input'</span>, e => <span class="fn">cariDebounce</span>(e.target.value));

<span class="cmt">// THROTTLE — jalankan maksimal sekali per N ms</span>
<span class="cmt">// Ideal: scroll handler, mouse move</span>
<span class="kw">function</span> <span class="fn">throttle</span>(fn, limit) {
  <span class="kw">let</span> last = <span class="num">0</span>;
  <span class="kw">return</span> (...args) => {
    <span class="kw">const</span> now = Date.<span class="fn">now</span>();
    <span class="kw">if</span> (now - last >= limit) {
      last = now;
      <span class="fn">fn</span>(...args);
    }
  };
}

window.<span class="fn">addEventListener</span>(<span class="str">'scroll'</span>, <span class="fn">throttle</span>(updateNav, <span class="num">100</span>));` },
              tip: { type: 'tip', text: '💡 Animasi CSS (transform, opacity) jauh lebih performat dari animasi JS. GPU dapat mengeksekusinya tanpa melibatkan main thread.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'perf-measure', title: 'Mengukur & Monitoring',
        desc: 'Performance API, RUM, dan monitoring performa di production.',
        materi: {
          intro: 'Optimasi tanpa pengukuran hanyalah tebakan. Performance API browser memungkinkan kamu mengukur metrik secara programatik, sedangkan Real User Monitoring (RUM) mengumpulkan data dari pengguna nyata.',
          sections: [
            {
              title: '📏 Performance API',
              code: { lang: 'javascript', code: `<span class="cmt">// Ukur waktu eksekusi kode</span>
performance.<span class="fn">mark</span>(<span class="str">'mulai-render'</span>);
<span class="fn">renderKomponen</span>();
performance.<span class="fn">mark</span>(<span class="str">'selesai-render'</span>);

performance.<span class="fn">measure</span>(
  <span class="str">'durasi-render'</span>,
  <span class="str">'mulai-render'</span>,
  <span class="str">'selesai-render'</span>
);

<span class="kw">const</span> [entry] = performance.<span class="fn">getEntriesByName</span>(<span class="str">'durasi-render'</span>);
console.<span class="fn">log</span>(<span class="str">\`Render: \${entry.duration.toFixed(2)}ms\`</span>);

<span class="cmt">// Pantau Core Web Vitals via PerformanceObserver</span>
<span class="kw">new</span> <span class="fn">PerformanceObserver</span>((list) => {
  list.<span class="fn">getEntries</span>().<span class="fn">forEach</span>(entry => {
    <span class="kw">if</span> (entry.entryType === <span class="str">'largest-contentful-paint'</span>) {
      console.<span class="fn">log</span>(<span class="str">'LCP:'</span>, entry.startTime);
    }
  });
}).<span class="fn">observe</span>({ entryTypes: [<span class="str">'largest-contentful-paint'</span>] });` },
              tip: { type: 'note', text: '📌 Tools monitoring produksi: Sentry Performance, Datadog RUM, New Relic Browser. Library web-vitals dari Google mempermudah pengumpulan CWV.' }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'cli', color: 'green', icon: 'CLI', category: 'tools', level: 'Pemula',
    title: 'Command Line & Terminal',
    desc: 'Kuasai terminal untuk navigasi file, manajemen proses, npm, environment variable, shell script, dan koneksi SSH.',
    topics: ['Pengenalan CLI', 'Navigasi & File', 'Manajemen Proses', 'npm & Node.js', 'Environment Variables', 'Shell Script', 'SSH & Remote', 'Productivity Tips'],
    duration: '2-3 jam',
    resources: [
      { type: 'article', name: 'The Missing Semester of CS (MIT)', url: 'missing.csail.mit.edu' },
      { type: 'docs',    name: 'npm CLI Documentation',            url: 'docs.npmjs.com/cli/v10' },
      { type: 'tool',    name: 'Oh My Zsh (Zsh Framework)',        url: 'ohmyz.sh' },
      { type: 'article', name: 'Bash Guide for Beginners',         url: 'tldp.org/LDP/Bash-Beginners-Guide/html' },
      { type: 'tool',    name: 'tldr — Simplified Man Pages',      url: 'tldr.sh' },
      { type: 'article', name: 'Bash Scripting Cheatsheet',        url: 'devhints.io/bash' },
    ],
    roadmap: [
      {
        step: '01', id: 'cli-intro', title: 'Pengenalan CLI & Terminal',
        desc: 'Mengapa CLI penting, perbedaan shell, dan anatomi command.',
        materi: {
          intro: 'Command Line Interface (CLI) adalah cara berinteraksi dengan komputer menggunakan teks, bukan klik. Meski terlihat kuno, CLI jauh lebih powerful dan cepat dari GUI untuk banyak tugas — terutama di development dan server management.',
          sections: [
            {
              title: '🖥️ Kenapa Developer Pakai CLI?',
              list: [
                '<strong>Kecepatan</strong> — Perintah kompleks bisa diselesaikan dalam satu baris',
                '<strong>Otomatisasi</strong> — Buat script untuk menjalankan tugas berulang',
                '<strong>Remote server</strong> — Server Linux tidak punya GUI, hanya CLI via SSH',
                '<strong>Reproducible</strong> — Command bisa dibagikan dan dijalankan ulang dengan tepat',
                '<strong>Ekosistem dev</strong> — Git, npm, docker semuanya berbasis CLI'
              ],
              tip: { type: 'note', text: '📌 Shell adalah program yang menerjemahkan perintahmu. Bash adalah default di Linux, Zsh default di macOS (sejak Catalina), PowerShell di Windows. Ketiganya mirip untuk perintah dasar.' }
            },
            {
              title: '📝 Anatomi Sebuah Command',
              code: { lang: 'bash', code: `<span class="cmt"># Struktur: program [opsi/flags] [argumen]</span>
ls -la /home/user

<span class="cmt"># ls     = program (list directory)</span>
<span class="cmt"># -la    = flags (-l: format panjang, -a: tampilkan hidden)</span>
<span class="cmt"># /home  = argumen (direktori yang dilihat)</span>

<span class="cmt"># Opsi bisa digabung</span>
ls -l -a -h  <span class="cmt"># sama dengan...</span>
ls -lah      <span class="cmt"># ini lebih singkat</span>

<span class="cmt"># Bantuan untuk setiap perintah</span>
man ls        <span class="cmt"># manual lengkap</span>
ls --help     <span class="cmt"># bantuan singkat</span>
tldr ls       <span class="cmt"># contoh praktis (perlu install tldr)</span>` }
            }
          ]
        }
      },
      {
        step: '02', id: 'cli-navigation', title: 'Navigasi & Manajemen File',
        desc: 'pwd, ls, cd, mkdir, cp, mv, rm, dan wildcards.',
        materi: {
          intro: 'Navigasi direktori dan manajemen file adalah fondasi CLI. Menguasai perintah-perintah ini memungkinkan kamu bekerja lebih cepat dari menggunakan File Explorer.',
          sections: [
            {
              title: '📁 Navigasi Direktori',
              code: { lang: 'bash', code: `<span class="cmt"># Lihat direktori saat ini</span>
pwd         <span class="cmt"># Print Working Directory</span>

<span class="cmt"># Lihat isi direktori</span>
ls          <span class="cmt"># daftar file</span>
ls -la      <span class="cmt"># detail + hidden files</span>
ls -lh      <span class="cmt"># ukuran human-readable (KB, MB)</span>

<span class="cmt"># Pindah direktori</span>
cd /var/www/html    <span class="cmt"># path absolut</span>
cd project/src      <span class="cmt"># path relatif</span>
cd ..               <span class="cmt"># naik satu level</span>
cd ~                <span class="cmt"># ke home directory</span>
cd -                <span class="cmt"># kembali ke direktori sebelumnya</span>` }
            },
            {
              title: '✂️ Operasi File & Folder',
              code: { lang: 'bash', code: `<span class="cmt"># Buat direktori</span>
mkdir proyek
mkdir -p proyek/src/components  <span class="cmt"># buat nested sekaligus</span>

<span class="cmt"># Buat file</span>
touch index.html style.css

<span class="cmt"># Copy</span>
cp file.txt backup.txt
cp -r folder/ folder-backup/  <span class="cmt"># -r untuk folder</span>

<span class="cmt"># Pindah / Rename</span>
mv file.txt /var/www/          <span class="cmt"># pindah</span>
mv old-name.txt new-name.txt   <span class="cmt"># rename</span>

<span class="cmt"># Hapus (HATI-HATI — tidak ada recycle bin!)</span>
rm file.txt
rm -rf folder/   <span class="cmt"># -r: rekursif, -f: paksa. SANGAT BERBAHAYA</span>

<span class="cmt"># Lihat isi file</span>
cat file.txt           <span class="cmt"># tampilkan semua</span>
less file.txt          <span class="cmt"># scroll (q untuk keluar)</span>
head -n 20 file.txt    <span class="cmt"># 20 baris pertama</span>
tail -f app.log        <span class="cmt"># real-time log monitoring</span>` },
              tip: { type: 'warn', text: '⚠️ rm -rf tidak bisa di-undo. Selalu cek dua kali sebelum menjalankannya. Gunakan trash-cli sebagai alternatif yang lebih aman.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'cli-search', title: 'Pencarian & Teks',
        desc: 'grep, find, pipe (|), dan redirect (> >>).',
        materi: {
          intro: 'Kemampuan mencari dan memanipulasi teks adalah salah satu kekuatan terbesar CLI. grep, find, dan operator pipe (|) memungkinkan kamu memproses data dengan cara yang tidak mungkin dilakukan di GUI.',
          sections: [
            {
              title: '🔍 grep & find',
              code: { lang: 'bash', code: `<span class="cmt"># grep — cari teks dalam file</span>
grep "error" app.log           <span class="cmt"># cari kata "error"</span>
grep -i "error" app.log        <span class="cmt"># -i: case insensitive</span>
grep -r "TODO" ./src/          <span class="cmt"># -r: rekursif semua file</span>
grep -n "function" script.js   <span class="cmt"># -n: tampilkan nomor baris</span>
grep -v "debug" app.log        <span class="cmt"># -v: BUKAN "debug"</span>

<span class="cmt"># find — cari file/folder</span>
find . -name "*.js"            <span class="cmt"># semua file .js</span>
find . -name "*.log" -delete   <span class="cmt"># cari dan hapus</span>
find . -type d -name "node_modules" <span class="cmt"># cari folder</span>
find . -mtime -7               <span class="cmt"># dimodifikasi < 7 hari lalu</span>` }
            },
            {
              title: '🔗 Pipe & Redirect',
              code: { lang: 'bash', code: `<span class="cmt"># Pipe (|) — output command kiri → input command kanan</span>
ls -la | grep ".js"            <span class="cmt"># filter hasil ls</span>
cat log.txt | grep "ERROR" | wc -l  <span class="cmt"># hitung baris error</span>
ps aux | grep node             <span class="cmt"># cari proses node</span>

<span class="cmt"># Redirect (>) — output ke file</span>
ls -la > daftar-file.txt       <span class="cmt"># tulis ke file (overwrite)</span>
echo "log baru" >> app.log     <span class="cmt"># >> append (tambahkan)</span>
npm test 2> error.log          <span class="cmt"># 2> redirect stderr</span>
npm build > out.log 2>&1       <span class="cmt"># stdout + stderr ke file</span>` },
              tip: { type: 'tip', text: '💡 Pipe adalah fitur paling powerful CLI. Setiap program Linux dirancang untuk membaca stdin dan menulis stdout — ini yang membuat mereka bisa dikombinasikan.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'cli-npm', title: 'npm & Node.js',
        desc: 'npm install, scripts, package.json, dan npx.',
        materi: {
          intro: 'npm (Node Package Manager) adalah package manager JavaScript terbesar di dunia. Hampir semua tooling modern (bundler, linter, test runner) diinstall dan dijalankan via npm.',
          sections: [
            {
              title: '📦 npm Essentials',
              code: { lang: 'bash', code: `<span class="cmt"># Inisialisasi proyek baru</span>
npm init           <span class="cmt"># interaktif</span>
npm init -y        <span class="cmt"># jawab semua dengan default</span>

<span class="cmt"># Install package</span>
npm install axios          <span class="cmt"># dependencies (production)</span>
npm install -D eslint      <span class="cmt"># devDependencies (development only)</span>
npm install -g nodemon     <span class="cmt"># global (tersedia di semua proyek)</span>
npm ci                     <span class="cmt"># install dari package-lock.json (CI/CD)</span>

<span class="cmt"># Update & hapus</span>
npm update axios           <span class="cmt"># update ke versi terbaru</span>
npm uninstall axios        <span class="cmt"># hapus package</span>
npm outdated               <span class="cmt"># cek package yang outdated</span>

<span class="cmt"># Jalankan scripts dari package.json</span>
npm run dev
npm run build
npm test                   <span class="cmt"># shortcut untuk npm run test</span>

<span class="cmt"># npx — jalankan package tanpa install global</span>
npx create-react-app my-app
npx prettier --write .` }
            },
            {
              title: '📄 package.json Scripts',
              code: { lang: 'bash', code: `<span class="cmt">// package.json</span>
{
  "scripts": {
    "dev":     "node server.js",
    "build":   "node build.js",
    "test":    "jest",
    "lint":    "eslint src/",
    "format":  "prettier --write .",

    <span class="cmt">// Pre/post hooks — otomatis jalan sebelum/sesudah</span>
    "prebuild": "npm run lint",
    "postbuild": "echo Build selesai!"
  }
}` },
              tip: { type: 'note', text: '📌 Jangan commit folder node_modules ke Git! Tambahkan ke .gitignore. Siapapun yang clone repo bisa jalankan npm install untuk mengunduh ulang semua dependency.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'cli-env', title: 'Environment Variables',
        desc: 'export, .env file, dan manajemen konfigurasi.',
        materi: {
          intro: 'Environment variables adalah variabel yang tersedia di seluruh lingkungan (environment) sistem, bukan hanya di satu program. Digunakan untuk menyimpan konfigurasi seperti API key, database URL, dan port — tanpa hardcode di kode.',
          sections: [
            {
              title: '⚙️ Environment Variables Dasar',
              code: { lang: 'bash', code: `<span class="cmt"># Set dan tampilkan env var (sesi saat ini)</span>
export PORT=3000
export DB_URL="mongodb://localhost:27017"
echo $PORT          <span class="cmt"># 3000</span>

<span class="cmt"># Lihat semua env var</span>
env
printenv PORT

<span class="cmt"># Unset</span>
unset PORT

<span class="cmt"># Set hanya untuk satu command</span>
NODE_ENV=production node server.js` }
            },
            {
              title: '📁 File .env',
              code: { lang: 'bash', code: `<span class="cmt"># .env — simpan di root proyek</span>
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASS=rahasia123
API_KEY=abcdef123456

<span class="cmt"># JANGAN commit .env ke Git!</span>
<span class="cmt"># Tambahkan ke .gitignore:</span>
echo ".env" >> .gitignore

<span class="cmt"># Buat .env.example untuk dokumentasi</span>
<span class="cmt"># .env.example (boleh di-commit, tanpa nilai asli)</span>
PORT=
NODE_ENV=
DB_HOST=
API_KEY=` },
              tip: { type: 'warn', text: '⚠️ JANGAN pernah commit file .env yang berisi API key, password, atau secret nyata ke repository. Gunakan .env.example sebagai template tanpa nilai sensitif.' }
            }
          ]
        }
      },
      {
        step: '06', id: 'cli-script', title: 'Shell Scripting Dasar',
        desc: 'Menulis script bash untuk otomatisasi tugas berulang.',
        materi: {
          intro: 'Shell script adalah file teks berisi urutan perintah CLI yang dijalankan secara otomatis. Sempurna untuk otomatisasi tugas berulang: backup file, deploy aplikasi, atau setup lingkungan.',
          sections: [
            {
              title: '📜 Struktur Shell Script',
              code: { lang: 'bash', code: `<span class="cmt">#!/bin/bash</span>
<span class="cmt"># Shebang: memberitahu OS untuk pakai bash</span>
<span class="cmt"># File: deploy.sh</span>

<span class="cmt"># Variabel</span>
NAMA="CodeStack"
VERSI="1.0.0"

<span class="cmt"># Input & Output</span>
echo "Deploy $NAMA v$VERSI"
read -p "Lanjutkan? (y/n): " jawab

<span class="cmt"># Kondisi</span>
if [ "$jawab" = "y" ]; then
  echo "Memulai deploy..."
  npm run build
  echo "✓ Build selesai"
else
  echo "Deploy dibatalkan."
  exit 1
fi

<span class="cmt"># Loop</span>
for file in dist/*.js; do
  echo "Compress: $file"
  gzip -k "$file"
done

echo "✅ Deploy selesai!"` }
            },
            {
              title: '🚀 Menjalankan Script',
              code: { lang: 'bash', code: `<span class="cmt"># Beri izin eksekusi</span>
chmod +x deploy.sh

<span class="cmt"># Jalankan script</span>
./deploy.sh
bash deploy.sh   <span class="cmt"># alternatif tanpa chmod</span>

<span class="cmt"># Jalankan dan simpan output ke log</span>
./deploy.sh | tee deploy.log` },
              tip: { type: 'tip', text: '💡 Tambahkan set -e di baris kedua script (setelah shebang) agar script langsung berhenti jika ada perintah yang gagal. Sangat berguna untuk script deploy.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'cli-ssh', title: 'SSH & Remote Server',
        desc: 'Koneksi ke server remote, SSH key, dan transfer file.',
        materi: {
          intro: 'SSH (Secure Shell) adalah protokol untuk mengakses dan mengelola server remote secara aman. Sebagai developer, kamu akan menggunakan SSH untuk deploy aplikasi, mengelola VPS, atau bekerja di server tim.',
          sections: [
            {
              title: '🔑 Koneksi SSH & SSH Key',
              code: { lang: 'bash', code: `<span class="cmt"># Koneksi dasar</span>
ssh username@ip-server          <span class="cmt"># misal: ssh root@192.168.1.1</span>
ssh -p 2222 user@server.com    <span class="cmt"># port custom</span>

<span class="cmt"># Generate SSH key pair (sekali saja)</span>
ssh-keygen -t ed25519 -C "email@kamu.com"
<span class="cmt"># Menghasilkan: ~/.ssh/id_ed25519 (private) & id_ed25519.pub (public)</span>

<span class="cmt"># Copy public key ke server (login otomatis tanpa password)</span>
ssh-copy-id username@server.com

<span class="cmt"># Transfer file dengan SCP</span>
scp file.txt user@server:/var/www/     <span class="cmt"># upload</span>
scp user@server:/log/app.log ./        <span class="cmt"># download</span>
scp -r folder/ user@server:/var/www/   <span class="cmt"># folder</span>` },
              tip: { type: 'tip', text: '💡 Gunakan SSH key (bukan password) untuk keamanan lebih baik. Ed25519 adalah algoritma terbaru dan paling direkomendasikan saat ini.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'cli-tips', title: 'Productivity Tips & Tricks',
        desc: 'Shortcut, alias, history, dan konfigurasi terminal.',
        materi: {
          intro: 'Terminal bisa jauh lebih produktif dengan shortcut keyboard, alias untuk perintah panjang, dan konfigurasi yang tepat. Developer berpengalaman menghemat puluhan menit sehari dari tips ini.',
          sections: [
            {
              title: '⌨️ Shortcut Keyboard Terminal',
              list: [
                '<strong>Ctrl+C</strong> — Hentikan program yang berjalan',
                '<strong>Ctrl+L</strong> — Clear layar (sama dengan perintah clear)',
                '<strong>Ctrl+A / E</strong> — Pindah ke awal / akhir baris',
                '<strong>Ctrl+R</strong> — Cari riwayat command (reverse search)',
                '<strong>Tab</strong> — Auto-complete nama file/folder/perintah',
                '<strong>Tab Tab</strong> — Tampilkan semua kemungkinan auto-complete',
                '<strong>↑ ↓</strong> — Navigasi riwayat command',
                '<strong>!!</strong> — Ulangi command terakhir (misal: sudo !!)'
              ]
            },
            {
              title: '🔧 Alias & Konfigurasi ~/.bashrc',
              code: { lang: 'bash', code: `<span class="cmt"># Tambahkan ke ~/.bashrc atau ~/.zshrc</span>

<span class="cmt"># Alias — shortcut untuk perintah panjang</span>
alias ll='ls -lah'
alias gs='git status'
alias ga='git add .'
alias gc='git commit -m'
alias gp='git push'
alias dev='npm run dev'
alias ..='cd ..'
alias ...='cd ../..'

<span class="cmt"># Fungsi</span>
mkcd() {
  mkdir -p "$1" && cd "$1"
}
<span class="cmt"># Penggunaan: mkcd proyek-baru</span>

<span class="cmt"># Reload konfigurasi setelah edit</span>
source ~/.bashrc` },
              tip: { type: 'tip', text: '💡 Oh My Zsh adalah framework untuk Zsh yang menyediakan ratusan plugin dan tema yang mempercantik dan mempercepat terminal. Sangat direkomendasikan untuk macOS dan Linux.' }
            }
          ]
        }
      }
    ]
  },
  {
    id: 'security', color: 'pink', icon: 'SEC', category: 'backend', level: 'Lanjutan',
    title: 'Web Security Basics',
    desc: 'Pelajari XSS, CSRF, SQL Injection, HTTPS, autentikasi, dan cara mitigasi ancaman web paling umum.',
    topics: ['OWASP Top 10', 'XSS (Cross-Site Scripting)', 'CSRF', 'SQL Injection', 'HTTPS & TLS', 'Autentikasi & Password', 'Security Headers', 'Input Validation'],
    duration: '3-4 jam',
    resources: [
      { type: 'docs',    name: 'OWASP Top 10 (2021)',                    url: 'owasp.org/www-project-top-ten' },
      { type: 'tool',    name: 'Web Security Academy (PortSwigger)',      url: 'portswigger.net/web-security' },
      { type: 'docs',    name: 'MDN Web Security Guide',                  url: 'developer.mozilla.org/en-US/docs/Web/Security' },
      { type: 'tool',    name: 'Mozilla Observatory (Scan Headers)',      url: 'observatory.mozilla.org' },
      { type: 'article', name: 'OWASP Cheat Sheet Series',               url: 'cheatsheetseries.owasp.org' },
      { type: 'tool',    name: 'Have I Been Pwned (Password Breach Check)',url: 'haveibeenpwned.com' },
    ],
    roadmap: [
      {
        step: '01', id: 'sec-owasp', title: 'OWASP Top 10',
        desc: '10 risiko keamanan web paling kritis menurut OWASP 2021.',
        materi: {
          intro: 'OWASP (Open Web Application Security Project) adalah organisasi nirlaba yang mempublikasikan daftar 10 risiko keamanan web paling berbahaya. OWASP Top 10 adalah standar referensi keamanan web yang digunakan industri global.',
          sections: [
            {
              title: '🔟 OWASP Top 10 (2021)',
              list: [
                '<strong>A01 — Broken Access Control</strong> — User bisa mengakses resource yang bukan haknya (melihat data orang lain, mengakses admin panel)',
                '<strong>A02 — Cryptographic Failures</strong> — Data sensitif tidak dienkripsi, atau enkripsi lemah (MD5, SHA1 untuk password)',
                '<strong>A03 — Injection</strong> — SQL Injection, Command Injection, LDAP Injection karena input tidak disanitasi',
                '<strong>A04 — Insecure Design</strong> — Arsitektur dan desain yang secara fundamental tidak aman',
                '<strong>A05 — Security Misconfiguration</strong> — Default credentials, error message menampilkan info sensitif, debug mode aktif di production',
                '<strong>A06 — Vulnerable Components</strong> — Menggunakan library/framework dengan vulnerability yang sudah diketahui',
                '<strong>A07 — Auth Failures</strong> — Implementasi autentikasi yang lemah: password tidak di-hash, session tidak di-invalidate',
                '<strong>A08 — Software Integrity Failures</strong> — CI/CD pipeline tidak aman, update otomatis tanpa verifikasi',
                '<strong>A09 — Logging Failures</strong> — Tidak ada logging untuk event keamanan, log tidak dipantau',
                '<strong>A10 — SSRF</strong> — Server-Side Request Forgery: server bisa dipaksa melakukan request ke URL berbahaya'
              ],
              tip: { type: 'note', text: '📌 Keamanan bukan fitur tambahan — harus dipertimbangkan sejak awal desain (Security by Design). Memperbaiki celah keamanan setelah production jauh lebih mahal.' }
            }
          ]
        }
      },
      {
        step: '02', id: 'sec-xss', title: 'XSS — Cross-Site Scripting',
        desc: 'Jenis XSS, cara kerja serangan, dan pencegahan.',
        materi: {
          intro: 'XSS (Cross-Site Scripting) adalah serangan di mana penyerang menyisipkan script berbahaya ke halaman web yang kemudian dieksekusi di browser korban. XSS bisa digunakan untuk mencuri cookie/session, redirect pengguna, atau mengubah tampilan halaman.',
          sections: [
            {
              title: '💉 Jenis-jenis XSS',
              list: [
                '<strong>Reflected XSS</strong> — Script berbahaya di URL langsung dieksekusi. Misal: /search?q=<script>alert(1)</script>',
                '<strong>Stored XSS</strong> — Script berbahaya tersimpan di database (komentar, profil) dan dieksekusi setiap halaman dimuat. Paling berbahaya.',
                '<strong>DOM-based XSS</strong> — Script berbahaya memanipulasi DOM via JavaScript di sisi klien, tanpa menyentuh server.'
              ]
            },
            {
              title: '🛡️ Pencegahan XSS',
              code: { lang: 'javascript', code: `<span class="cmt">// ❌ BERBAHAYA — langsung inject ke DOM</span>
element.innerHTML = userInput;
document.write(userInput);

<span class="cmt">// ✅ AMAN — gunakan textContent</span>
element.textContent = userInput;

<span class="cmt">// ✅ Encode HTML sebelum render</span>
<span class="kw">function</span> <span class="fn">escapeHtml</span>(str) {
  <span class="kw">return</span> str
    .<span class="fn">replace</span>(<span class="str">/&/g</span>,  <span class="str">'&amp;amp;'</span>)
    .<span class="fn">replace</span>(<span class="str">/</span><span class="str">&lt;/g</span>, <span class="str">'&amp;lt;'</span>)
    .<span class="fn">replace</span>(<span class="str">/&gt;/g</span>, <span class="str">'&amp;gt;'</span>)
    .<span class="fn">replace</span>(<span class="str">/"/g</span>,  <span class="str">'&amp;quot;'</span>)
    .<span class="fn">replace</span>(<span class="str">/'/g</span>,  <span class="str">'&#x27;'</span>);
}

<span class="cmt">// ✅ Content Security Policy (CSP) di header</span>
<span class="cmt">// Content-Security-Policy: default-src 'self';</span>
<span class="cmt">// script-src 'self' 'nonce-{random}';</span>` },
              tip: { type: 'warn', text: '⚠️ Jangan pernah gunakan innerHTML dengan data dari user atau URL. Gunakan textContent untuk teks, dan DOMPurify library untuk kasus yang butuh HTML.' }
            }
          ]
        }
      },
      {
        step: '03', id: 'sec-csrf', title: 'CSRF — Cross-Site Request Forgery',
        desc: 'Cara kerja CSRF dan perlindungan dengan CSRF token.',
        materi: {
          intro: 'CSRF adalah serangan di mana penyerang mengelabui browser korban untuk mengirim request ke website target tanpa sepengetahuan korban. Karena browser otomatis menyertakan cookie, request terlihat sah.',
          sections: [
            {
              title: '🎭 Cara Kerja CSRF',
              content: 'Skenario: User login ke bank.com. Di tab lain, user membuka evil.com yang punya form tersembunyi yang auto-submit ke bank.com/transfer. Browser mengirim cookie bank.com secara otomatis, sehingga transfer berhasil.',
              tip: { type: 'note', text: '📌 CSRF hanya bisa dilakukan via state-changing request (POST, PUT, DELETE). GET request tidak boleh mengubah data — ini prinsip REST yang juga melindungi dari CSRF.' }
            },
            {
              title: '🛡️ Pencegahan CSRF',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// 1. CSRF Token — generate token unik per sesi</span>
<span class="fn">session_start</span>();

<span class="kw">if</span> (<span class="fn">empty</span>(<span class="var">$_SESSION</span>[<span class="str">'csrf_token'</span>])) {
  <span class="var">$_SESSION</span>[<span class="str">'csrf_token'</span>] = <span class="fn">bin2hex</span>(<span class="fn">random_bytes</span>(<span class="num">32</span>));
}

<span class="cmt">// 2. Sisipkan token di form</span>
<span class="fn">echo</span> <span class="str">'&lt;input type="hidden" name="csrf_token" value="'</span>
   . <span class="fn">htmlspecialchars</span>(<span class="var">$_SESSION</span>[<span class="str">'csrf_token'</span>])
   . <span class="str">'"&gt;'</span>;

<span class="cmt">// 3. Validasi token saat proses form</span>
<span class="kw">if</span> (<span class="var">$_POST</span>[<span class="str">'csrf_token'</span>] !== <span class="var">$_SESSION</span>[<span class="str">'csrf_token'</span>]) {
  <span class="fn">die</span>(<span class="str">'Invalid CSRF token'</span>);
}
<span class="tag">?&gt;</span>` },
              tip: { type: 'tip', text: '💡 Cookie SameSite=Strict atau SameSite=Lax memberikan perlindungan CSRF otomatis di browser modern tanpa perlu token manual. Gunakan keduanya untuk keamanan berlapis.' }
            }
          ]
        }
      },
      {
        step: '04', id: 'sec-sqli', title: 'SQL Injection',
        desc: 'Cara kerja SQL Injection dan pencegahan dengan prepared statements.',
        materi: {
          intro: 'SQL Injection adalah serangan paling merusak dalam sejarah web security. Penyerang menyisipkan kode SQL berbahaya ke dalam input form yang kemudian dieksekusi oleh database, bisa mengakibatkan kebocoran data, modifikasi, atau penghapusan seluruh database.',
          sections: [
            {
              title: '💉 Contoh Serangan SQLi',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// ❌ BERBAHAYA — string concatenation langsung</span>
<span class="var">$username</span> = <span class="var">$_POST</span>[<span class="str">'username'</span>];
<span class="var">$query</span> = <span class="str">"SELECT * FROM users WHERE username = '<span class="var">$username</span>'"</span>;

<span class="cmt">// Jika username diisi: ' OR '1'='1</span>
<span class="cmt">// Query jadi: SELECT * FROM users WHERE username = '' OR '1'='1'</span>
<span class="cmt">// → Mengembalikan SEMUA user! Login bypass.</span>

<span class="cmt">// Jika username diisi: '; DROP TABLE users; --</span>
<span class="cmt">// Query jadi: ... WHERE username = ''; DROP TABLE users; --'</span>
<span class="cmt">// → MENGHAPUS seluruh tabel users!</span>
<span class="tag">?&gt;</span>` }
            },
            {
              title: '🛡️ Pencegahan: Prepared Statements',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// ✅ AMAN — selalu gunakan prepared statements</span>
<span class="var">$stmt</span> = <span class="var">$pdo</span>-><span class="fn">prepare</span>(
  <span class="str">"SELECT * FROM users WHERE username = ? AND password = ?"</span>
);

<span class="cmt">// Data dikirim terpisah dari query → tidak bisa manipulasi SQL</span>
<span class="var">$stmt</span>-><span class="fn">execute</span>([<span class="var">$_POST</span>[<span class="str">'username'</span>], <span class="var">$_POST</span>[<span class="str">'password'</span>]]);

<span class="cmt">// Atau dengan named parameters</span>
<span class="var">$stmt</span> = <span class="var">$pdo</span>-><span class="fn">prepare</span>(
  <span class="str">"SELECT * FROM users WHERE username = :user"</span>
);
<span class="var">$stmt</span>-><span class="fn">execute</span>([<span class="str">':user'</span> => <span class="var">$_POST</span>[<span class="str">'username'</span>]]);

<span class="cmt">// Prinsip Least Privilege:</span>
<span class="cmt">// Buat user database khusus aplikasi dengan hak minimal</span>
<span class="cmt">// GRANT SELECT, INSERT, UPDATE ON db.* TO 'app_user'@'localhost';</span>
<span class="tag">?&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ Tidak ada alasan untuk tidak menggunakan prepared statements. String concatenation untuk query SQL adalah kesalahan serius yang tidak bisa dibenarkan.' }
            }
          ]
        }
      },
      {
        step: '05', id: 'sec-https', title: 'HTTPS & TLS',
        desc: 'Cara kerja HTTPS, sertifikat SSL/TLS, dan konfigurasi.',
        materi: {
          intro: 'HTTPS (HTTP Secure) adalah HTTP yang dienkripsi dengan TLS (Transport Layer Security). Semua data antara browser dan server dienkripsi sehingga tidak bisa dibaca atau dimodifikasi oleh pihak ketiga (man-in-the-middle).',
          sections: [
            {
              title: '🔒 Mengapa HTTPS Wajib?',
              list: [
                '<strong>Enkripsi</strong> — Data (termasuk password, kartu kredit) tidak bisa dibaca pihak ketiga',
                '<strong>Integritas</strong> — Data tidak bisa dimodifikasi di perjalanan',
                '<strong>Autentikasi</strong> — User bisa memverifikasi mereka terhubung ke server yang benar',
                '<strong>SEO</strong> — Google memberikan ranking lebih tinggi untuk HTTPS',
                '<strong>Browser warning</strong> — Chrome menampilkan peringatan "Not Secure" untuk HTTP',
                '<strong>HTTP/2 & HTTP/3</strong> — Browser modern hanya mendukung HTTP/2 di atas HTTPS'
              ],
              tip: { type: 'tip', text: '💡 Let\'s Encrypt menyediakan sertifikat SSL gratis dan otomatis. Gunakan Certbot untuk instalasi di server, atau aktifkan HTTPS otomatis di Netlify/Vercel.' }
            },
            {
              title: '⚙️ HSTS — Paksa HTTPS',
              code: { lang: 'bash', code: `<span class="cmt"># Header HSTS — beritahu browser untuk selalu pakai HTTPS</span>
<span class="cmt"># Tambahkan di nginx.conf atau via server header</span>

Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

<span class="cmt"># max-age=31536000 = 1 tahun (dalam detik)</span>
<span class="cmt"># includeSubDomains = berlaku juga untuk subdomain</span>
<span class="cmt"># preload = daftarkan ke browser preload list</span>

<span class="cmt"># Di nginx:</span>
add_header Strict-Transport-Security
  "max-age=31536000; includeSubDomains; preload" always;

<span class="cmt"># Redirect HTTP ke HTTPS</span>
server {
  listen 80;
  return 301 https://$host$request_uri;
}` }
            }
          ]
        }
      },
      {
        step: '06', id: 'sec-auth', title: 'Autentikasi & Password',
        desc: 'Hashing password yang benar, JWT, dan session security.',
        materi: {
          intro: 'Autentikasi yang lemah adalah salah satu penyebab utama kebocoran data. Menyimpan password dalam plain text atau dengan hashing lemah (MD5, SHA1) adalah kesalahan fatal yang sudah mengorbankan miliaran akun pengguna.',
          sections: [
            {
              title: '🔐 Hashing Password yang Benar',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="cmt">// ❌ JANGAN PERNAH lakukan ini</span>
<span class="var">$hash_salah</span> = <span class="fn">md5</span>(<span class="var">$password</span>);       <span class="cmt">// MD5 = tidak aman</span>
<span class="var">$hash_salah</span> = <span class="fn">sha1</span>(<span class="var">$password</span>);      <span class="cmt">// SHA1 = tidak aman</span>
<span class="var">$hash_salah</span> = <span class="fn">sha256</span>(<span class="var">$password</span>);    <span class="cmt">// masih kurang (tanpa salt)</span>

<span class="cmt">// ✅ Gunakan password_hash() — bcrypt dengan salt otomatis</span>
<span class="var">$hash</span> = <span class="fn">password_hash</span>(<span class="var">$password</span>, PASSWORD_BCRYPT);
<span class="cmt">// Hasilkan: $2y$10$...hash unik setiap kali...</span>

<span class="cmt">// ✅ Verifikasi password saat login</span>
<span class="kw">if</span> (<span class="fn">password_verify</span>(<span class="var">$input_password</span>, <span class="var">$hash_di_database</span>)) {
  <span class="fn">echo</span> <span class="str">"Login berhasil!"</span>;
} <span class="kw">else</span> {
  <span class="fn">echo</span> <span class="str">"Password salah!"</span>;
}

<span class="cmt">// ✅ Argon2id — lebih kuat dari bcrypt (PHP 7.2+)</span>
<span class="var">$hash</span> = <span class="fn">password_hash</span>(<span class="var">$password</span>, PASSWORD_ARGON2ID);
<span class="tag">?&gt;</span>` },
              tip: { type: 'warn', text: '⚠️ MD5 dan SHA1/SHA256 tanpa salt bisa di-crack dengan rainbow table dalam hitungan detik. SELALU gunakan password_hash() di PHP atau bcrypt/argon2 di bahasa lain.' }
            }
          ]
        }
      },
      {
        step: '07', id: 'sec-headers', title: 'Security Headers',
        desc: 'CSP, X-Frame-Options, CORS, dan header keamanan penting lainnya.',
        materi: {
          intro: 'Security headers adalah respons HTTP yang memberitahu browser cara berperilaku untuk meningkatkan keamanan. Mengaktifkan header yang tepat bisa mencegah banyak serangan tanpa perubahan kode aplikasi.',
          sections: [
            {
              title: '🛡️ Header Keamanan Penting',
              code: { lang: 'bash', code: `<span class="cmt"># nginx.conf — tambahkan security headers</span>

<span class="cmt"># CSP — batasi sumber resource yang boleh dimuat</span>
add_header Content-Security-Policy
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'";

<span class="cmt"># Cegah clickjacking (website di dalam iframe)</span>
add_header X-Frame-Options "SAMEORIGIN";

<span class="cmt"># Aktifkan XSS filter browser (lama, tapi masih berguna)</span>
add_header X-XSS-Protection "1; mode=block";

<span class="cmt"># Cegah MIME sniffing</span>
add_header X-Content-Type-Options "nosniff";

<span class="cmt"># Batasi info referrer</span>
add_header Referrer-Policy "strict-origin-when-cross-origin";

<span class="cmt"># Batasi API browser yang bisa diakses</span>
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(self)";` },
              tip: { type: 'tip', text: '💡 Gunakan Mozilla Observatory (observatory.mozilla.org) untuk scan dan nilai security headers website kamu secara gratis. Target nilai A atau A+.' }
            }
          ]
        }
      },
      {
        step: '08', id: 'sec-validation', title: 'Input Validation & Sanitasi',
        desc: 'Validasi server-side, whitelist input, dan prinsip defense in depth.',
        materi: {
          intro: 'Semua input dari pengguna harus dianggap berbahaya dan tidak bisa dipercaya. Validasi memastikan data sesuai format yang diharapkan. Sanitasi membersihkan data dari karakter berbahaya. Keduanya wajib dilakukan di sisi server.',
          sections: [
            {
              title: '✅ Prinsip Validasi Input',
              list: [
                '<strong>Never Trust User Input</strong> — Semua data dari browser (form, URL, header, cookie) bisa dimanipulasi',
                '<strong>Server-side validation wajib</strong> — Validasi HTML5/JavaScript di browser bisa di-bypass',
                '<strong>Whitelist > Blacklist</strong> — Tentukan apa yang BOLEH, bukan yang tidak boleh. Lebih aman.',
                '<strong>Validasi tipe data</strong> — Pastikan angka adalah angka, email format valid, dll.',
                '<strong>Validasi panjang</strong> — Batasi panjang input untuk mencegah buffer overflow dan DoS'
              ]
            },
            {
              title: '🧹 Contoh Validasi & Sanitasi',
              code: { lang: 'php', code: `<span class="tag">&lt;?php</span>
<span class="kw">function</span> <span class="fn">validasiInput</span>(<span class="kw">array</span> <span class="var">$data</span>): <span class="kw">array</span> {
  <span class="var">$errors</span> = [];
  <span class="var">$clean</span>  = [];

  <span class="cmt">// Nama: wajib, 2-100 karakter, hanya huruf & spasi</span>
  <span class="var">$nama</span> = <span class="fn">trim</span>(<span class="fn">htmlspecialchars</span>(<span class="var">$data</span>[<span class="str">'nama'</span>] ?? <span class="str">''</span>));
  <span class="kw">if</span> (<span class="fn">empty</span>(<span class="var">$nama</span>) || <span class="fn">strlen</span>(<span class="var">$nama</span>) < <span class="num">2</span>) {
    <span class="var">$errors</span>[] = <span class="str">'Nama minimal 2 karakter'</span>;
  } <span class="kw">elseif</span> (!<span class="fn">preg_match</span>(<span class="str">'/^[a-zA-Z\s]+$/'</span>, <span class="var">$nama</span>)) {
    <span class="var">$errors</span>[] = <span class="str">'Nama hanya boleh huruf dan spasi'</span>;
  } <span class="kw">else</span> {
    <span class="var">$clean</span>[<span class="str">'nama'</span>] = <span class="var">$nama</span>;
  }

  <span class="cmt">// Email: gunakan filter_var</span>
  <span class="var">$email</span> = <span class="fn">filter_var</span>(<span class="var">$data</span>[<span class="str">'email'</span>] ?? <span class="str">''</span>, FILTER_SANITIZE_EMAIL);
  <span class="kw">if</span> (!<span class="fn">filter_var</span>(<span class="var">$email</span>, FILTER_VALIDATE_EMAIL)) {
    <span class="var">$errors</span>[] = <span class="str">'Format email tidak valid'</span>;
  } <span class="kw">else</span> {
    <span class="var">$clean</span>[<span class="str">'email'</span>] = <span class="var">$email</span>;
  }

  <span class="kw">return</span> [<span class="str">'errors'</span> => <span class="var">$errors</span>, <span class="str">'data'</span> => <span class="var">$clean</span>];
}
<span class="tag">?&gt;</span>` },
              tip: { type: 'note', text: '📌 Defense in Depth: terapkan keamanan berlapis. Validasi di frontend (UX) + validasi di backend (keamanan) + prepared statements (database) + CSP (browser). Satu lapisan gagal, lapisan lain masih melindungi.' }
            }
          ]
        }
      }
    ]
  }
];

// ── Storage Progress ──────────────────────────
const Progress = {
  key: 'module_steps_read',

  getAll() {
    return Store.get(this.key, {});
  },

  mark(moduleId, stepId) {
    const all = this.getAll();
    if (!all[moduleId]) all[moduleId] = [];
    if (!all[moduleId].includes(stepId)) {
      all[moduleId].push(stepId);
      Store.set(this.key, all);
    }
  },

  isRead(moduleId, stepId) {
    const all = this.getAll();
    return (all[moduleId] || []).includes(stepId);
  },

  getReadSteps(moduleId) {
    return (this.getAll()[moduleId] || []);
  }
};

// ── Filter & Search ───────────────────────────
const FilterSystem = {
  activeFilter: 'all',
  searchQuery: '',

  init() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.getAttribute('data-filter');
        this.apply();
      });
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.apply();
      });
    }
  },

  apply() {
    let visible = 0;
    document.querySelectorAll('.mod-card').forEach(card => {
      const category   = card.getAttribute('data-category');
      const searchText = card.getAttribute('data-search') || '';
      const matchFilter = this.activeFilter === 'all' || category === this.activeFilter;
      const matchSearch = !this.searchQuery || searchText.includes(this.searchQuery);
      const show = matchFilter && matchSearch;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    const count = document.getElementById('modules-count-num');
    if (count) count.textContent = visible;

    const noResults = document.getElementById('no-results');
    if (noResults) noResults.classList.toggle('show', visible === 0);
  }
};

// ── Modal System ──────────────────────────────
const ModalSystem = {
  currentModule: null,
  currentStepIndex: 0,

  init() {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowRight') this.nextStep();
      if (e.key === 'ArrowLeft')  this.prevStep();
    });
  },

  open(moduleId) {
    const data = MODULES_DATA.find(m => m.id === moduleId);
    if (!data) return;

    this.currentModule    = data;
    this.currentStepIndex = 0;

    this.renderHeader(data);
    this.renderMateriStep(0);
    this.renderRoadmap(data);
    this.renderResources(data);

    const overlay = document.getElementById('modal-overlay');
    if (overlay) { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    this.switchTab('materi');
  },

  close() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
  },

  renderHeader(data) {
    const stepsWithMateri = data.roadmap.filter(r => r.materi);
    const totalSteps = stepsWithMateri.length || data.roadmap.length;

    document.getElementById('modal-icon-text').textContent = data.icon;
    document.getElementById('modal-title').textContent     = data.title;
    document.getElementById('modal-subtitle').textContent  =
      `${data.category} · ${data.level} · ${data.duration}`;
    document.getElementById('modal-lessons').textContent   =
      `${data.topics.length} topik · ${data.roadmap.length} materi · ${data.duration}`;

    const iconEl   = document.getElementById('modal-icon');
    iconEl.style.cssText = '';
    const colorMap = {
      orange: ['rgba(255,107,53,0.12)','#ff6b35'],
      cyan:   ['rgba(0,212,255,0.12)', '#0077cc'],
      yellow: ['rgba(255,214,10,0.12)','#d4900a'],
      purple: ['rgba(168,85,247,0.12)','#a855f7'],
      green:  ['rgba(0,255,136,0.12)', '#00904d'],
      pink:   ['rgba(244,114,182,0.12)','#f472b6']
    };
    const [bg, color] = colorMap[data.color] || colorMap.cyan;
    iconEl.style.background = bg;
    iconEl.style.color      = color;
  },

  // ── Materi with Next/Prev ──
  renderMateriStep(stepIndex) {
    const data  = this.currentModule;
    const steps = data.roadmap.filter(r => r.materi);

    if (!steps.length) {
      document.getElementById('tab-materi').innerHTML =
        `<div class="materi-intro">Materi lengkap untuk modul ini akan segera hadir! 🚧<br>
        Untuk sementara, pelajari melalui referensi di tab <strong>Referensi</strong>.</div>`;
      document.getElementById('materi-nav')?.remove();
      return;
    }

    const step    = steps[stepIndex];
    const isFirst = stepIndex === 0;
    const isLast  = stepIndex === steps.length - 1;
    const isRead  = Progress.isRead(data.id, step.id);

    // Mark as read
    Progress.mark(data.id, step.id);
    CardRenderer.updateCardProgress(data.id);
    HeroStats.refresh();
    if (typeof BadgeNotifier !== 'undefined') BadgeNotifier.check('module');

    setTimeout(() => this.renderRoadmap(data), 50);

    const m = step.materi;
    let html = '';

    // Step indicator
    html += `<div class="materi-step-indicator">
      <span class="materi-step-badge">${step.step}</span>
      <div>
        <div class="materi-step-title">${step.title}</div>
        <div class="materi-step-sub">${step.desc}</div>
      </div>
      <span class="materi-step-count">${stepIndex + 1} / ${steps.length}</span>
    </div>`;

    html += `<div class="materi-intro">${m.intro}</div>`;

    m.sections.forEach(sec => {
      html += `<div class="materi-section"><h3>${sec.title}</h3>`;
      if (sec.content) html += `<p>${sec.content}</p>`;
      if (sec.list)    html += '<ul>' + sec.list.map(li => `<li>${li}</li>`).join('') + '</ul>';
      if (sec.code) {
        html += `<div class="code-block">
          <div class="code-block-header">
            <span class="code-block-lang">${sec.code.lang}</span>
            <button class="code-block-copy" onclick="ModalSystem.copyCode(this)">⎘ Copy</button>
          </div>
          <pre><code>${sec.code.code}</code></pre>
        </div>`;
      }
      if (sec.tip) {
        const icons = { tip: '💡', warn: '⚠️', note: '📌' };
        html += `<div class="info-box ${sec.tip.type}">
          <span class="info-box-icon">${icons[sec.tip.type] || '💡'}</span>
          <p>${sec.tip.text}</p>
        </div>`;
      }
      html += '</div>';
    });

    // Navigation buttons
    html += `<div class="materi-nav" id="materi-nav">
      <button class="btn btn-ghost" id="btn-prev-step" ${isFirst ? 'disabled' : ''} onclick="ModalSystem.prevStep()">
        ← Sebelumnya
      </button>
      <span class="materi-nav-dots">
        ${steps.map((_, i) => `<span class="nav-dot ${i === stepIndex ? 'active' : ''} ${Progress.isRead(data.id, steps[i].id) ? 'done' : ''}" onclick="ModalSystem.goToStep(${i})"></span>`).join('')}
      </span>
      <button class="btn ${isLast ? 'btn-ghost' : 'btn-primary'}" id="btn-next-step" ${isLast ? 'disabled' : ''} onclick="ModalSystem.nextStep()">
        ${isLast ? '✓ Selesai' : 'Berikutnya →'}
      </button>
    </div>`;

    document.getElementById('tab-materi').innerHTML = html;
    // Scroll to top of modal body
    const body = document.querySelector('.modal-body');
    if (body) body.scrollTop = 0;
  },

  nextStep() {
    const steps = this.currentModule?.roadmap.filter(r => r.materi) || [];
    if (this.currentStepIndex < steps.length - 1) {
      this.currentStepIndex++;
      this.renderMateriStep(this.currentStepIndex);
    }
  },

  prevStep() {
    if (this.currentStepIndex > 0) {
      this.currentStepIndex--;
      this.renderMateriStep(this.currentStepIndex);
    }
  },

  goToStep(index) {
    this.currentStepIndex = index;
    this.renderMateriStep(index);
  },

  // ── Roadmap with Checklist ──
  renderRoadmap(data) {
    let html = '<div class="roadmap-list">';
    data.roadmap.forEach(item => {
      const hasMateri = !!item.materi;
      const isRead    = hasMateri && Progress.isRead(data.id, item.id);
      const stepIdx   = hasMateri
        ? data.roadmap.filter(r => r.materi).findIndex(r => r.id === item.id)
        : -1;

      html += `<div class="roadmap-item ${isRead ? 'done' : ''}">
        <div class="roadmap-dot">${isRead ? '✓' : item.step}</div>
        <div class="roadmap-content">
          <div class="roadmap-title">
            ${item.title}
            ${isRead ? '<span class="roadmap-badge-read">✓ Dibaca</span>' : ''}
          </div>
          <p class="roadmap-desc">${item.desc}</p>
        </div>
        ${hasMateri ? `<button class="btn btn-ghost roadmap-goto-btn" onclick="ModalSystem.switchTab('materi'); ModalSystem.goToStep(${stepIdx})">
          Baca →
        </button>` : ''}
      </div>`;
    });
    html += '</div>';

    const readCount = data.roadmap.filter(r => r.materi && Progress.isRead(data.id, r.id)).length;
    const totalMateri = data.roadmap.filter(r => r.materi).length;
    if (totalMateri > 0) {
      html += `<div class="roadmap-progress-info">
        <div class="progress-wrap" style="margin-top:16px">
          <div class="progress-bar" style="width:${Math.round(readCount/totalMateri*100)}%;
            background:linear-gradient(90deg,var(--accent-cyan),var(--accent-green))"></div>
        </div>
        <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);margin-top:6px;text-align:right">
          ${readCount}/${totalMateri} materi dibaca
        </div>
      </div>`;
    }

    document.getElementById('tab-roadmap').innerHTML = html;
  },

  renderResources(data) {
    const typeLabel = { docs: 'DOCS', video: 'VIDEO', article: 'ARTIKEL', tool: 'TOOL' };
    let html = '<div class="resource-list">';
    data.resources.forEach(r => {
      html += `<a href="https://${r.url}" target="_blank" rel="noopener" class="resource-item">
        <span class="resource-type ${r.type}">${typeLabel[r.type] || r.type.toUpperCase()}</span>
        <div>
          <div class="resource-name">${r.name}</div>
          <div class="resource-url">${r.url}</div>
        </div>
        <span class="resource-arrow">→</span>
      </a>`;
    });
    html += '</div>';
    document.getElementById('tab-resources').innerHTML = html;
  },

  copyCode(btn) {
    const code = btn.closest('.code-block').querySelector('pre').textContent;
    navigator.clipboard.writeText(code).then(() => {
      btn.textContent = '✓ Copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = '⎘ Copy'; btn.classList.remove('copied'); }, 2000);
    }).catch(() => {
      btn.textContent = 'Failed';
      setTimeout(() => { btn.textContent = '⎘ Copy'; }, 1500);
    });
  },

  switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.modal-tab').forEach(t  => t.classList.remove('active'));
    const content = document.getElementById('tab-' + tabId);
    const tab     = document.querySelector(`.modal-tab[data-tab="${tabId}"]`);
    if (content) content.classList.add('active');
    if (tab)     tab.classList.add('active');
  }
};

// ── Card Renderer ─────────────────────────────
const CardRenderer = {
  init() {
    const grid = document.getElementById('modules-grid');
    if (!grid) return;

    const viewed = Store.get('modules_viewed', []);

    MODULES_DATA.forEach((mod, i) => {
      const isViewed   = viewed.includes(mod.id);
      const totalSteps = mod.roadmap.length;
      const readSteps  = Progress.getReadSteps(mod.id).length;
      const delay      = (i % 3) * 0.1;

      const card = document.createElement('div');
      card.className = 'mod-card reveal';
      card.style.transitionDelay = `${delay}s`;
      card.setAttribute('data-color',    mod.color);
      card.setAttribute('data-category', mod.category);
      card.setAttribute('data-id',       mod.id);
      card.setAttribute('data-search',   `${mod.title} ${mod.desc} ${mod.topics.join(' ')}`.toLowerCase());
      card.setAttribute('role',          'button');
      card.setAttribute('tabindex',      '0');
      card.setAttribute('aria-label',    `Buka modul ${mod.title}`);

      const levelColor = { 'Pemula': 'cyan', 'Menengah': 'yellow', 'Lanjutan': 'purple' }[mod.level] || 'cyan';
      const pct        = totalSteps > 0 ? Math.round(readSteps / totalSteps * 100) : 0;

      card.innerHTML = `
        <div class="mod-card-header">
          <div class="mod-icon">${mod.icon}</div>
          <div class="mod-badges">
            <span class="badge badge-${levelColor}">${mod.level}</span>
            ${pct === 100 ? '<span class="badge badge-green">✓ Selesai</span>' : pct > 0 ? `<span class="badge badge-yellow">${pct}%</span>` : ''}
          </div>
        </div>
        <div class="mod-card-body">
          <h3 class="mod-title">${mod.title}</h3>
          <p class="mod-desc">${mod.desc}</p>
        </div>
        <div class="mod-topics">
          ${mod.topics.slice(0, 4).map(t => `<span class="topic-pill">${t}</span>`).join('')}
          ${mod.topics.length > 4 ? `<span class="topic-pill">+${mod.topics.length - 4}</span>` : ''}
        </div>
        <div class="mod-card-footer">
          <div class="mod-meta">
            <span>📚 ${mod.topics.length} topik</span>
            <span>📖 ${mod.roadmap.length} materi</span>
            <span>⏱ ${mod.duration}</span>
          </div>
          <span class="mod-cta">Baca <span>→</span></span>
        </div>
      `;

      card.addEventListener('click',    ()  => ModalSystem.open(mod.id));
      card.addEventListener('keypress', (e) => { if (e.key === 'Enter') ModalSystem.open(mod.id); });
      grid.appendChild(card);
    });

    document.getElementById('modules-count-num').textContent = MODULES_DATA.length;


    
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    document.querySelectorAll('.mod-card').forEach(c => obs.observe(c));
  },

  // Update badge % dan progress bar di card secara live
  updateCardProgress(moduleId) {
    const card = document.querySelector(`.mod-card[data-id="${moduleId}"]`);
    if (!card) return;

    const mod        = MODULES_DATA.find(m => m.id === moduleId);
    if (!mod) return;

    const totalSteps = mod.roadmap.length;
    const readSteps  = Progress.getReadSteps(moduleId).length;
    const pct        = totalSteps > 0 ? Math.round(readSteps / totalSteps * 100) : 0;

    const badgesEl = card.querySelector('.mod-badges');
    if (!badgesEl) return;

    // Cek pct yang sudah tampil sekarang — skip jika sama (cegah badge double)
    const existing = badgesEl.querySelector('[data-progress]');
    const currentPct = existing ? existing.getAttribute('data-pct') : null;
    if (currentPct === String(pct)) return;

    // Hapus hanya badge progress (data-progress), bukan badge level
    badgesEl.querySelectorAll('[data-progress]').forEach(b => b.remove());

    if (pct === 100) {
      badgesEl.insertAdjacentHTML('beforeend', '<span class="badge badge-green" data-progress="true" data-pct="100">✓ Selesai</span>');
    } else if (pct > 0) {
      badgesEl.insertAdjacentHTML('beforeend', `<span class="badge badge-yellow" data-progress="true" data-pct="${pct}">${pct}%</span>`);
    }
  }
};

// ── Hero Stats ────────────────────────────────
const HeroStats = {
  init() {
    this.refresh();
  },

  refresh() {
    const stepsRead = Store.get('module_steps_read', {});
    // Modul dianggap "sudah dibaca" jika minimal 1 step sudah dibaca
    const readCount = Object.keys(stepsRead).filter(id => stepsRead[id].length > 0).length;
    const viewedEl  = document.getElementById('stat-viewed');
    if (viewedEl) viewedEl.textContent = `${readCount}/${MODULES_DATA.length}`;
  }
};

// ── Init ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  CardRenderer.init();
  FilterSystem.init();
  ModalSystem.init();
  HeroStats.init();

  document.querySelectorAll('.modal-tab').forEach(btn => {
    btn.addEventListener('click', () => ModalSystem.switchTab(btn.getAttribute('data-tab')));
  });

  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.addEventListener('click', () => ModalSystem.close());
});


// PRESENTASI PROGRESS HANYA TERUPDATE KETIKA SETELAH DI REFRESH
// DOUBLE CONTENT YAITU "TOPIK" & "MODUL" DI CARD SETIAP MODUL BELAJAR