/* ============================================
   CODESTACK ACADEMY — QUIZ ENGINE v2
   Features: Modal quiz, 16 soal per track,
             soal relevan per materi roadmap,
             progress cards semua modul,
             timer, scoring, localStorage
   ============================================ */

'use strict';

// ── Quiz Data ─────────────────────────────────
// 2 soal per materi/roadmap step
// HTML: 8 materi × 2 = 16 soal
// CSS : 10 materi × 2 = 20 soal (diambil 16 acak)
// JS  : 12 materi × 2 = 24 soal (diambil 16 acak)

const QUIZ_DATA = {

  // ══════════════════════════════
  // HTML FUNDAMENTALS — 16 soal
  // Roadmap: pengenalan, anatomi, semantik, teks,
  //          link&gambar, list&tabel, form, html5
  // ══════════════════════════════
  html: {
    name: 'HTML Fundamentals', color: '#ff6b35', icon: 'HTML',
    badge: 'badge-orange', level: 'Pemula', totalQ: 16,
    questions: [
      // ── Materi 1: Pengenalan HTML ──
      {
        topic: 'Pengenalan HTML',
        q: 'Apa kepanjangan dari HTML?',
        opts: ['HyperText Markup Language','High Text Machine Language','HyperText Making Links','Hyper Transfer Markup Language'],
        ans: 0,
        exp: 'HTML adalah singkatan dari HyperText Markup Language — bahasa standar untuk membuat struktur halaman web.'
      },
      {
        topic: 'Pengenalan HTML',
        q: 'HTML adalah bahasa...',
        opts: ['Bahasa pemrograman seperti Python','Bahasa markup untuk mendefinisikan struktur konten web','Bahasa query untuk database','Bahasa stylesheet untuk tampilan'],
        ans: 1,
        exp: 'HTML adalah bahasa markup, bukan bahasa pemrograman. HTML mendefinisikan struktur dan makna konten, bukan logika program.'
      },
      // ── Materi 2: Anatomi HTML ──
      {
        topic: 'Elemen & Tag',
        q: 'Elemen HTML mana yang merupakan elemen root dari seluruh halaman HTML?',
        opts: ['<body>','<head>','<html>','<root>'],
        ans: 2,
        exp: 'Tag <html> adalah elemen root yang membungkus seluruh konten halaman. Semua elemen lain berada di dalamnya.'
      },
      {
        topic: 'Elemen & Tag',
        q: 'Bagian mana dari dokumen HTML yang berisi informasi meta seperti title dan link ke CSS?',
        opts: ['<body>','<head>','<header>','<meta>'],
        ans: 1,
        exp: '<head> berisi informasi meta dokumen seperti <title>, <meta>, dan <link> ke stylesheet — tidak ditampilkan di halaman.'
      },
      // ── Materi 3: Elemen Semantik ──
      {
        topic: 'Teks & Tipografi',
        q: 'Tag mana yang digunakan untuk mendefinisikan bagian navigasi dalam HTML5?',
        opts: ['<navigation>','<nav>','<menu>','<sidebar>'],
        ans: 1,
        exp: '<nav> adalah elemen semantik HTML5 khusus untuk sekumpulan tautan navigasi utama.'
      },
      {
        topic: 'Teks & Tipografi',
        q: 'Apa perbedaan utama antara <div> dan <section> di HTML5?',
        opts: ['<div> lebih besar dari <section>','<section> adalah elemen semantik dengan makna konten terkait, <div> hanya container generic','<section> tidak bisa diberi style CSS','Tidak ada perbedaan'],
        ans: 1,
        exp: '<section> memiliki makna semantik (kelompok konten bertema), sedangkan <div> adalah container generic tanpa makna khusus.'
      },
      // ── Materi 4: Elemen Teks & Heading ──
      {
        topic: 'Tautan & Gambar',
        q: 'Berapa jumlah level heading yang tersedia di HTML?',
        opts: ['3 level (h1-h3)','4 level (h1-h4)','6 level (h1-h6)','Tidak terbatas'],
        ans: 2,
        exp: 'HTML menyediakan 6 level heading: <h1> (paling penting) hingga <h6> (paling kecil). Setiap halaman idealnya hanya punya satu <h1>.'
      },
      {
        topic: 'Tautan & Gambar',
        q: 'Tag HTML mana yang digunakan untuk menampilkan teks dengan penekanan penting (semantik)?',
        opts: ['<b>','<strong>','<em>','<i>'],
        ans: 1,
        exp: '<strong> memiliki makna semantik "sangat penting". <b> hanya membuat teks tebal tanpa makna semantik khusus.'
      },
      // ── Materi 5: Link & Gambar ──
      {
        topic: 'List & Tabel',
        q: 'Atribut mana yang wajib ada pada tag <img> untuk aksesibilitas?',
        opts: ['src','href','alt','title'],
        ans: 2,
        exp: 'Atribut alt wajib ada untuk aksesibilitas — menyediakan teks alternatif bagi screen reader dan saat gambar gagal dimuat.'
      },
      {
        topic: 'List & Tabel',
        q: 'Nilai atribut target pada <a> yang membuka link di tab baru adalah...',
        opts: ['_new','_blank','_tab','_self'],
        ans: 1,
        exp: 'target="_blank" membuka link di tab/jendela baru. Tambahkan rel="noopener noreferrer" untuk keamanan.'
      },
      // ── Materi 6: List & Tabel ──
      {
        topic: 'Semantik HTML5',
        q: 'Tag HTML mana yang digunakan untuk membuat daftar terurut (numbered list)?',
        opts: ['<ul>','<list>','<ol>','<dl>'],
        ans: 2,
        exp: '<ol> (ordered list) membuat daftar bernomor. <ul> (unordered list) membuat daftar dengan bullet.'
      },
      {
        topic: 'Semantik HTML5',
        q: 'Atribut colspan pada tag <td> digunakan untuk...',
        opts: ['Menentukan lebar kolom dalam pixel','Menggabungkan beberapa kolom menjadi satu sel','Mengatur warna kolom','Menentukan urutan kolom'],
        ans: 1,
        exp: 'colspan menggabungkan sel secara horizontal (kolom). rowspan menggabungkan sel secara vertikal (baris).'
      },
      // ── Materi 7: Form & Input ──
      {
        topic: 'Form & Input',
        q: 'Atribut action pada tag <form> menentukan...',
        opts: ['Metode pengiriman data (GET/POST)','URL tujuan pengiriman data form','Tipe enkripsi data','Ukuran form'],
        ans: 1,
        exp: 'Atribut action menentukan URL tujuan saat form di-submit. Jika kosong, form dikirim ke URL halaman saat ini.'
      },
      {
        topic: 'Form & Input',
        q: 'Input type mana yang digunakan untuk membuat pemilih tanggal?',
        opts: ['text','calendar','date','datetime'],
        ans: 2,
        exp: '<input type="date"> menampilkan date picker native browser. Didukung semua browser modern.'
      },
      // ── Materi 8: HTML5 & API Modern ──
      {
        topic: 'Aksesibilitas',
        q: 'Elemen HTML5 mana yang digunakan untuk mengelompokkan konten artikel mandiri yang bisa berdiri sendiri?',
        opts: ['<section>','<div>','<article>','<aside>'],
        ans: 2,
        exp: '<article> untuk konten mandiri seperti posting blog atau artikel berita. <section> untuk pengelompokan konten bertema dalam halaman.'
      },
      {
        topic: 'Aksesibilitas',
        q: 'Atribut HTML5 mana yang memvalidasi input email secara otomatis?',
        opts: ['type="mail"','type="email"','validate="email"','pattern="email"'],
        ans: 1,
        exp: '<input type="email"> secara otomatis memvalidasi format email di sisi browser sebelum form di-submit.'
      }
    ]
  },

  // ══════════════════════════════
  // CSS STYLING & LAYOUTING — 20 soal (ambil 16 acak)
  // Roadmap: pengenalan, selektor, box model, typography,
  //          warna, display, flexbox, grid, responsif,
  //          animasi/transisi
  // ══════════════════════════════
  css: {
    name: 'CSS Styling & Layout', color: '#00d4ff', icon: 'CSS',
    badge: 'badge-cyan', level: 'Pemula', totalQ: 20,
    questions: [
      // ── Materi 1: Pengenalan CSS ──
      {
        topic: 'Pengenalan CSS',
        q: 'Apa kepanjangan dari CSS?',
        opts: ['Computer Style Sheets','Cascading Style Sheets','Creative Style Syntax','Coded Style Sheets'],
        ans: 1,
        exp: 'CSS adalah Cascading Style Sheets — bahasa untuk mendeskripsikan tampilan visual dokumen HTML.'
      },
      {
        topic: 'Pengenalan CSS',
        q: 'Cara menambahkan CSS yang paling direkomendasikan untuk situs besar adalah...',
        opts: ['Inline style (style="...")','Internal style (<style> di <head>)','External stylesheet (<link rel="stylesheet">)','Langsung di tag body'],
        ans: 2,
        exp: 'External stylesheet memisahkan CSS dari HTML, mudah di-reuse di banyak halaman, dan lebih mudah di-maintain.'
      },
      // ── Materi 2: Selektor & Spesifisitas ──
      {
        topic: 'Selektor & Spesifisitas',
        q: 'Selektor CSS mana yang memiliki spesifisitas tertinggi?',
        opts: ['Elemen (div)','Class (.class)','ID (#id)','Universal (*)'],
        ans: 2,
        exp: 'Urutan spesifisitas: Inline > ID > Class/Pseudo-class/Atribut > Elemen. ID (#id) tertinggi di antara selektor biasa.'
      },
      {
        topic: 'Selektor & Spesifisitas',
        q: 'Selektor CSS .parent > .child memilih...',
        opts: ['Semua .child di mana pun','Hanya .child yang merupakan anak langsung dari .parent','Semua .child di dalam .parent','Hanya .parent'],
        ans: 1,
        exp: 'Selektor > (child combinator) memilih elemen yang merupakan anak LANGSUNG, bukan keturunan yang lebih dalam.'
      },
      // ── Materi 3: Box Model ──
      {
        topic: 'Box Model',
        q: 'Apa yang dimaksud dengan "box model" dalam CSS?',
        opts: ['Model untuk membuat kotak 3D','Konsep layout: content → padding → border → margin','Template untuk desain grid','Aturan pewarnaan background'],
        ans: 1,
        exp: 'Box model CSS mendefinisikan ruang yang ditempati elemen: content, dikelilingi padding, border, lalu margin.'
      },
      {
        topic: 'Box Model',
        q: 'Nilai box-sizing: border-box menyebabkan...',
        opts: ['Border diabaikan dari perhitungan lebar','Width dan height sudah termasuk padding dan border','Margin masuk ke dalam perhitungan width','Elemen menjadi flexbox'],
        ans: 1,
        exp: 'border-box membuat width/height mencakup padding & border — lebih intuitif untuk layout. Default content-box tidak memasukkan padding/border.'
      },
      // ── Materi 4: Tipografi ──
      {
        topic: 'Tipografi & Warna',
        q: 'Properti CSS mana yang mengatur ketebalan font?',
        opts: ['font-size','font-weight','font-style','text-weight'],
        ans: 1,
        exp: 'font-weight mengatur ketebalan teks: 100 (thin) hingga 900 (black), atau nilai keyword seperti bold (700) dan normal (400).'
      },
      {
        topic: 'Tipografi & Warna',
        q: 'Satuan CSS mana yang relatif terhadap ukuran font elemen induknya?',
        opts: ['px','rem','em','vh'],
        ans: 2,
        exp: 'em relatif terhadap font-size elemen induk. rem (root em) relatif terhadap font-size elemen <html> — lebih konsisten untuk sistem desain.'
      },
      // ── Materi 5: Warna & Background ──
      {
        topic: 'Flexbox',
        q: 'Format warna CSS mana yang mendukung transparansi (alpha channel)?',
        opts: ['#hex','rgb()','rgba()','hsl()'],
        ans: 2,
        exp: 'rgba() dan hsla() mendukung alpha channel (0 = transparan, 1 = solid). Hex 8 digit (#RRGGBBAA) juga mendukung tapi kurang umum.'
      },
      {
        topic: 'Flexbox',
        q: 'Properti CSS mana yang mengatur posisi gambar background?',
        opts: ['background-align','background-position','background-location','background-offset'],
        ans: 1,
        exp: 'background-position mengatur posisi gambar background dengan nilai keyword (center, top) atau koordinat (50% 50%).'
      },
      // ── Materi 6: Display & Positioning ──
      {
        topic: 'CSS Grid',
        q: 'Nilai position mana yang menempatkan elemen relatif terhadap viewport dan tidak bergerak saat scroll?',
        opts: ['relative','absolute','fixed','sticky'],
        ans: 2,
        exp: 'position: fixed menempatkan elemen relatif terhadap viewport — tidak bergerak saat halaman di-scroll. Contoh: navbar sticky.'
      },
      {
        topic: 'CSS Grid',
        q: 'Nilai CSS mana yang menyembunyikan elemen tapi tetap menempati ruang di layout?',
        opts: ['display: none','visibility: hidden','opacity: 0','hidden: true'],
        ans: 1,
        exp: 'visibility: hidden menyembunyikan elemen secara visual tapi ruangnya tetap ada. display: none menghilangkan elemen dari layout sepenuhnya.'
      },
      // ── Materi 7: Flexbox ──
      {
        topic: 'Posisi & Z-index',
        q: 'Properti flexbox mana yang mengatur penyelarasan item pada sumbu utama (main axis)?',
        opts: ['align-items','justify-content','align-content','flex-align'],
        ans: 1,
        exp: 'justify-content mengatur distribusi ruang di sepanjang main axis. align-items mengatur alignment di cross axis.'
      },
      {
        topic: 'Posisi & Z-index',
        q: 'Properti CSS mana yang harus diberikan pada parent container untuk mengaktifkan flexbox?',
        opts: ['flex: 1','display: flex','position: flex','flex-direction: row'],
        ans: 1,
        exp: 'display: flex pada parent container mengaktifkan flexbox. Semua anak langsung (direct children) menjadi flex items.'
      },
      // ── Materi 8: CSS Grid ──
      {
        topic: 'Animasi & Transisi',
        q: 'Properti CSS mana yang mendefinisikan jumlah dan ukuran kolom pada grid container?',
        opts: ['grid-columns','grid-template-columns','column-count','flex-columns'],
        ans: 1,
        exp: 'grid-template-columns mendefinisikan jumlah kolom dan lebarnya. Contoh: grid-template-columns: 1fr 1fr 1fr membuat 3 kolom sama lebar.'
      },
      {
        topic: 'Animasi & Transisi',
        q: 'Nilai CSS Grid "1fr" berarti...',
        opts: ['1 pixel','1 fraksi dari ruang yang tersedia','1% dari container','1 kolom fixed'],
        ans: 1,
        exp: 'fr (fraction) adalah unit fleksibel CSS Grid yang merepresentasikan sebagian dari ruang yang tersedia di container.'
      },
      // ── Materi 9: Responsif & Media Query ──
      {
        topic: 'CSS Variables',
        q: 'Sintaks media query CSS yang benar untuk layar dengan lebar maksimal 768px adalah...',
        opts: ['@media max-width: 768px {}','@media screen (max-width: 768px) {}','@media (max-width: 768px) {}','@screen (max-width: 768px) {}'],
        ans: 2,
        exp: '@media (max-width: 768px) { } adalah sintaks yang benar. Bisa dikombinasikan: @media screen and (max-width: 768px).'
      },
      {
        topic: 'CSS Variables',
        q: 'Pendekatan "mobile-first" dalam CSS berarti...',
        opts: ['Membuat website khusus untuk mobile saja','Menulis CSS untuk mobile dulu, lalu tambahkan media query untuk layar lebih besar','Menggunakan framework mobile','Menonaktifkan fitur untuk desktop'],
        ans: 1,
        exp: 'Mobile-first: tulis CSS dasar untuk mobile, gunakan min-width media query untuk tampilan tablet dan desktop. Lebih efisien dari desktop-first.'
      },
      // ── Materi 10: Animasi & Transisi ──
      {
        topic: 'Responsive Design',
        q: 'Properti CSS mana yang membuat perubahan nilai CSS berlangsung secara halus?',
        opts: ['animation','transform','transition','motion'],
        ans: 2,
        exp: 'transition mendefinisikan efek perubahan nilai CSS secara smooth dalam durasi tertentu. Contoh: transition: background 0.3s ease.'
      },
      {
        topic: 'Responsive Design',
        q: 'Properti CSS transform mana yang memutar elemen sebesar 45 derajat?',
        opts: ['transform: rotate(45)','transform: rotate(45deg)','transform: spin(45deg)','transform: angle(45deg)'],
        ans: 1,
        exp: 'transform: rotate(45deg) memutar elemen 45 derajat searah jarum jam. Satuan deg wajib disertakan.'
      }
    ]
  },

  // ══════════════════════════════
  // JAVASCRIPT ESSENTIALS — 24 soal (ambil 16 acak)
  // Roadmap: variabel&tipedata, operator, control flow,
  //          fungsi, array, object, DOM, event,
  //          async/fetch, ES6+, error handling, module
  // ══════════════════════════════
  js: {
    name: 'JavaScript Essentials', color: '#ffd60a', icon: 'JS',
    badge: 'badge-yellow', level: 'Menengah', totalQ: 24,
    questions: [
      // ── Materi 1: Variabel & Tipe Data ──
      {
        topic: 'Pengenalan JavaScript',
        q: 'Cara yang benar untuk mendeklarasikan variabel konstan di JavaScript modern (ES6+)?',
        opts: ['var nama = "Budi"','let nama = "Budi"','const nama = "Budi"','string nama = "Budi"'],
        ans: 2,
        exp: 'const digunakan untuk variabel yang tidak boleh di-reassign. Selalu gunakan const secara default, let jika perlu reassign.'
      },
      {
        topic: 'Pengenalan JavaScript',
        q: 'Apa output dari: console.log(typeof null)?',
        opts: ['"null"','"undefined"','"object"','"boolean"'],
        ans: 2,
        exp: 'typeof null mengembalikan "object" — ini adalah bug historis JavaScript yang dipertahankan untuk backward compatibility.'
      },
      // ── Materi 2: Operator & Ekspresi ──
      {
        topic: 'Variabel & Tipe Data',
        q: 'Apa perbedaan antara == dan === di JavaScript?',
        opts: ['== memeriksa nilai & tipe, === hanya nilai','== hanya nilai (dengan type coercion), === memeriksa nilai DAN tipe','=== lebih lambat dari ==','Tidak ada perbedaan'],
        ans: 1,
        exp: '== melakukan type coercion otomatis (0 == "0" → true), sedangkan === strict equality tidak (0 === "0" → false). Selalu gunakan ===.'
      },
      {
        topic: 'Variabel & Tipe Data',
        q: 'Apa output dari: console.log(1 + "2" + 3)?',
        opts: ['"6"','"123"','6','Error'],
        ans: 1,
        exp: 'JavaScript evaluasi kiri ke kanan: 1 + "2" = "12" (string concatenation), lalu "12" + 3 = "123". Angka dikonversi ke string.'
      },
      // ── Materi 3: Control Flow ──
      {
        topic: 'Operator & Kondisi',
        q: 'Pernyataan mana yang digunakan untuk keluar dari loop sebelum selesai?',
        opts: ['continue','return','break','exit'],
        ans: 2,
        exp: 'break menghentikan loop sepenuhnya. continue melewati iterasi saat ini dan lanjut ke iterasi berikutnya.'
      },
      {
        topic: 'Operator & Kondisi',
        q: 'Nilai mana yang dianggap "falsy" di JavaScript?',
        opts: ['[]','"false"','0','"0"'],
        ans: 2,
        exp: 'Falsy values di JS: false, 0, -0, 0n, "", null, undefined, NaN. Array kosong [] dan string "false"/"0" adalah truthy!'
      },
      // ── Materi 4: Fungsi ──
      {
        topic: 'Loop & Iterasi',
        q: 'Apa yang dimaksud dengan "closure" dalam JavaScript?',
        opts: ['Fungsi yang menghentikan program','Fungsi yang mengakses variabel dari scope luar setelah scope itu selesai','Cara menghentikan loop','Method untuk menutup koneksi'],
        ans: 1,
        exp: 'Closure adalah fungsi yang mengingat variabel dari lexical scope-nya meskipun dieksekusi di luar scope tersebut.'
      },
      {
        topic: 'Loop & Iterasi',
        q: 'Penulisan arrow function yang benar untuk fungsi yang menjumlahkan dua angka adalah...',
        opts: ['function add => (a, b) { return a + b }','const add = (a, b) => a + b','const add = (a, b) -> a + b','add = function(a, b) => a + b'],
        ans: 1,
        exp: 'Arrow function: const add = (a, b) => a + b. Jika body satu ekspresi, return dan {} bisa dihilangkan (implicit return).'
      },
      // ── Materi 5: Array & Method ──
      {
        topic: 'Fungsi',
        q: 'Method array mana yang menghasilkan array baru berisi elemen yang lolos kondisi tertentu?',
        opts: ['.map()','.reduce()','.filter()','.find()'],
        ans: 2,
        exp: '.filter() membuat array baru dengan elemen yang callback-nya mengembalikan true. Tidak mengubah array asli.'
      },
      {
        topic: 'Fungsi',
        q: 'Apa perbedaan .map() dan .forEach() pada array?',
        opts: ['.map() lebih cepat','.map() mengembalikan array baru, .forEach() tidak mengembalikan apapun','.forEach() mengembalikan array baru','.map() mengubah array asli'],
        ans: 1,
        exp: '.map() selalu mengembalikan array baru hasil transformasi. .forEach() hanya mengiterasi tanpa return value — digunakan untuk side effects.'
      },
      // ── Materi 6: Object & Destructuring ──
      {
        topic: 'Array & Object',
        q: 'Sintaks destructuring yang benar untuk mengambil properti "nama" dari objek user?',
        opts: ['const nama = user["nama"]','const { nama } = user','const nama = destructure(user)','let [nama] = user'],
        ans: 1,
        exp: 'Object destructuring: const { nama } = user mengambil properti nama dari objek user ke variabel lokal nama.'
      },
      {
        topic: 'Array & Object',
        q: 'Apa yang dilakukan operator spread (...) pada objek?',
        opts: ['Menghapus properti objek','Mengekspansi/menyalin properti objek ke objek baru','Membuat deep clone otomatis','Menggabungkan dua fungsi'],
        ans: 1,
        exp: 'Spread operator menyalin properti objek: const newObj = { ...obj, extra: "value" }. Ini shallow copy — nested object masih referensi.'
      },
      // ── Materi 7: DOM Manipulation ──
      {
        topic: 'DOM Manipulation',
        q: 'Method mana yang mengakses elemen HTML berdasarkan atribut id?',
        opts: ['document.getElement("id")','document.querySelector(".id")','document.getElementById("id")','document.findById("id")'],
        ans: 2,
        exp: 'document.getElementById("id") mengembalikan satu elemen. document.querySelector("#id") juga valid tapi sedikit lebih lambat.'
      },
      {
        topic: 'DOM Manipulation',
        q: 'Apa perbedaan innerHTML dan textContent?',
        opts: ['Tidak ada perbedaan','innerHTML bisa merender HTML tags, textContent hanya teks plain (lebih aman)','textContent bisa merender HTML','innerHTML lebih cepat'],
        ans: 1,
        exp: 'innerHTML merender HTML — berbahaya jika data dari user (XSS). textContent hanya teks plain, lebih aman dan biasanya lebih cepat.'
      },
      // ── Materi 8: Event Handling ──
      {
        topic: 'Event Handling',
        q: 'Cara yang benar untuk menambahkan event listener klik pada sebuah button?',
        opts: ['button.onClick = handleClick','button.on("click", handleClick)','button.addEventListener("click", handleClick)','button.listen("click", handleClick)'],
        ans: 2,
        exp: 'addEventListener adalah cara modern dan benar. Bisa menambahkan banyak listener untuk event yang sama pada satu elemen.'
      },
      {
        topic: 'Event Handling',
        q: 'Apa fungsi event.preventDefault()?',
        opts: ['Menghentikan event listener','Mencegah perilaku default browser (misal: submit form, follow link)','Menghapus event dari DOM','Memblokir event dari elemen lain'],
        ans: 1,
        exp: 'preventDefault() mencegah aksi default browser — misal mencegah form ter-submit atau link ter-klik tanpa logika JS kita.'
      },
      // ── Materi 9: Async / Fetch ──
      {
        topic: 'ES6+ Modern Syntax',
        q: 'Keyword mana yang digunakan bersama async function untuk menunggu Promise selesai?',
        opts: ['wait','then','await','pause'],
        ans: 2,
        exp: 'await digunakan di dalam async function untuk menunggu Promise resolve sebelum melanjutkan eksekusi. Membuat kode async lebih mudah dibaca.'
      },
      {
        topic: 'ES6+ Modern Syntax',
        q: 'Method mana yang digunakan untuk mengubah JSON string menjadi objek JavaScript?',
        opts: ['JSON.toString()','JSON.parse()','JSON.convert()','JSON.stringify()'],
        ans: 1,
        exp: 'JSON.parse() mengubah string JSON → objek JS. JSON.stringify() sebaliknya, objek JS → string JSON.'
      },
      // ── Materi 10: ES6+ Features ──
      {
        topic: 'Async & Fetch API',
        q: 'Template literal di JavaScript menggunakan karakter...',
        opts: ['Single quote (\')','Double quote (")','Backtick (`)','Tilde (~)'],
        ans: 2,
        exp: 'Template literal menggunakan backtick (`) dan mendukung interpolasi variabel dengan ${ekspresi} serta string multi-baris.'
      },
      {
        topic: 'Async & Fetch API',
        q: 'Apa yang dilakukan optional chaining (?.) dalam JavaScript?',
        opts: ['Membuat properti opsional','Mengakses properti tanpa error jika objek/properti null atau undefined','Membuat fungsi opsional','Menggabungkan kondisi ternary'],
        ans: 1,
        exp: 'Optional chaining (?.) mengembalikan undefined jika nilai sebelumnya null/undefined, tanpa throw error. Contoh: user?.address?.city'
      },
      // ── Materi 11: Error Handling ──
      {
        topic: 'Error Handling',
        q: 'Blok kode mana yang selalu dieksekusi baik try berhasil maupun catch error?',
        opts: ['try','catch','finally','throw'],
        ans: 2,
        exp: 'finally selalu dieksekusi setelah try/catch, berguna untuk cleanup seperti menutup koneksi atau menyembunyikan loading spinner.'
      },
      {
        topic: 'Error Handling',
        q: 'Cara membuat dan melempar error custom di JavaScript adalah...',
        opts: ['error("Pesan error")','throw "Pesan error"','throw new Error("Pesan error")','raise Error("Pesan error")'],
        ans: 2,
        exp: 'throw new Error("pesan") adalah cara yang benar — menghasilkan objek Error dengan stack trace. throw "string" juga valid tapi kurang informatif.'
      },
      // ── Materi 12: Module (Import/Export) ──
      {
        topic: 'localStorage & sessionStorage',
        q: 'Sintaks yang benar untuk mengekspor fungsi hitung sebagai default export adalah...',
        opts: ['module.exports = hitung','exports.hitung = hitung','export default hitung','export { hitung } as default'],
        ans: 2,
        exp: 'export default hitung mengekspor satu nilai utama dari modul. Di-import dengan: import hitung from "./file.js" (nama bebas).'
      },
      {
        topic: 'localStorage & sessionStorage',
        q: 'Atribut apa yang harus ditambahkan pada tag <script> agar browser memperlakukan file JS sebagai module?',
        opts: ['module="true"','src="module"','type="module"','import="true"'],
        ans: 2,
        exp: '<script type="module"> memungkinkan penggunaan import/export di browser. Module secara otomatis berjalan dalam strict mode.'
      }
    ]
  },

  // ══════════════════════════════
  // PHP BACKEND DEVELOPMENT — 18 soal
  // Roadmap: pengenalan, sintaks&tipedata, control flow,
  //          array, fungsi, oop, form handling,
  //          session&cookie, koneksi database (pdo)
  // 9 materi × 2 = 18 soal
  // ══════════════════════════════
  php: {
    name: 'PHP Backend Development', color: '#a855f7', icon: 'PHP',
    badge: 'badge-purple', level: 'Menengah', totalQ: 18,
    questions: [
      // ── Materi 1: Pengenalan PHP ──
      {
        topic: 'Pengenalan PHP',
        q: 'PHP adalah bahasa scripting yang berjalan di sisi...',
        opts: ['Client (browser)','Server','Database','Operating System'],
        ans: 1,
        exp: 'PHP adalah server-side scripting language. Kode PHP dieksekusi di server, hasilnya (HTML) dikirim ke browser. Browser tidak pernah melihat kode PHP.'
      },
      {
        topic: 'Pengenalan PHP',
        q: 'Tag pembuka dan penutup PHP yang benar adalah...',
        opts: ['<php> ... </php>','<% ... %>','<?php ... ?>','<script php> ... </script>'],
        ans: 2,
        exp: '<?php ... ?> adalah tag standar PHP. Tag penutup ?> boleh dihilangkan jika file hanya berisi kode PHP (bahkan direkomendasikan).'
      },
      // ── Materi 2: Sintaks & Tipe Data ──
      {
        topic: 'Sintaks & Tipe Data',
        q: 'Bagaimana cara mendeklarasikan variabel di PHP?',
        opts: ['var nama = "Budi"','string nama = "Budi"','$nama = "Budi"','let nama = "Budi"'],
        ans: 2,
        exp: 'Variabel PHP selalu diawali tanda dollar ($). PHP loosely typed — tidak perlu deklarasi tipe data, tipe ditentukan otomatis.'
      },
      {
        topic: 'Sintaks & Tipe Data',
        q: 'Fungsi PHP mana yang menampilkan tipe data dari sebuah variabel beserta nilainya?',
        opts: ['echo()','print_r()','var_dump()','gettype()'],
        ans: 2,
        exp: 'var_dump() menampilkan tipe data DAN nilai variabel, contoh: string(4) "Budi". gettype() hanya tipe, print_r() untuk array/object.'
      },
      // ── Materi 3: Control Flow ──
      {
        topic: 'Control Flow',
        q: 'Perulangan mana yang paling tepat digunakan untuk mengiterasi setiap elemen array di PHP?',
        opts: ['for','while','foreach','do-while'],
        ans: 2,
        exp: 'foreach dirancang khusus untuk mengiterasi array dan object. Sintaks: foreach ($array as $key => $value) — lebih bersih dari for biasa.'
      },
      {
        topic: 'Control Flow',
        q: 'Apa output dari kode berikut: for ($i = 0; $i < 3; $i++) { echo $i; }',
        opts: ['"123"','"012"','Error','Infinite loop'],
        ans: 1,
        exp: 'Loop berjalan saat $i = 0, 1, 2 (kondisi $i < 3). Output: 012. Loop berhenti saat $i = 3 karena 3 < 3 adalah false.'
      },
      // ── Materi 4: Array & Fungsi Array ──
      {
        topic: 'Array & Fungsi Array',
        q: 'Fungsi PHP mana yang menambahkan elemen ke akhir array?',
        opts: ['array_add()','array_push()','array_append()','array_insert()'],
        ans: 1,
        exp: 'array_push($array, $nilai) menambahkan satu atau lebih elemen ke akhir array. Alternatif: $array[] = $nilai (lebih singkat dan cepat).'
      },
      {
        topic: 'Array & Fungsi Array',
        q: 'Bagaimana cara mengakses nilai "Budi" dari array berikut: $siswa = ["nama" => "Budi", "umur" => 20]?',
        opts: ['$siswa[0]','$siswa->nama','$siswa["nama"]','$siswa.nama'],
        ans: 2,
        exp: 'Array associative diakses dengan key string: $siswa["nama"]. $siswa[0] untuk indexed array, -> untuk object property.'
      },
      // ── Materi 5: Fungsi & Scope ──
      {
        topic: 'Fungsi & Scope',
        q: 'Apa yang dimaksud dengan parameter default di PHP?',
        opts: ['Parameter yang tidak bisa diubah','Nilai parameter yang digunakan jika argumen tidak diberikan saat pemanggilan','Parameter global','Parameter pertama fungsi'],
        ans: 1,
        exp: 'Parameter default: function sapa($nama, $umur = 0). Jika sapa("Budi") dipanggil tanpa $umur, nilai default 0 digunakan.'
      },
      {
        topic: 'Fungsi & Scope',
        q: 'Keyword apa yang dibutuhkan di dalam fungsi PHP untuk mengakses variabel global?',
        opts: ['extern','static','global','public'],
        ans: 2,
        exp: 'Keyword global diperlukan di dalam fungsi untuk mengakses variabel dari scope global: global $variabel; Tanpanya, PHP membuat variabel lokal baru.'
      },
      // ── Materi 6: OOP — Class & Object ──
      {
        topic: 'OOP — Class & Object',
        q: 'Method khusus PHP yang otomatis dipanggil saat objek dibuat adalah...',
        opts: ['__init__()','__start()','__construct()','__create()'],
        ans: 2,
        exp: '__construct() adalah constructor PHP — dipanggil otomatis saat new ClassName() dieksekusi. Digunakan untuk inisialisasi property objek.'
      },
      {
        topic: 'OOP — Class & Object',
        q: 'Keyword PHP mana yang digunakan untuk mewarisi class lain (inheritance)?',
        opts: ['implements','inherits','extends','uses'],
        ans: 2,
        exp: 'extends digunakan untuk inheritance: class Anak extends Induk. PHP hanya mendukung single inheritance (satu parent class).'
      },
      // ── Materi 7: Form Handling ──
      {
        topic: 'Form Handling',
        q: 'Superglobal PHP mana yang menyimpan data dari form dengan method POST?',
        opts: ['$_GET','$_REQUEST','$_POST','$_FORM'],
        ans: 2,
        exp: '$_POST menyimpan data form yang dikirim via method POST. $_GET untuk data di URL (query string). $_REQUEST berisi gabungan keduanya.'
      },
      {
        topic: 'Form Handling',
        q: 'Fungsi PHP mana yang wajib digunakan untuk mencegah XSS saat menampilkan input user ke HTML?',
        opts: ['strip_tags()','htmlspecialchars()','sanitize()','clean_input()'],
        ans: 1,
        exp: 'htmlspecialchars() mengubah karakter HTML (<, >, &, ", apostrophe) menjadi entitas HTML sehingga tidak dieksekusi browser — mencegah XSS attack.'
      },
      // ── Materi 8: Session & Cookie ──
      {
        topic: 'Session & Cookie',
        q: 'Fungsi mana yang WAJIB dipanggil di awal file PHP sebelum bisa menggunakan $_SESSION?',
        opts: ['session_create()','session_open()','session_start()','session_init()'],
        ans: 2,
        exp: 'session_start() harus dipanggil di baris pertama sebelum output apapun. Fungsi ini memulai session baru atau melanjutkan session yang ada.'
      },
      {
        topic: 'Session & Cookie',
        q: 'Perbedaan utama antara session dan cookie adalah...',
        opts: ['Session lebih lambat dari cookie','Session disimpan di server, cookie di browser','Cookie lebih aman dari session','Session hanya untuk login'],
        ans: 1,
        exp: 'Session disimpan di server (aman untuk data sensitif). Cookie disimpan di browser (bisa dilihat user). Session ID disimpan sebagai cookie di browser.'
      },
      // ── Materi 9: Koneksi Database (PDO) ──
      {
        topic: 'Koneksi Database (PDO)',
        q: 'Mengapa prepared statement PDO lebih aman dari string concatenation untuk query SQL?',
        opts: ['Karena PDO lebih cepat','Karena data dikirim terpisah dari query sehingga mencegah SQL Injection','Karena PDO otomatis enkripsi data','Karena PDO tidak butuh koneksi'],
        ans: 1,
        exp: 'Prepared statement memisahkan query dari data — database menerima keduanya secara terpisah sehingga input user tidak bisa memanipulasi struktur SQL.'
      },
      {
        topic: 'Koneksi Database (PDO)',
        q: 'Method PDO mana yang mengambil SEMUA baris hasil query sebagai array?',
        opts: ['$stmt->fetch()','$stmt->fetchAll()','$stmt->getAll()','$stmt->results()'],
        ans: 1,
        exp: 'fetchAll() mengambil semua baris sekaligus sebagai array of arrays/objects. fetch() hanya mengambil satu baris per pemanggilan (lebih hemat memori untuk data besar).'
      }
    ]
  },

  // ══════════════════════════════
  // MYSQL & DATABASE — 18 soal
  // Roadmap: pengenalan db relasional, DDL, DML,
  //          where&filter, join, agregasi&groupby,
  //          index&optimasi, relasi&foreignkey, normalisasi
  // 9 materi × 2 = 18 soal
  // ══════════════════════════════
  mysql: {
    name: 'MySQL & Database', color: '#ff6b35', icon: 'SQL',
    badge: 'badge-orange', level: 'Menengah', totalQ: 18,
    questions: [
      // ── Materi 1: Pengenalan Database Relasional ──
      {
        topic: 'Pengenalan Database Relasional',
        q: 'Apa yang dimaksud dengan Primary Key dalam database relasional?',
        opts: ['Kolom pertama dalam tabel','Kolom unik yang mengidentifikasi setiap baris secara unik','Password untuk mengakses database','Nama tabel utama'],
        ans: 1,
        exp: 'Primary Key adalah kolom (atau kombinasi kolom) yang nilainya unik untuk setiap baris dan tidak boleh NULL. Digunakan untuk mengidentifikasi record secara unik.'
      },
      {
        topic: 'Pengenalan Database Relasional',
        q: 'RDBMS adalah singkatan dari...',
        opts: ['Remote Database Management System','Relational Database Management System','Real-time Data Management System','Recursive Database Method System'],
        ans: 1,
        exp: 'RDBMS (Relational Database Management System) adalah sistem manajemen database yang menyimpan data dalam tabel berelasi. MySQL, PostgreSQL, SQLite adalah contoh RDBMS.'
      },
      // ── Materi 2: DDL — Struktur Database ──
      {
        topic: 'DDL — Struktur Database',
        q: 'Perintah SQL mana yang digunakan untuk membuat tabel baru?',
        opts: ['ADD TABLE','MAKE TABLE','CREATE TABLE','BUILD TABLE'],
        ans: 2,
        exp: 'CREATE TABLE nama_tabel (kolom tipe_data constraint, ...) adalah perintah DDL (Data Definition Language) untuk membuat struktur tabel baru.'
      },
      {
        topic: 'DDL — Struktur Database',
        q: 'Tipe data MySQL mana yang paling tepat untuk menyimpan teks pendek dengan panjang bervariasi hingga 255 karakter?',
        opts: ['TEXT','CHAR','VARCHAR(255)','STRING'],
        ans: 2,
        exp: 'VARCHAR(n) menyimpan string variabel hingga n karakter — hanya menggunakan ruang sebesar panjang aktual. CHAR(n) selalu menggunakan n karakter (kurang efisien untuk panjang bervariasi).'
      },
      // ── Materi 3: DML — Manipulasi Data ──
      {
        topic: 'DML — Manipulasi Data',
        q: 'Perintah SQL mana yang digunakan untuk mengubah data yang sudah ada di tabel?',
        opts: ['MODIFY','CHANGE','UPDATE','ALTER'],
        ans: 2,
        exp: 'UPDATE tabel SET kolom = nilai WHERE kondisi adalah perintah DML untuk mengubah data. Tanpa WHERE, SEMUA baris akan diubah!'
      },
      {
        topic: 'DML — Manipulasi Data',
        q: 'Apa perbedaan DELETE dan TRUNCATE di MySQL?',
        opts: ['Tidak ada perbedaan','DELETE menghapus baris tertentu (bisa pakai WHERE), TRUNCATE menghapus semua baris sekaligus dan lebih cepat','TRUNCATE bisa pakai WHERE','DELETE tidak bisa di-rollback'],
        ans: 1,
        exp: 'DELETE bisa difilter dengan WHERE dan bisa di-rollback. TRUNCATE menghapus semua data sekaligus, lebih cepat, reset AUTO_INCREMENT, tapi tidak bisa di-rollback.'
      },
      // ── Materi 4: WHERE, ORDER BY & LIMIT ──
      {
        topic: 'WHERE, ORDER BY & LIMIT',
        q: 'Operator SQL mana yang digunakan untuk pencarian pola teks (misal: semua nama yang diawali "A")?',
        opts: ['MATCH','CONTAINS','LIKE','SEARCH'],
        ans: 2,
        exp: 'LIKE digunakan untuk pattern matching. % menggantikan nol atau lebih karakter: WHERE nama LIKE "A%" mencari nama diawali "A". _ menggantikan tepat satu karakter.'
      },
      {
        topic: 'WHERE, ORDER BY & LIMIT',
        q: 'Query mana yang menampilkan 5 siswa dengan nilai tertinggi?',
        opts: ['SELECT * FROM siswa WHERE nilai > 5','SELECT * FROM siswa LIMIT 5','SELECT * FROM siswa ORDER BY nilai DESC LIMIT 5','SELECT TOP 5 * FROM siswa ORDER BY nilai'],
        ans: 2,
        exp: 'ORDER BY nilai DESC mengurutkan nilai dari besar ke kecil, LIMIT 5 mengambil 5 baris pertama. Hasilnya: 5 siswa dengan nilai tertinggi.'
      },
      // ── Materi 5: JOIN Tabel ──
      {
        topic: 'JOIN Tabel',
        q: 'Jenis JOIN mana yang mengembalikan hanya baris yang memiliki kecocokan di KEDUA tabel?',
        opts: ['LEFT JOIN','RIGHT JOIN','INNER JOIN','FULL JOIN'],
        ans: 2,
        exp: 'INNER JOIN mengembalikan hanya baris yang ada di kedua tabel. LEFT JOIN mengembalikan semua baris kiri + yang cocok di kanan (NULL jika tidak ada).'
      },
      {
        topic: 'JOIN Tabel',
        q: 'Apa fungsi alias (AS) pada JOIN query?',
        opts: ['Membuat tabel baru','Mempersingkat penulisan nama tabel/kolom agar query lebih mudah dibaca','Mengganti nama tabel permanen','Membuat index otomatis'],
        ans: 1,
        exp: 'Alias (AS atau cukup spasi) mempersingkat penulisan: FROM siswa s JOIN kelas k. s dan k adalah alias yang digunakan untuk referensi kolom: s.nama, k.nama_kelas.'
      },
      // ── Materi 6: Agregasi & GROUP BY ──
      {
        topic: 'Agregasi & GROUP BY',
        q: 'Fungsi agregasi mana yang menghitung jumlah baris dalam query?',
        opts: ['SUM()','TOTAL()','COUNT()','NUMBER()'],
        ans: 2,
        exp: 'COUNT(*) menghitung total baris. COUNT(kolom) menghitung baris yang nilainya tidak NULL. COUNT(DISTINCT kolom) menghitung nilai unik.'
      },
      {
        topic: 'Agregasi & GROUP BY',
        q: 'Perbedaan klausa WHERE dan HAVING dalam query GROUP BY adalah...',
        opts: ['Tidak ada perbedaan','WHERE memfilter sebelum grouping, HAVING memfilter setelah grouping (pada hasil agregasi)','HAVING bisa digunakan tanpa GROUP BY','WHERE hanya untuk angka'],
        ans: 1,
        exp: 'WHERE dijalankan sebelum GROUP BY (filter baris individual). HAVING dijalankan setelah GROUP BY (filter hasil grup/agregasi). Contoh: HAVING COUNT(*) > 5.'
      },
      // ── Materi 7: Index & Optimasi ──
      {
        topic: 'Index & Optimasi',
        q: 'Apa fungsi utama INDEX pada tabel MySQL?',
        opts: ['Mengenkripsi data','Mempercepat pencarian/query dengan mengurangi jumlah baris yang harus dibaca','Mengurutkan data secara otomatis','Membuat backup otomatis'],
        ans: 1,
        exp: 'Index membuat struktur data tambahan (seperti daftar isi buku) yang memungkinkan MySQL menemukan data tanpa full table scan. Sangat mempercepat query pada kolom yang sering di-WHERE.'
      },
      {
        topic: 'Index & Optimasi',
        q: 'Perintah SQL mana yang digunakan untuk menganalisis performa sebuah query?',
        opts: ['ANALYZE','DEBUG','EXPLAIN','PROFILE'],
        ans: 2,
        exp: 'EXPLAIN SELECT ... menampilkan rencana eksekusi query — menunjukkan apakah index digunakan (type=ref) atau full scan (type=ALL). Gunakan untuk mengidentifikasi query lambat.'
      },
      // ── Materi 8: Relasi & Foreign Key ──
      {
        topic: 'Relasi & Foreign Key',
        q: 'Apa yang dimaksud dengan Foreign Key dalam database relasional?',
        opts: ['Key dari database lain','Kolom yang merujuk Primary Key di tabel lain untuk menjaga integritas referensial','Key dengan enkripsi khusus','Primary Key tabel kedua'],
        ans: 1,
        exp: 'Foreign Key adalah kolom yang nilainya mengacu ke Primary Key tabel lain. Mencegah data orphan — tidak bisa memasukkan nilai yang tidak ada di tabel referensi.'
      },
      {
        topic: 'Relasi & Foreign Key',
        q: 'Tipe relasi "many-to-many" dalam database biasanya diimplementasikan dengan...',
        opts: ['Satu tabel dengan banyak kolom','Tabel penghubung (junction table) yang berisi Foreign Key dari kedua tabel','Dua Primary Key di satu tabel','Relasi tidak bisa many-to-many'],
        ans: 1,
        exp: 'Many-to-many membutuhkan junction/pivot table. Contoh: siswa ↔ ekskul melalui tabel siswa_ekskul yang berisi (siswa_id, ekskul_id) sebagai composite primary key.'
      },
      // ── Materi 9: Normalisasi ──
      {
        topic: 'Normalisasi Database',
        q: 'Tujuan utama normalisasi database adalah...',
        opts: ['Mempercepat semua query','Mengurangi redundansi data dan anomali update/insert/delete','Membuat database lebih besar','Menambahkan lebih banyak tabel'],
        ans: 1,
        exp: 'Normalisasi bertujuan menghilangkan duplikasi data (redundansi) dan anomali. Data yang sama hanya disimpan di satu tempat — jika perlu diubah, cukup di satu lokasi.'
      },
      {
        topic: 'Normalisasi Database',
        q: 'Database dikatakan dalam bentuk 1NF (First Normal Form) jika...',
        opts: ['Tidak ada tabel sama sekali','Setiap kolom hanya berisi satu nilai atomik (tidak ada kelompok berulang/array dalam kolom)','Semua tabel memiliki Primary Key','Tidak ada Foreign Key'],
        ans: 1,
        exp: '1NF mensyaratkan setiap kolom berisi satu nilai atomik. Contoh pelanggaran: kolom "hobi" berisi "membaca, berenang, memasak" dalam satu sel — harus dipisah.'
      }
    ]
  },

  // ══════════════════════════════
  // GIT & GITHUB — 16 soal
  // Roadmap: pengenalan vcs, install&konfigurasi,
  //          init/add/commit, branching, merge&rebase,
  //          remote&github, pull request, github flow
  // 8 materi × 2 = 16 soal
  // ══════════════════════════════
  git: {
    name: 'Git & GitHub', color: '#ff6b35', icon: 'GIT',
    badge: 'badge-orange', level: 'Pemula', totalQ: 16,
    questions: [
      // ── Materi 1: Pengenalan Version Control ──
      {
        topic: 'Apa itu Version Control?',
        q: 'Apa fungsi utama Version Control System (VCS) seperti Git?',
        opts: ['Mempercepat koneksi internet','Merekam perubahan file dari waktu ke waktu sehingga bisa kembali ke versi sebelumnya','Membuat backup ke cloud secara otomatis','Mengoptimalkan performa kode'],
        ans: 1,
        exp: 'VCS merekam riwayat perubahan file — kamu bisa melihat siapa mengubah apa dan kapan, kembali ke versi lama, dan bekerja paralel dengan tim tanpa konflik besar.'
      },
      {
        topic: 'Apa itu Version Control?',
        q: 'Perbedaan antara Git dan GitHub adalah...',
        opts: ['Tidak ada perbedaan, keduanya sama','Git adalah software version control lokal, GitHub adalah platform hosting repository Git di cloud','GitHub adalah versi berbayar dari Git','Git hanya untuk Linux, GitHub untuk Windows'],
        ans: 1,
        exp: 'Git adalah program VCS yang berjalan di komputer lokal. GitHub adalah platform web untuk hosting repository Git dan kolaborasi tim. Ada juga GitLab, Bitbucket sebagai alternatif GitHub.'
      },
      // ── Materi 2: Install & Konfigurasi ──
      {
        topic: 'Install & Konfigurasi',
        q: 'Perintah Git mana yang digunakan untuk mengatur nama pengguna secara global?',
        opts: ['git set name "Nama"','git config --global user.name "Nama"','git user --name "Nama"','git setup name "Nama"'],
        ans: 1,
        exp: 'git config --global user.name "Nama" mengatur identitas yang tercatat di setiap commit. --global berlaku untuk semua repository di komputer.'
      },
      {
        topic: 'Install & Konfigurasi',
        q: 'Perintah mana yang menampilkan semua konfigurasi Git yang aktif?',
        opts: ['git config --show','git settings','git config --list','git info'],
        ans: 2,
        exp: 'git config --list menampilkan semua konfigurasi aktif (global + lokal repository). Untuk melihat satu nilai: git config user.name.'
      },
      // ── Materi 3: Init, Add & Commit ──
      {
        topic: 'Init, Add & Commit',
        q: 'Perintah Git mana yang menginisialisasi repository baru di direktori saat ini?',
        opts: ['git start','git create','git new','git init'],
        ans: 3,
        exp: 'git init membuat folder .git tersembunyi di direktori saat ini — mulai merekam perubahan. Hanya perlu dilakukan sekali di awal proyek.'
      },
      {
        topic: 'Init, Add & Commit',
        q: 'Apa fungsi dari perintah git add . ?',
        opts: ['Membuat commit baru','Menambahkan semua perubahan file ke staging area','Menambahkan remote repository','Menghapus file yang tidak ditrack'],
        ans: 1,
        exp: 'git add . menambahkan SEMUA perubahan di direktori saat ini ke staging area — siap untuk di-commit. Staging area adalah "ruang antara" sebelum perubahan disimpan permanen.'
      },
      // ── Materi 4: Branching & Checkout ──
      {
        topic: 'Branching & Checkout',
        q: 'Perintah Git mana yang membuat branch baru sekaligus langsung berpindah ke branch tersebut?',
        opts: ['git branch feature/navbar','git new branch feature/navbar','git checkout -b feature/navbar','git switch feature/navbar'],
        ans: 2,
        exp: 'git checkout -b nama-branch adalah shortcut: buat branch baru + langsung pindah. Cara modern (Git 2.23+): git switch -c nama-branch.'
      },
      {
        topic: 'Branching & Checkout',
        q: 'Konvensi penamaan branch yang baik untuk mengerjakan fitur login adalah...',
        opts: ['branch1','new-code','login','feature/login'],
        ans: 3,
        exp: 'Konvensi umum: feature/nama (fitur baru), fix/nama (perbaikan bug), hotfix/nama (perbaikan mendesak). Gunakan lowercase dengan tanda hubung.'
      },
      // ── Materi 5: Merge & Rebase ──
      {
        topic: 'Merge & Rebase',
        q: 'Apa yang terjadi ketika terjadi "merge conflict"?',
        opts: ['Git otomatis memilih versi terbaru','Dua branch mengubah baris yang sama dan Git tidak tahu versi mana yang benar — harus diselesaikan manual','Branch yang di-merge dihapus otomatis','Seluruh repository rusak'],
        ans: 1,
        exp: 'Merge conflict terjadi saat dua branch mengubah bagian yang sama. Git menandai konfliks dengan marker <<<<<<, =======, >>>>>>>. Developer harus mengedit file dan menyelesaikan konflik secara manual.'
      },
      {
        topic: 'Merge & Rebase',
        q: 'Perbedaan git merge dan git rebase adalah...',
        opts: ['Tidak ada perbedaan','merge menggabungkan dengan merge commit, rebase menulis ulang riwayat commit menjadi linear','rebase lebih aman dari merge','merge hanya untuk branch utama'],
        ans: 1,
        exp: 'merge membuat merge commit baru (riwayat terbranching). rebase memindahkan commit ke ujung branch target (riwayat linear tapi mengubah history). Untuk kolaborasi, merge lebih aman.'
      },
      // ── Materi 6: Remote & GitHub ──
      {
        topic: 'Remote & GitHub',
        q: 'Perintah Git mana yang digunakan untuk mengirim perubahan lokal ke repository GitHub?',
        opts: ['git upload','git send','git push','git sync'],
        ans: 2,
        exp: 'git push origin nama-branch mengirim commit lokal ke remote repository. Pertama kali: git push -u origin main (-u menyimpan upstream untuk perintah git push berikutnya).'
      },
      {
        topic: 'Remote & GitHub',
        q: 'Apa perbedaan git fetch dan git pull?',
        opts: ['Keduanya sama','git fetch mengunduh perubahan tapi tidak merge, git pull = fetch + merge otomatis','git pull lebih aman dari git fetch','git fetch hanya untuk file baru'],
        ans: 1,
        exp: 'git fetch hanya mengunduh perubahan dari remote tanpa mengubah working directory. git pull = git fetch + git merge — langsung menggabungkan ke branch aktif.'
      },
      // ── Materi 7: Pull Request & Review ──
      {
        topic: 'Pull Request & Review',
        q: 'Apa tujuan utama Pull Request (PR) di GitHub?',
        opts: ['Mengunduh repository orang lain','Meminta perubahan di branch kamu di-review dan di-merge ke branch utama oleh tim','Menghapus branch yang tidak dipakai','Membuat backup repository'],
        ans: 1,
        exp: 'Pull Request adalah mekanisme untuk meminta perubahan di-review sebelum masuk ke branch utama. Tim bisa memberi komentar, request changes, atau approve PR.'
      },
      {
        topic: 'Pull Request & Review',
        q: 'File .gitignore berfungsi untuk...',
        opts: ['Menyimpan password Git','Mendaftarkan file/folder yang tidak akan ditrack oleh Git','Mengenkripsi repository','Menyimpan riwayat commit'],
        ans: 1,
        exp: '.gitignore berisi daftar file/folder yang diabaikan Git (node_modules/, .env, *.log, dist/). File yang sudah terlanjur di-track tidak terpengaruh — perlu git rm --cached dulu.'
      },
      // ── Materi 8: GitHub Flow & Best Practice ──
      {
        topic: 'GitHub Flow & Best Practice',
        q: 'Prinsip utama GitHub Flow adalah...',
        opts: ['Semua commit langsung ke main','Branch main selalu siap deploy, semua pekerjaan dilakukan di branch terpisah dan masuk via Pull Request','Setiap developer punya repository terpisah','Tidak boleh ada lebih dari 2 branch'],
        ans: 1,
        exp: 'GitHub Flow: main = selalu stable & deployable. Fitur/fix dikerjakan di branch → PR → review → merge ke main → deploy. Sederhana dan cocok untuk continuous delivery.'
      },
      {
        topic: 'GitHub Flow & Best Practice',
        q: 'Format Conventional Commits yang benar untuk commit menambah fitur login adalah...',
        opts: ['git commit -m "login baru"','git commit -m "feat: add user login"','git commit -m "ADD: login"','git commit -m "update code"'],
        ans: 1,
        exp: 'Conventional Commits: type(scope): deskripsi. Type umum: feat (fitur), fix (bug), docs, style, refactor, test, chore. Format ini membuat riwayat commit lebih mudah dibaca dan bisa di-parse otomatis.'
      }
    ]
  },

  // ══════════════════════════════
  // WEB PERFORMANCE — 16 soal
  // 8 step × 2 = 16 soal
  // ══════════════════════════════
  performance: {
    name: 'Web Performance', color: '#ffd60a', icon: 'PERF',
    badge: 'badge-yellow', level: 'Lanjutan', totalQ: 16,
    questions: [
      // ── Lighthouse & Core Web Vitals ──
      {
        topic: 'Lighthouse & Core Web Vitals',
        q: 'Apa kepanjangan LCP dalam Core Web Vitals dan apa yang diukurnya?',
        opts: [
          'Last Content Paint — waktu render konten terakhir',
          'Largest Contentful Paint — waktu render elemen terbesar di viewport',
          'Lowest CPU Performance — penggunaan CPU terendah',
          'Lazy Content Parser — parser konten lambat'
        ],
        ans: 1,
        exp: 'LCP (Largest Contentful Paint) mengukur waktu render elemen konten terbesar di viewport (biasanya hero image atau heading). Target: < 2.5 detik.'
      },
      {
        topic: 'Lighthouse & Core Web Vitals',
        q: 'Metrik CLS (Cumulative Layout Shift) mengukur...',
        opts: [
          'Kecepatan loading JavaScript',
          'Seberapa banyak elemen halaman bergeser posisi saat dimuat',
          'Jumlah request HTTP',
          'Ukuran total halaman dalam KB'
        ],
        ans: 1,
        exp: 'CLS mengukur stabilitas visual — seberapa banyak elemen bergeser saat halaman dimuat. Target < 0.1. Penyebab umum: gambar tanpa dimensi atau font swap.'
      },
      // ── Optimasi Gambar ──
      {
        topic: 'Optimasi Gambar',
        q: 'Format gambar modern mana yang menghasilkan ukuran file paling kecil dengan kualitas setara JPEG?',
        opts: ['PNG', 'GIF', 'AVIF', 'BMP'],
        ans: 2,
        exp: 'AVIF adalah format terbaru yang bisa 50% lebih kecil dari JPEG dengan kualitas setara. WebP sekitar 25-35% lebih kecil. AVIF didukung ~90% browser modern.'
      },
      {
        topic: 'Optimasi Gambar',
        q: 'Atribut HTML yang menyebabkan gambar dimuat hanya ketika mendekati viewport adalah...',
        opts: ['defer', 'async', 'loading="lazy"', 'preload'],
        ans: 2,
        exp: 'loading="lazy" adalah atribut native HTML yang menginstruksikan browser menunda loading gambar sampai mendekati viewport. Tidak butuh JavaScript tambahan.'
      },
      // ── Minifikasi & Kompresi Asset ──
      {
        topic: 'Minifikasi & Kompresi Asset',
        q: 'Apa yang dilakukan proses minifikasi pada file CSS dan JavaScript?',
        opts: [
          'Mengenkripsi file agar tidak bisa dibaca',
          'Menghapus whitespace, komentar, dan mempersingkat nama variabel tanpa mengubah fungsionalitas',
          'Menggabungkan semua file menjadi satu',
          'Mengompresi gambar di dalam file'
        ],
        ans: 1,
        exp: 'Minifikasi menghapus karakter tidak perlu (spasi, komentar, newline) dan mempersingkat nama variabel. Mengurangi ukuran file 20-80% tanpa mengubah cara kerja kode.'
      },
      {
        topic: 'Minifikasi & Kompresi Asset',
        q: 'Algoritma kompresi mana yang lebih efisien dari Gzip dan didukung 95%+ browser modern?',
        opts: ['ZIP', 'LZ4', 'Brotli', 'LZMA'],
        ans: 2,
        exp: 'Brotli (dikembangkan Google) menghasilkan file 15-20% lebih kecil dari Gzip dengan waktu dekompresi yang sama. Aktifkan di web server untuk text, CSS, dan JS.'
      },
      // ── Caching Strategy ──
      {
        topic: 'Caching Strategy',
        q: 'Nilai Cache-Control header yang menyatakan browser boleh cache file selama 1 tahun dan tidak perlu validasi ulang adalah...',
        opts: [
          'max-age=3600',
          'no-cache',
          'max-age=31536000, immutable',
          'must-revalidate'
        ],
        ans: 2,
        exp: 'max-age=31536000 (1 tahun dalam detik) + immutable memberitahu browser file tidak akan pernah berubah. Cocok untuk asset dengan content hash di nama file.'
      },
      {
        topic: 'Caching Strategy',
        q: 'Apa fungsi CDN (Content Delivery Network) terhadap performa website?',
        opts: [
          'Mengamankan database dari serangan',
          'Mendistribusikan asset ke server di seluruh dunia sehingga user mendapat file dari server terdekat',
          'Mengompresi database secara otomatis',
          'Menggantikan kebutuhan web server'
        ],
        ans: 1,
        exp: 'CDN menyimpan salinan asset di server yang tersebar global. User mendapat file dari node terdekat, mengurangi latency secara signifikan terutama untuk pengguna jauh dari server utama.'
      },
      // ── Critical Rendering Path ──
      {
        topic: 'Critical Rendering Path',
        q: 'Perbedaan antara atribut defer dan async pada tag <script> adalah...',
        opts: [
          'Tidak ada perbedaan, keduanya sama',
          'defer mengeksekusi script setelah HTML selesai di-parse dan menjaga urutan, async mengeksekusi segera setelah download',
          'async lebih cepat dari defer untuk semua kasus',
          'defer hanya untuk file eksternal, async untuk inline script'
        ],
        ans: 1,
        exp: 'defer: download paralel, eksekusi setelah DOM selesai, urutan terjaga. async: download paralel, eksekusi langsung setelah download, urutan tidak terjamin. Gunakan defer untuk script yang saling bergantung.'
      },
      {
        topic: 'Critical Rendering Path',
        q: 'Resource mana yang secara default memblokir rendering halaman (render-blocking)?',
        opts: [
          'Gambar (img)',
          'CSS stylesheet di <head> dan JavaScript tanpa defer/async',
          'Font lokal',
          'File JSON'
        ],
        ans: 1,
        exp: 'CSS di <head> dan JS tanpa defer/async memblokir rendering — browser menunggu file selesai diunduh dan diproses sebelum menampilkan konten. Ini yang menyebabkan halaman "putih" saat loading.'
      },
      // ── Lazy Loading & Code Splitting ──
      {
        topic: 'Lazy Loading & Code Splitting',
        q: 'API browser modern mana yang digunakan untuk mendeteksi kapan elemen masuk ke viewport tanpa event scroll?',
        opts: [
          'MutationObserver',
          'ResizeObserver',
          'IntersectionObserver',
          'PerformanceObserver'
        ],
        ans: 2,
        exp: 'IntersectionObserver mendeteksi kapan elemen masuk/keluar viewport secara efisien. Lebih baik dari event scroll karena tidak memblokir main thread.'
      },
      {
        topic: 'Lazy Loading & Code Splitting',
        q: 'Apa yang dimaksud dengan "code splitting" dalam konteks web performance?',
        opts: [
          'Memisahkan kode HTML, CSS, dan JavaScript ke file berbeda',
          'Memecah bundle JavaScript besar menjadi potongan kecil yang dimuat sesuai kebutuhan',
          'Membagi kode antara frontend dan backend',
          'Menghapus kode yang tidak digunakan'
        ],
        ans: 1,
        exp: 'Code splitting memecah bundle JS besar menjadi chunk kecil. Chunk dimuat hanya saat dibutuhkan (dynamic import). Hasilnya: initial load lebih cepat karena tidak semua JS dimuat di awal.'
      },
      // ── Performa Runtime JavaScript ──
      {
        topic: 'Performa Runtime JavaScript',
        q: 'Teknik "debounce" pada JavaScript berguna untuk...',
        opts: [
          'Menjalankan fungsi secara berulang dengan interval tetap',
          'Menjalankan fungsi hanya setelah berhenti dipanggil selama N milidetik',
          'Membatalkan eksekusi fungsi sepenuhnya',
          'Mempercepat loop JavaScript'
        ],
        ans: 1,
        exp: 'Debounce menunda eksekusi hingga N ms setelah pemanggilan terakhir. Ideal untuk search input — fungsi fetch hanya dipanggil setelah user berhenti mengetik, bukan setiap keystroke.'
      },
      {
        topic: 'Performa Runtime JavaScript',
        q: 'Perbedaan debounce dan throttle adalah...',
        opts: [
          'Tidak ada perbedaan',
          'Debounce menunggu jeda, throttle membatasi frekuensi eksekusi maksimal sekali per N ms',
          'Throttle lebih lambat dari debounce',
          'Debounce hanya untuk event klik, throttle untuk scroll'
        ],
        ans: 1,
        exp: 'Debounce: jalankan setelah berhenti N ms (search input). Throttle: jalankan maksimal sekali per N ms terlepas seberapa sering dipanggil (scroll handler, resize).'
      },
      // ── Mengukur & Monitoring ──
      {
        topic: 'Mengukur & Monitoring',
        q: 'Performance API browser digunakan untuk...',
        opts: [
          'Mengoptimasi database query',
          'Mengukur durasi eksekusi kode dan mengumpulkan metrik performa secara programatik',
          'Mendeteksi memory leak secara otomatis',
          'Mempercepat rendering CSS'
        ],
        ans: 1,
        exp: 'Performance API menyediakan performance.mark(), performance.measure(), dan PerformanceObserver untuk mengukur durasi kode dan memantau Core Web Vitals secara programatik.'
      },
      {
        topic: 'Mengukur & Monitoring',
        q: 'Apa yang ditampilkan perintah EXPLAIN pada query MySQL dalam konteks optimasi?',
        opts: [
          'Hasil query dalam format tabel',
          'Rencana eksekusi query — apakah menggunakan index atau full table scan',
          'Waktu eksekusi query dalam milidetik',
          'Jumlah memori yang digunakan query'
        ],
        ans: 1,
        exp: 'EXPLAIN menampilkan rencana eksekusi query. Kolom "type" menunjukkan metode akses: ref/range (pakai index, cepat) vs ALL (full table scan, lambat). Gunakan untuk optimasi query.'
      }
    ]
  },

  // ══════════════════════════════
  // COMMAND LINE & TERMINAL — 16 soal
  // 8 step × 2 = 16 soal
  // ══════════════════════════════
  cli: {
    name: 'Command Line & Terminal', color: '#00ff88', icon: 'CLI',
    badge: 'badge-green', level: 'Pemula', totalQ: 16,
    questions: [
      // ── Pengenalan CLI & Terminal ──
      {
        topic: 'Pengenalan CLI & Terminal',
        q: 'Apa yang dimaksud dengan shell dalam konteks CLI?',
        opts: [
          'Tampilan grafis terminal',
          'Program yang menerjemahkan perintah teks pengguna dan mengeksekusinya',
          'Bahasa pemrograman untuk scripting',
          'Hardware keyboard khusus developer'
        ],
        ans: 1,
        exp: 'Shell adalah program antarmuka antara user dan sistem operasi. Shell menerima perintah teks, menginterpretasikannya, dan menjalankannya. Contoh: Bash (Linux), Zsh (macOS), PowerShell (Windows).'
      },
      {
        topic: 'Pengenalan CLI & Terminal',
        q: 'Dalam sebuah perintah CLI: ls -lah /home/user — bagian "-lah" disebut...',
        opts: ['Argumen', 'Flag/Opsi', 'Pipe', 'Redirect'],
        ans: 1,
        exp: 'Flag/opsi dimulai dengan tanda - dan memodifikasi perilaku program. -lah adalah gabungan: -l (format panjang), -a (tampilkan hidden), -h (ukuran human-readable).'
      },
      // ── Navigasi & Manajemen File ──
      {
        topic: 'Navigasi & Manajemen File',
        q: 'Perintah CLI mana yang menampilkan direktori kerja saat ini?',
        opts: ['ls', 'cd', 'pwd', 'dir'],
        ans: 2,
        exp: 'pwd (Print Working Directory) menampilkan path lengkap direktori aktif saat ini, contoh: /home/user/projects. Berguna untuk memastikan lokasi sebelum menjalankan perintah.'
      },
      {
        topic: 'Navigasi & Manajemen File',
        q: 'Perintah yang benar untuk membuat direktori bertingkat src/components/ui sekaligus adalah...',
        opts: ['mkdir src/components/ui', 'mkdir -r src/components/ui', 'mkdir -p src/components/ui', 'mkdir --all src/components/ui'],
        ans: 2,
        exp: 'mkdir -p membuat direktori beserta semua parent yang belum ada sekaligus. Tanpa -p, mkdir akan error jika direktori parent belum ada.'
      },
      // ── Pencarian & Teks ──
      {
        topic: 'Pencarian & Teks',
        q: 'Perintah grep mana yang mencari teks "error" di semua file .log secara rekursif di seluruh folder?',
        opts: [
          'grep "error" *.log',
          'grep -r "error" ./',
          'grep --find "error"',
          'find "error" -r ./'
        ],
        ans: 1,
        exp: 'grep -r (recursive) mencari di semua file dalam direktori dan subdirektorinya. Bisa ditambah -i untuk case-insensitive: grep -ri "error" ./'
      },
      {
        topic: 'Pencarian & Teks',
        q: 'Operator pipe (|) dalam CLI berfungsi untuk...',
        opts: [
          'Menghapus output perintah',
          'Menyambungkan output perintah kiri sebagai input perintah kanan',
          'Menjalankan dua perintah secara paralel',
          'Redirect output ke file'
        ],
        ans: 1,
        exp: 'Pipe (|) menghubungkan output stdout perintah pertama ke stdin perintah kedua. Contoh: cat log.txt | grep "ERROR" | wc -l — menghitung jumlah baris yang mengandung ERROR.'
      },
      // ── npm & Node.js ──
      {
        topic: 'npm & Node.js',
        q: 'Perbedaan npm install --save-dev dan npm install adalah...',
        opts: [
          'Tidak ada perbedaan',
          '--save-dev menyimpan ke devDependencies (tools development), tanpanya ke dependencies (production)',
          '--save-dev lebih cepat',
          '--save-dev menginstall package secara global'
        ],
        ans: 1,
        exp: 'dependencies: dibutuhkan saat production (express, react). devDependencies: hanya untuk development (eslint, jest, webpack). npm install --production tidak menginstall devDependencies.'
      },
      {
        topic: 'npm & Node.js',
        q: 'Perintah npx digunakan untuk...',
        opts: [
          'Menghapus package npm',
          'Menjalankan package npm tanpa menginstallnya secara global',
          'Update semua package sekaligus',
          'Publish package ke registry npm'
        ],
        ans: 1,
        exp: 'npx menjalankan package langsung dari registry tanpa install global. Contoh: npx create-react-app my-app. Package diunduh, dijalankan, lalu dihapus — tidak mengotori global install.'
      },
      // ── Environment Variables ──
      {
        topic: 'Environment Variables',
        q: 'Mengapa file .env tidak boleh di-commit ke repository Git?',
        opts: [
          'Karena ukuran file terlalu besar',
          'Karena mengandung API key, password, dan secret yang sensitif yang tidak boleh publik',
          'Karena format .env tidak didukung Git',
          'Karena akan memperlambat performa Git'
        ],
        ans: 1,
        exp: 'File .env berisi credential sensitif (API key, database password, JWT secret). Jika ter-commit ke repo publik, siapapun bisa menyalahgunakannya. Tambahkan .env ke .gitignore dan buat .env.example sebagai template.'
      },
      {
        topic: 'Environment Variables',
        q: 'Cara mengakses environment variable PORT di dalam Node.js adalah...',
        opts: [
          'env.PORT',
          'process.env.PORT',
          'ENV["PORT"]',
          'environment.get("PORT")'
        ],
        ans: 1,
        exp: 'process.env adalah objek global Node.js yang berisi semua environment variables. process.env.PORT mengambil nilai PORT. Gunakan nilai default: const port = process.env.PORT || 3000.'
      },
      // ── Shell Scripting Dasar ──
      {
        topic: 'Shell Scripting Dasar',
        q: 'Apa fungsi shebang (#!/bin/bash) di baris pertama shell script?',
        opts: [
          'Komentar yang menjelaskan isi script',
          'Memberitahu sistem operasi interpreter mana yang digunakan untuk menjalankan script',
          'Membuat script bisa dijalankan tanpa izin',
          'Mendeklarasikan variabel global'
        ],
        ans: 1,
        exp: 'Shebang (#!) di baris pertama menentukan interpreter. #!/bin/bash = gunakan Bash. #!/usr/bin/env node = gunakan Node.js. Tanpa shebang, OS tidak tahu cara menjalankan file.'
      },
      {
        topic: 'Shell Scripting Dasar',
        q: 'Perintah chmod +x script.sh digunakan untuk...',
        opts: [
          'Menghapus script',
          'Memberikan izin eksekusi pada file script',
          'Mengkompilasi script menjadi binary',
          'Mengenkripsi script'
        ],
        ans: 1,
        exp: 'chmod mengubah permission file. +x menambahkan izin execute. Tanpa chmod +x, bash script tidak bisa dijalankan dengan ./script.sh meskipun isinya benar.'
      },
      // ── SSH & Remote Server ──
      {
        topic: 'SSH & Remote Server',
        q: 'Perintah yang benar untuk menghasilkan SSH key pair baru dengan algoritma Ed25519 adalah...',
        opts: [
          'ssh-create -t ed25519',
          'ssh-keygen -t ed25519',
          'ssh-key new ed25519',
          'keygen --type ed25519'
        ],
        ans: 1,
        exp: 'ssh-keygen -t ed25519 menghasilkan dua file: ~/.ssh/id_ed25519 (private key — JANGAN dibagikan) dan ~/.ssh/id_ed25519.pub (public key — aman dibagikan ke server).'
      },
      {
        topic: 'SSH & Remote Server',
        q: 'Perintah scp user@server:/var/log/app.log ./ digunakan untuk...',
        opts: [
          'Mengupload file ke server',
          'Menghapus file di server',
          'Mendownload file app.log dari server ke direktori lokal saat ini',
          'Menyinkronkan direktori'
        ],
        ans: 2,
        exp: 'scp (Secure Copy Protocol) mentransfer file via SSH. Format: scp sumber tujuan. user@server:/path = file di remote, ./ = direktori lokal saat ini. Tanda @ memisahkan user dan host.'
      },
      // ── Productivity Tips & Tricks ──
      {
        topic: 'Productivity Tips & Tricks',
        q: 'Shortcut keyboard terminal mana yang digunakan untuk mencari riwayat perintah yang pernah dijalankan?',
        opts: ['Ctrl+C', 'Ctrl+Z', 'Ctrl+R', 'Ctrl+L'],
        ans: 2,
        exp: 'Ctrl+R (reverse search) membuka mode pencarian riwayat — ketik sebagian perintah dan terminal menampilkan match terdekat. Sangat berguna untuk perintah panjang yang sering digunakan.'
      },
      {
        topic: 'Productivity Tips & Tricks',
        q: 'Apa fungsi alias dalam konfigurasi shell (.bashrc/.zshrc)?',
        opts: [
          'Membuat variabel environment baru',
          'Membuat shortcut perintah pendek untuk perintah yang panjang atau sering digunakan',
          'Mendefinisikan fungsi rekursif',
          'Mengatur PATH secara otomatis'
        ],
        ans: 1,
        exp: 'Alias membuat shortcut: alias gs="git status". Setelah reload shell, gs langsung menjalankan git status. Hemat waktu untuk perintah yang diketik puluhan kali per hari.'
      }
    ]
  },

  // ══════════════════════════════
  // WEB SECURITY BASICS — 16 soal
  // 8 step × 2 = 16 soal
  // ══════════════════════════════
  security: {
    name: 'Web Security Basics', color: '#f472b6', icon: 'SEC',
    badge: 'badge-pink', level: 'Lanjutan', totalQ: 16,
    questions: [
      // ── OWASP Top 10 ──
      {
        topic: 'OWASP Top 10',
        q: 'OWASP Top 10 adalah...',
        opts: [
          '10 framework web terpopuler',
          'Daftar 10 risiko keamanan aplikasi web paling kritis yang dipublikasikan OWASP',
          '10 bahasa pemrograman paling aman',
          '10 tools testing keamanan terbaik'
        ],
        ans: 1,
        exp: 'OWASP (Open Web Application Security Project) menerbitkan Top 10 sebagai referensi standar industri untuk risiko keamanan web. Diperbarui berkala — versi terbaru 2021.'
      },
      {
        topic: 'OWASP Top 10',
        q: 'Broken Access Control (A01 OWASP 2021) terjadi ketika...',
        opts: [
          'Website tidak punya halaman login',
          'Pengguna dapat mengakses resource atau melakukan aksi yang tidak seharusnya diizinkan',
          'Password terlalu pendek',
          'Website tidak menggunakan HTTPS'
        ],
        ans: 1,
        exp: 'Broken Access Control: user biasa bisa mengakses halaman admin, melihat data orang lain (IDOR), atau melakukan aksi admin. Ini risiko #1 OWASP 2021 — paling sering ditemukan.'
      },
      // ── XSS — Cross-Site Scripting ──
      {
        topic: 'XSS — Cross-Site Scripting',
        q: 'Apa yang dimaksud dengan Stored XSS?',
        opts: [
          'Script berbahaya disisipkan di URL dan langsung dieksekusi',
          'Script berbahaya tersimpan di database dan dieksekusi setiap kali halaman dimuat oleh siapapun',
          'Script yang memanipulasi DOM tanpa menyentuh server',
          'Script yang dijalankan hanya di browser tertentu'
        ],
        ans: 1,
        exp: 'Stored XSS (Persistent XSS) adalah yang paling berbahaya — script tersimpan di database (misal di kolom komentar). Setiap user yang membuka halaman tersebut menjalankan script jahat.'
      },
      {
        topic: 'XSS — Cross-Site Scripting',
        q: 'Cara yang BENAR untuk menampilkan input user ke halaman HTML agar aman dari XSS adalah...',
        opts: [
          'element.innerHTML = userInput',
          'document.write(userInput)',
          'element.textContent = userInput',
          'eval(userInput)'
        ],
        ans: 2,
        exp: 'textContent memperlakukan nilai sebagai teks biasa — tag HTML tidak akan dieksekusi. innerHTML berbahaya karena merender HTML, termasuk <script> dari input user.'
      },
      // ── CSRF — Cross-Site Request Forgery ──
      {
        topic: 'CSRF — Cross-Site Request Forgery',
        q: 'CSRF (Cross-Site Request Forgery) adalah serangan yang...',
        opts: [
          'Mencuri password dari database',
          'Mengelabui browser korban untuk mengirim request ke website target tanpa sepengetahuan korban',
          'Menyisipkan script di halaman web',
          'Melakukan brute force pada form login'
        ],
        ans: 1,
        exp: 'CSRF memanfaatkan fakta bahwa browser otomatis mengirim cookie saat request. Korban yang sudah login ke bank.com bisa secara tidak sadar mengirim request transfer uang jika mengunjungi evil.com.'
      },
      {
        topic: 'CSRF — Cross-Site Request Forgery',
        q: 'Mekanisme perlindungan CSRF yang paling umum digunakan adalah...',
        opts: [
          'Mengenkripsi semua form data',
          'CSRF token — nilai unik per sesi yang disisipkan di form dan divalidasi server',
          'Memblokir semua request POST',
          'Menggunakan HTTPS'
        ],
        ans: 1,
        exp: 'CSRF token adalah nilai random yang ditambahkan ke setiap form. Server memvalidasi token — jika tidak ada atau tidak cocok, request ditolak. Penyerang tidak bisa menebak token yang valid.'
      },
      // ── SQL Injection ──
      {
        topic: 'SQL Injection',
        q: 'SQL Injection bisa terjadi karena...',
        opts: [
          'Database tidak dienkripsi',
          'Input user langsung digabungkan ke query SQL tanpa sanitasi, memungkinkan manipulasi query',
          'Koneksi database tidak aman',
          'Password database terlalu pendek'
        ],
        ans: 1,
        exp: 'SQLi terjadi saat input user menyisipkan kode seperti OR 1=1 ke dalam query. Query berubah maknanya dan bisa menyebabkan login bypass, kebocoran data, atau penghapusan tabel.'
      },
      {
        topic: 'SQL Injection',
        q: 'Cara terbaik mencegah SQL Injection adalah...',
        opts: [
          'Memvalidasi panjang input saja',
          'Menggunakan prepared statements dengan parameterized query',
          'Menyembunyikan error database',
          'Mengubah nama tabel secara berkala'
        ],
        ans: 1,
        exp: 'Prepared statements memisahkan query dari data — database menerima keduanya terpisah sehingga input user tidak bisa memanipulasi struktur SQL. Ini satu-satunya perlindungan yang benar-benar efektif.'
      },
      // ── HTTPS & TLS ──
      {
        topic: 'HTTPS & TLS',
        q: 'HTTPS memberikan tiga jaminan keamanan yaitu...',
        opts: [
          'Kecepatan, keandalan, dan skalabilitas',
          'Enkripsi data, integritas (data tidak diubah), dan autentikasi server',
          'Backup otomatis, recovery, dan monitoring',
          'Kompresi, caching, dan minifikasi'
        ],
        ans: 1,
        exp: 'HTTPS via TLS memberikan: enkripsi (data tidak bisa dibaca pihak ketiga), integritas (data tidak bisa dimodifikasi di perjalanan), dan autentikasi (server adalah yang diklaim).'
      },
      {
        topic: 'HTTPS & TLS',
        q: 'Header HTTP HSTS (Strict-Transport-Security) berfungsi untuk...',
        opts: [
          'Mengaktifkan kompresi Gzip',
          'Memerintahkan browser untuk selalu menggunakan HTTPS dan menolak koneksi HTTP',
          'Membatasi ukuran request',
          'Mengatur timeout koneksi'
        ],
        ans: 1,
        exp: 'HSTS memberitahu browser: "selama max-age detik, SELALU gunakan HTTPS untuk domain ini, tolak HTTP." Melindungi dari SSL stripping attack bahkan sebelum request pertama.'
      },
      // ── Autentikasi & Password ──
      {
        topic: 'Autentikasi & Password',
        q: 'Mengapa MD5 dan SHA1 tidak aman untuk menyimpan password?',
        opts: [
          'Karena terlalu lambat',
          'Karena keduanya adalah hashing cepat yang rentan terhadap brute force dan rainbow table attack',
          'Karena tidak mendukung karakter khusus',
          'Karena tidak tersedia di semua bahasa'
        ],
        ans: 1,
        exp: 'MD5/SHA1 dirancang untuk kecepatan — bisa di-hash miliaran kali per detik. Rainbow table menyimpan hash pre-computed. Gunakan bcrypt, Argon2, atau scrypt yang dirancang lambat & mahal untuk brute force.'
      },
      {
        topic: 'Autentikasi & Password',
        q: 'Fungsi PHP yang benar untuk meng-hash password sebelum disimpan ke database adalah...',
        opts: [
          'md5($password)',
          'sha256($password)',
          'password_hash($password, PASSWORD_BCRYPT)',
          'encrypt($password)'
        ],
        ans: 2,
        exp: 'password_hash() menggunakan bcrypt dengan salt otomatis — aman dan bisa di-upgrade ke algoritma lebih kuat. Verifikasi dengan password_verify(). Jangan pernah gunakan MD5/SHA untuk password.'
      },
      // ── Security Headers ──
      {
        topic: 'Security Headers',
        q: 'Header CSP (Content-Security-Policy) berfungsi untuk...',
        opts: [
          'Mengenkripsi semua response',
          'Membatasi sumber resource (script, style, gambar) yang boleh dimuat browser, mencegah XSS',
          'Mengompres response HTTP',
          'Mengatur timeout sesi user'
        ],
        ans: 1,
        exp: 'CSP memberitahu browser resource dari mana saja yang boleh dieksekusi. Contoh: default-src [self] hanya mengizinkan resource dari domain yang sama. Efektif mencegah XSS.'
      },
      {
        topic: 'Security Headers',
        q: 'Header X-Frame-Options: SAMEORIGIN berfungsi untuk mencegah...',
        opts: [
          'SQL Injection',
          'Clickjacking — website dimuat dalam iframe oleh domain lain',
          'XSS attack',
          'Brute force login'
        ],
        ans: 1,
        exp: 'X-Frame-Options: SAMEORIGIN mencegah halaman dimuat dalam <iframe> oleh domain lain. Clickjacking menipu user mengklik elemen tersembunyi dengan melapisi iframe di atas konten palsu.'
      },
      // ── Input Validation & Sanitasi ──
      {
        topic: 'Input Validation & Sanitasi',
        q: 'Prinsip "Never Trust User Input" dalam keamanan web berarti...',
        opts: [
          'Memblokir semua input dari user',
          'Semua data dari browser (form, URL, header, cookie) harus divalidasi dan disanitasi di sisi server',
          'Mengenkripsi semua input sebelum diproses',
          'Membatasi panjang input maksimal 10 karakter'
        ],
        ans: 1,
        exp: 'Semua input dari client bisa dimanipulasi — user bisa memodifikasi request HTTP langsung. Validasi JavaScript di browser bisa di-bypass. Server-side validation adalah satu-satunya yang bisa dipercaya.'
      },
      {
        topic: 'Input Validation & Sanitasi',
        q: 'Apa perbedaan antara validasi whitelist dan blacklist input?',
        opts: [
          'Tidak ada perbedaan signifikan',
          'Whitelist mendefinisikan apa yang BOLEH (lebih aman), blacklist mendefinisikan apa yang TIDAK BOLEH (mudah dibypass)',
          'Blacklist lebih aman karena lebih komprehensif',
          'Whitelist hanya untuk angka, blacklist untuk teks'
        ],
        ans: 1,
        exp: 'Whitelist (allowlist) lebih aman: tolak semua kecuali yang explicitly diizinkan. Blacklist mudah dibypass karena penyerang bisa menemukan karakter/encoding yang belum masuk daftar hitam.'
      }
    ]
  },

  // ══════════════════════════════
  // RESPONSIVE WEB DESIGN — 12 soal
  // 6 step × 2 = 12 soal
  // ══════════════════════════════
  responsive: {
    name: 'Responsive Web Design', color: '#00d4ff', icon: 'RWD',
    badge: 'badge-cyan', level: 'Pemula', totalQ: 12,
    questions: [
      // ── Viewport & Meta Tag ──
      {
        topic: 'Viewport & Meta Tag',
        q: 'Apa fungsi dari meta tag viewport dengan content="width=device-width, initial-scale=1.0"?',
        opts: [
          'Mengatur warna latar belakang halaman',
          'Memberitahu browser agar lebar halaman mengikuti lebar layar device dan tidak zoom secara default',
          'Menentukan ukuran font default halaman',
          'Mengaktifkan mode gelap secara otomatis'
        ],
        ans: 1,
        exp: 'Tanpa meta viewport, browser mobile merender halaman seperti layar desktop lalu memperkecilnya. width=device-width memaksa lebar halaman mengikuti lebar layar, initial-scale=1.0 mencegah zoom otomatis.'
      },
      {
        topic: 'Viewport & Meta Tag',
        q: 'Satuan CSS mana yang nilainya relatif terhadap 1% dari lebar viewport browser?',
        opts: ['px', 'rem', 'vw', 'em'],
        ans: 2,
        exp: 'vw (viewport width) = 1% dari lebar viewport. 100vw = lebar penuh viewport. Berguna untuk elemen full-width seperti hero section atau banner.'
      },
      // ── Media Queries ──
      {
        topic: 'Media Queries',
        q: 'Sintaks media query yang benar untuk menerapkan style HANYA pada layar lebar 768px ke atas adalah...',
        opts: [
          '@media (max-width: 768px) { }',
          '@media (min-width: 768px) { }',
          '@media screen (width: 768px) { }',
          '@screen (min-width: 768px) { }'
        ],
        ans: 1,
        exp: '@media (min-width: 768px) menerapkan style saat lebar layar >= 768px (tablet dan desktop). Ini adalah pendekatan mobile-first. max-width sebaliknya — desktop-first.'
      },
      {
        topic: 'Media Queries',
        q: 'Media query mana yang mendeteksi preferensi pengguna untuk mode gelap di sistem operasinya?',
        opts: [
          '@media (dark-mode: enabled)',
          '@media (color-scheme: dark)',
          '@media (prefers-color-scheme: dark)',
          '@media (theme: dark)'
        ],
        ans: 2,
        exp: '@media (prefers-color-scheme: dark) mendeteksi apakah OS user diset ke dark mode. Memungkinkan website otomatis menyesuaikan tema tanpa toggle manual dari user.'
      },
      // ── Mobile-First Design ──
      {
        topic: 'Mobile-First Design',
        q: 'Apa yang dimaksud dengan pendekatan "Mobile-First" dalam CSS?',
        opts: [
          'Membuat website khusus untuk mobile saja tanpa versi desktop',
          'Menulis CSS default untuk mobile terlebih dahulu, lalu tambahkan media query min-width untuk layar lebih besar',
          'Menggunakan framework mobile seperti React Native',
          'Memblokir akses dari desktop secara default'
        ],
        ans: 1,
        exp: 'Mobile-first: tulis CSS dasar untuk mobile → gunakan @media (min-width: ...) untuk menambah kompleksitas di layar lebih besar. Lebih efisien karena mobile mendapat CSS minimal tanpa override.'
      },
      {
        topic: 'Mobile-First Design',
        q: 'Manakah yang merupakan keuntungan utama pendekatan mobile-first dibanding desktop-first?',
        opts: [
          'Lebih mudah dikoding untuk pemula',
          'Halaman di mobile memuat lebih sedikit CSS karena tidak perlu override style desktop',
          'Otomatis responsif tanpa media query',
          'Kompatibel dengan semua browser lama'
        ],
        ans: 1,
        exp: 'Mobile-first lebih efisien: browser mobile hanya memproses CSS dasar + beberapa tambahan. Desktop-first mengharuskan mobile men-download semua CSS desktop lalu override — lebih boros.'
      },
      // ── Fluid Typography ──
      {
        topic: 'Fluid Typography',
        q: 'Fungsi CSS clamp(1rem, 4vw, 3rem) bekerja dengan cara...',
        opts: [
          'Mengunci font-size selalu di 4vw tanpa batas',
          'Font-size minimum 1rem, ideal 4vw, maksimum 3rem — menyesuaikan lebar viewport secara mulus',
          'Membuat tiga versi font berbeda untuk tiga breakpoint',
          'Mengatur font-size hanya untuk elemen dengan class clamp'
        ],
        ans: 1,
        exp: 'clamp(min, ideal, max): nilai tidak pernah lebih kecil dari min atau lebih besar dari max. Ideal biasanya dalam vw sehingga menyesuaikan viewport secara mulus tanpa media query.'
      },
      {
        topic: 'Fluid Typography',
        q: 'Satuan CSS ch berguna untuk mengatur lebar teks karena...',
        opts: [
          'ch = ukuran huruf kapital terbesar',
          'ch = lebar karakter "0" sehingga cocok mengatur max-width teks agar terbaca optimal (45-75ch)',
          'ch = centimeter di layar',
          'ch = custom height untuk teks'
        ],
        ans: 1,
        exp: '1ch kira-kira setara lebar karakter "0". Mengatur max-width: 65ch memastikan lebar teks optimal untuk keterbacaan — sekitar 65 karakter per baris sesuai tipografi standar.'
      },
      // ── Responsive Images ──
      {
        topic: 'Responsive Images',
        q: 'Atribut srcset pada tag <img> digunakan untuk...',
        opts: [
          'Menentukan ukuran gambar dalam piksel',
          'Menyediakan daftar gambar berbeda resolusi agar browser memilih yang paling sesuai dengan layar',
          'Mengatur posisi gambar dalam layout',
          'Menentukan format gambar yang digunakan'
        ],
        ans: 1,
        exp: 'srcset menyediakan beberapa versi gambar dengan lebar berbeda. Browser memilih gambar paling efisien berdasarkan ukuran layar dan kepadatan piksel device. Menghemat bandwidth di mobile.'
      },
      {
        topic: 'Responsive Images',
        q: 'Elemen HTML <picture> digunakan untuk...',
        opts: [
          'Menampilkan galeri foto secara otomatis',
          'Art direction — menampilkan gambar berbeda (bukan hanya ukuran berbeda) berdasarkan kondisi media',
          'Mengoptimasi gambar secara otomatis',
          'Membuat slideshow gambar responsif'
        ],
        ans: 1,
        exp: '<picture> memungkinkan art direction: gambar crop berbeda untuk mobile vs desktop, atau format berbeda (AVIF/WebP/JPEG) dengan fallback. Lebih powerful dari srcset yang hanya ganti ukuran.'
      },
      // ── Layout Patterns ──
      {
        topic: 'Layout Patterns',
        q: 'CSS Grid dengan grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)) menghasilkan...',
        opts: [
          'Selalu 3 kolom dengan lebar 280px',
          'Kolom sebanyak mungkin dengan lebar minimal 280px — jumlah kolom otomatis menyesuaikan lebar container',
          'Satu kolom berukuran 280px dan sisanya 1fr',
          'Grid dengan 280 baris'
        ],
        ans: 1,
        exp: 'auto-fill mengisi container dengan kolom sebanyak mungkin. minmax(280px, 1fr) = setiap kolom minimal 280px, maksimal 1fr. Hasilnya: grid responsif tanpa media query sama sekali.'
      },
      {
        topic: 'Layout Patterns',
        q: 'Teknik CSS mana yang paling tepat untuk membuat sidebar yang hilang di mobile dan muncul di desktop?',
        opts: [
          'Menggunakan position: absolute untuk sidebar',
          'Grid dengan grid-template-columns: 1fr di mobile dan 250px 1fr di media query min-width',
          'Menggunakan float: left pada sidebar',
          'Menambahkan width: 0 pada sidebar di mobile'
        ],
        ans: 1,
        exp: 'Grid layout: default 1fr (mobile, satu kolom), lalu @media(min-width:768px) { grid-template-columns: 250px 1fr } menampilkan sidebar. Bersih, semantik, dan mudah dipahami.'
      }
    ]
  },

  // ══════════════════════════════
  // REST API & FETCH — 16 soal
  // 8 step × 2 = 16 soal
  // ══════════════════════════════
  api: {
    name: 'REST API & Fetch', color: '#00ff88', icon: 'API',
    badge: 'badge-green', level: 'Menengah', totalQ: 16,
    questions: [
      // ── HTTP & Status Codes ──
      {
        topic: 'HTTP & Status Codes',
        q: 'Status code HTTP 401 berarti...',
        opts: [
          'Resource tidak ditemukan',
          'Request berhasil',
          'Tidak terautentikasi — user belum login atau token tidak valid',
          'Server mengalami error internal'
        ],
        ans: 2,
        exp: '401 Unauthorized = belum terautentikasi (perlu login). Berbeda dengan 403 Forbidden = sudah login tapi tidak punya izin akses. 404 = resource tidak ada. 500 = error di server.'
      },
      {
        topic: 'HTTP & Status Codes',
        q: 'Status code mana yang dikembalikan server saat berhasil membuat resource baru (misal: POST create user)?',
        opts: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
        ans: 1,
        exp: '201 Created adalah respons standar untuk POST yang berhasil membuat resource baru. Body biasanya berisi data resource yang baru dibuat. 200 OK untuk GET/PUT sukses, 204 untuk DELETE tanpa body.'
      },
      // ── Konsep REST API ──
      {
        topic: 'Konsep REST API',
        q: 'Dalam REST API, URL endpoint yang benar untuk mengambil data user dengan id 5 adalah...',
        opts: [
          '/api/getUser?id=5',
          '/api/user/get/5',
          '/api/users/5',
          '/api/fetchUser/5'
        ],
        ans: 2,
        exp: 'REST menggunakan kata benda (resource) di URL, bukan kata kerja. /api/users/5 adalah konvensi benar. HTTP method (GET) yang menyatakan aksi "ambil", bukan URL-nya.'
      },
      {
        topic: 'Konsep REST API',
        q: 'Perbedaan HTTP method PUT dan PATCH adalah...',
        opts: [
          'Tidak ada perbedaan, keduanya sama',
          'PUT menggantikan seluruh resource, PATCH hanya mengubah field tertentu (partial update)',
          'PATCH lebih cepat dari PUT',
          'PUT untuk membuat resource baru, PATCH untuk menghapus'
        ],
        ans: 1,
        exp: 'PUT: kirim seluruh data resource (field yang tidak dikirim akan dihapus/null). PATCH: kirim hanya field yang berubah. PATCH lebih efisien untuk update sebagian data.'
      },
      // ── Fetch GET & JSON ──
      {
        topic: 'Fetch GET & JSON',
        q: 'Mengapa perlu memanggil response.json() setelah fetch() berhasil?',
        opts: [
          'Untuk mengecek apakah response sukses',
          'Karena fetch() mengembalikan Response object, bukan data langsung — json() mem-parse body sebagai JSON',
          'Untuk mengkonversi response ke string',
          'Karena fetch() otomatis mengembalikan string'
        ],
        ans: 1,
        exp: 'fetch() mengembalikan Promise<Response> — wrapper dari respons HTTP. response.json() membaca body stream dan mem-parse-nya sebagai JSON. Hasilnya juga Promise, jadi perlu await lagi.'
      },
      {
        topic: 'Fetch GET & JSON',
        q: 'Kenapa response.ok perlu dicek setelah fetch() meskipun tidak ada error yang di-throw?',
        opts: [
          'Hanya kebiasaan, sebenarnya tidak perlu',
          'Karena fetch() tidak throw error untuk status 4xx/5xx — response.ok false jika status di luar 200-299',
          'Karena fetch() selalu return null jika gagal',
          'Karena json() akan gagal jika tidak dicek dulu'
        ],
        ans: 1,
        exp: 'fetch() hanya throw error untuk kegagalan network (tidak ada koneksi). Status 404 atau 500 tetap resolve — response.ok = false. Selalu cek: if (!response.ok) throw new Error(...)'
      },
      // ── POST, PUT & DELETE ──
      {
        topic: 'POST, PUT & DELETE',
        q: 'Header apa yang wajib ditambahkan saat mengirim data JSON via fetch POST?',
        opts: [
          'Accept: application/json',
          'Content-Type: application/json',
          'Authorization: Bearer token',
          'X-Requested-With: XMLHttpRequest'
        ],
        ans: 1,
        exp: 'Content-Type: application/json memberitahu server bahwa body request adalah JSON. Tanpa header ini, server mungkin tidak bisa membaca dan mem-parse body yang dikirim.'
      },
      {
        topic: 'POST, PUT & DELETE',
        q: 'Fungsi JSON.stringify() digunakan dalam fetch POST karena...',
        opts: [
          'Untuk mengenkripsi data sebelum dikirim',
          'Fetch body harus berupa string atau FormData — JSON.stringify() mengubah objek JS menjadi JSON string',
          'Untuk memformat JSON agar mudah dibaca server',
          'Untuk mengompres data sebelum dikirim'
        ],
        ans: 1,
        exp: 'fetch body tidak bisa menerima objek JavaScript langsung. JSON.stringify({ nama: "Budi" }) mengubahnya menjadi string JSON ({"nama":"Budi"}) yang bisa dikirim sebagai body HTTP.'
      },
      // ── Error Handling Fetch ──
      {
        topic: 'Error Handling Fetch',
        q: 'AbortController dalam fetch API digunakan untuk...',
        opts: [
          'Mengubah method HTTP request',
          'Membatalkan fetch request yang sedang berjalan, misalnya saat timeout atau user navigasi ke halaman lain',
          'Mengamankan request dari CSRF',
          'Mengkompresi request body'
        ],
        ans: 1,
        exp: 'AbortController.abort() membatalkan fetch yang sedang berjalan. Berguna untuk timeout (batalkan jika > 10 detik), atau saat komponen React di-unmount agar tidak update state yang sudah tidak ada.'
      },
      {
        topic: 'Error Handling Fetch',
        q: 'Pola try-catch yang benar untuk menangani error fetch adalah...',
        opts: [
          'Tidak perlu try-catch karena fetch otomatis menangani error',
          'try { await fetch() } catch(err) { } — menangkap network error dan error yang di-throw dari pengecekan response.ok',
          'fetch().catch() cukup tanpa try-catch',
          'Error fetch hanya bisa ditangani dengan .then().then().catch()'
        ],
        ans: 1,
        exp: 'try-catch dengan async/await adalah cara terbersih. throw new Error() saat !response.ok memastikan error HTTP juga tertangkap. catch() menangkap network error DAN error yang kita throw manual.'
      },
      // ── Headers & Autentikasi ──
      {
        topic: 'Headers & Autentikasi',
        q: 'Format yang benar untuk mengirim JWT Bearer token di header Authorization adalah...',
        opts: [
          'Authorization: JWT <token>',
          'Authorization: Bearer <token>',
          'Authorization: Token <token>',
          'Auth-Token: <token>'
        ],
        ans: 1,
        exp: 'Format standar: Authorization: Bearer <token>. "Bearer" menunjukkan jenis autentikasi token. Server akan membaca, memverifikasi, dan mengekstrak informasi user dari JWT.'
      },
      {
        topic: 'Headers & Autentikasi',
        q: 'Mengapa tidak disarankan menyimpan JWT token di localStorage untuk aplikasi produksi?',
        opts: [
          'localStorage terlalu lambat',
          'localStorage rentan terhadap XSS — script berbahaya bisa membaca dan mencuri token',
          'localStorage tidak mendukung string panjang',
          'Token di localStorage otomatis kadaluarsa'
        ],
        ans: 1,
        exp: 'localStorage dapat diakses oleh JavaScript apapun di halaman — termasuk script XSS. Alternatif lebih aman: httpOnly cookie yang tidak bisa diakses JavaScript sama sekali.'
      },
      // ── CORS ──
      {
        topic: 'CORS',
        q: 'CORS error terjadi karena...',
        opts: [
          'Kode JavaScript memiliki syntax error',
          'Browser memblokir request ke origin berbeda kecuali server mengizinkan via header CORS',
          'Koneksi internet terlalu lambat',
          'Server sedang down'
        ],
        ans: 1,
        exp: 'CORS (Cross-Origin Resource Sharing) adalah kebijakan keamanan browser. Request dari localhost:3000 ke api.example.com diblokir secara default. Server harus menambahkan header Access-Control-Allow-Origin.'
      },
      {
        topic: 'CORS',
        q: 'CORS error di browser TIDAK terjadi saat...',
        opts: [
          'Fetch dari localhost ke API berbeda domain',
          'Request dari server Node.js ke API lain (server-to-server tidak ada CORS)',
          'Form submit ke domain berbeda',
          'XMLHttpRequest ke subdomain berbeda'
        ],
        ans: 1,
        exp: 'CORS hanya diberlakukan oleh browser, bukan oleh server. Request dari Node.js, Python, atau bahasa server lain ke API manapun tidak ada CORS. Jika butuh bypass CORS di dev, gunakan proxy.'
      },
      // ── Async Patterns ──
      {
        topic: 'Async Patterns',
        q: 'Apa keuntungan menggunakan Promise.all() dibanding await fetch() satu per satu secara berurutan?',
        opts: [
          'Promise.all() lebih mudah dibaca',
          'Semua request berjalan paralel sehingga total waktu = request terlama, bukan jumlah semua waktu',
          'Promise.all() otomatis menangani error',
          'Promise.all() membuat request lebih aman'
        ],
        ans: 1,
        exp: 'Sequential: 200ms + 300ms = 500ms. Promise.all paralel: max(200ms, 300ms) = 300ms. 40% lebih cepat. Gunakan saat request tidak bergantung satu sama lain.'
      },
      {
        topic: 'Async Patterns',
        q: 'Perbedaan Promise.all() dan Promise.allSettled() adalah...',
        opts: [
          'Tidak ada perbedaan',
          'Promise.all() reject jika ada satu request gagal; Promise.allSettled() menunggu semua selesai meski ada yang gagal',
          'Promise.allSettled() lebih cepat dari Promise.all()',
          'Promise.all() hanya untuk fetch, allSettled() untuk semua Promise'
        ],
        ans: 1,
        exp: 'Promise.all(): satu gagal = semua reject (fail-fast). Promise.allSettled(): tunggu semua selesai, hasilnya array dengan status "fulfilled" atau "rejected" per item. Pilih sesuai kebutuhan.'
      }
    ]
  },

  // ══════════════════════════════
  // DEPLOYMENT & HOSTING — 12 soal
  // 6 step × 2 = 12 soal
  // ══════════════════════════════
  deployment: {
    name: 'Deployment & Hosting', color: '#00ff88', icon: 'DEV',
    badge: 'badge-green', level: 'Menengah', totalQ: 12,
    questions: [
      // ── Static Hosting ──
      {
        topic: 'Static Hosting',
        q: 'Apa yang dimaksud dengan "static hosting" untuk website?',
        opts: [
          'Hosting yang tidak pernah berubah tampilannya',
          'Hosting yang melayani file HTML, CSS, JS langsung tanpa pemrosesan server-side',
          'Hosting yang hanya mendukung satu halaman',
          'Hosting tanpa SSL'
        ],
        ans: 1,
        exp: 'Static hosting melayani file statis (HTML/CSS/JS) langsung ke browser tanpa perlu server-side processing. Cocok untuk website yang tidak butuh database atau backend. Vercel, Netlify, GitHub Pages adalah contohnya.'
      },
      {
        topic: 'Static Hosting',
        q: 'Keuntungan utama deploy ke Vercel atau Netlify dibanding VPS adalah...',
        opts: [
          'Lebih murah untuk traffic tinggi',
          'Zero-config deployment, HTTPS otomatis, CDN global, dan preview URL per branch/PR',
          'Mendukung semua bahasa pemrograman',
          'Bisa menjalankan database'
        ],
        ans: 1,
        exp: 'Platform seperti Vercel/Netlify menyederhanakan deployment: push ke GitHub = auto-deploy, HTTPS gratis otomatis, CDN global untuk performa, dan preview URL untuk setiap PR review.'
      },
      // ── Domain & DNS ──
      {
        topic: 'Domain & DNS',
        q: 'DNS Record jenis A digunakan untuk...',
        opts: [
          'Mengatur email server domain',
          'Menghubungkan nama domain ke alamat IP server (IPv4)',
          'Membuat alias domain ke domain lain',
          'Menyimpan informasi teks untuk verifikasi'
        ],
        ans: 1,
        exp: 'A Record (Address Record) memetakan domain seperti example.com ke alamat IP server seperti 192.0.2.1. Browser menggunakan A record untuk mengetahui server mana yang harus dihubungi.'
      },
      {
        topic: 'Domain & DNS',
        q: 'Mengapa perubahan DNS memerlukan waktu hingga 48 jam untuk berlaku di seluruh dunia?',
        opts: [
          'Karena server DNS sangat lambat',
          'DNS propagation — ribuan server DNS di seluruh dunia perlu memperbarui cache mereka masing-masing',
          'Karena domain registrar perlu verifikasi manual',
          'Karena SSL perlu diregenerasi ulang'
        ],
        ans: 1,
        exp: 'DNS adalah sistem terdistribusi — ada ribuan DNS resolver di seluruh dunia yang cache record DNS. Saat kamu ubah record, setiap resolver perlu memperbarui cache sesuai TTL (Time To Live) masing-masing.'
      },
      // ── HTTPS & SSL ──
      {
        topic: 'HTTPS & SSL',
        q: 'Lets Encrypt menyediakan sertifikat SSL yang...',
        opts: [
          'Berbayar dan berlaku seumur hidup',
          'Gratis, otomatis, dan berlaku 90 hari dengan auto-renewal via Certbot',
          'Hanya untuk domain berbayar',
          'Hanya mendukung satu subdomain'
        ],
        ans: 1,
        exp: 'Lets Encrypt menyediakan SSL gratis dan otomatis. Sertifikat berlaku 90 hari, diperbarui otomatis oleh Certbot via systemd timer. Tidak perlu konfigurasi manual setelah setup awal.'
      },
      {
        topic: 'HTTPS & SSL',
        q: 'Header HSTS (Strict-Transport-Security) berfungsi untuk...',
        opts: [
          'Mengaktifkan kompresi Gzip',
          'Memaksa browser selalu menggunakan HTTPS untuk domain tersebut selama periode max-age',
          'Mengatur cache browser',
          'Membatasi ukuran cookie'
        ],
        ans: 1,
        exp: 'HSTS memberitahu browser: gunakan HTTPS selalu untuk domain ini selama max-age detik. Melindungi dari SSL stripping attack. Browser menolak koneksi HTTP bahkan sebelum server merespons.'
      },
      // ── CI/CD Pipeline ──
      {
        topic: 'CI/CD Pipeline',
        q: 'Apa kepanjangan CI/CD dan apa yang diotomasi?',
        opts: [
          'Code Integration/Code Deployment — mengotomasi penulisan kode',
          'Continuous Integration/Continuous Deployment — mengotomasi testing dan deployment setiap ada perubahan kode',
          'Computer Interface/Computer Design — mengotomasi desain UI',
          'Code Inspection/Code Delivery — mengotomasi code review'
        ],
        ans: 1,
        exp: 'CI: otomasi testing dan build setiap push (pastikan kode tidak rusak). CD: otomasi deployment ke server setelah CI sukses. Hasilnya: setiap push ke main = otomatis test + deploy ke production.'
      },
      {
        topic: 'CI/CD Pipeline',
        q: 'Di GitHub Actions, secrets digunakan untuk...',
        opts: [
          'Menyembunyikan file konfigurasi dari repository',
          'Menyimpan API key dan token sensitif yang dibutuhkan workflow tanpa terekspos di kode',
          'Mengenkripsi seluruh repository',
          'Membuat branch yang tidak bisa dilihat orang lain'
        ],
        ans: 1,
        exp: 'GitHub Secrets menyimpan nilai sensitif (API key, deploy token, password) secara terenkripsi. Diakses via ${{ secrets.NAMA_SECRET }} di workflow. Tidak terlihat di log meskipun di-print.'
      },
      // ── Environment Variables ──
      {
        topic: 'Environment Variables',
        q: 'Mengapa konfigurasi seperti API URL berbeda antara development dan production sebaiknya disimpan sebagai environment variable?',
        opts: [
          'Agar kode lebih panjang dan mudah dibaca',
          'Agar satu codebase bisa berjalan di berbagai environment tanpa mengubah kode — hanya env var yang berbeda',
          'Karena environment variable lebih cepat dari hardcode',
          'Agar tidak perlu membuat file konfigurasi'
        ],
        ans: 1,
        exp: 'Satu codebase, banyak environment: dev pakai localhost:8000, staging pakai staging-api.com, prod pakai api.com. Cukup set env var berbeda per environment tanpa ubah kode satu baris pun.'
      },
      {
        topic: 'Environment Variables',
        q: 'Di Vite, prefix apa yang wajib ada agar environment variable bisa diakses di kode browser/frontend?',
        opts: [
          'PUBLIC_',
          'NEXT_PUBLIC_',
          'VITE_',
          'CLIENT_'
        ],
        ans: 2,
        exp: 'Vite hanya mengekspos env var dengan prefix VITE_ ke browser via import.meta.env. Ini mencegah secret server-side (tanpa VITE_) terekspos ke client secara tidak sengaja.'
      },
      // ── VPS & Nginx ──
      {
        topic: 'VPS & Nginx',
        q: 'Apa peran Nginx sebagai "reverse proxy" di depan aplikasi Node.js?',
        opts: [
          'Menggantikan Node.js sepenuhnya',
          'Menerima request dari internet dan meneruskannya ke aplikasi Node.js di port lokal, serta menangani SSL dan static files',
          'Mengompres kode Node.js agar lebih cepat',
          'Menggantikan kebutuhan database'
        ],
        ans: 1,
        exp: 'Nginx sebagai reverse proxy: menerima request port 80/443 dari internet, terminasi SSL, lalu forward ke Node.js di localhost:3000. Node.js tidak perlu akses langsung ke internet. Nginx lebih efisien untuk static files dan koneksi banyak.'
      },
      {
        topic: 'VPS & Nginx',
        q: 'PM2 digunakan dalam deployment Node.js untuk...',
        opts: [
          'Menginstall dependensi npm secara otomatis',
          'Mengelola proses Node.js: otomatis restart jika crash, jalankan di background, dan auto-start saat server reboot',
          'Mengoptimasi performa JavaScript',
          'Menggantikan package.json'
        ],
        ans: 1,
        exp: 'PM2 adalah production process manager. pm2 start app.js — jalankan di background. pm2 startup — daftar ke systemd agar auto-start saat reboot. pm2 restart app — restart tanpa downtime.'
      }
    ]
  },
};

// ── Progress Cards Config (semua modul) ─────────
const ALL_MODULES_PROGRESS = [
  { id: 'html',        name: 'HTML Fundamentals',         icon: 'HTML', bg: 'rgba(255,107,53,0.12)',  color: '#ff6b35', bar: '#ff6b35',  quizKey: 'html' },
  { id: 'css',         name: 'CSS Styling & Layout',      icon: 'CSS',  bg: 'rgba(0,212,255,0.12)',   color: '#0077cc', bar: '#00d4ff',  quizKey: 'css'  },
  { id: 'js',          name: 'JavaScript Essentials',     icon: 'JS',   bg: 'rgba(255,214,10,0.12)',  color: '#d4900a', bar: '#ffd60a',  quizKey: 'js'   },
  { id: 'responsive',  name: 'Responsive Web Design',     icon: 'RWD',  bg: 'rgba(0,212,255,0.12)',   color: '#0077cc', bar: '#00d4ff',  quizKey: 'responsive' },
  { id: 'php',         name: 'PHP Backend Development',   icon: 'PHP',  bg: 'rgba(168,85,247,0.12)',  color: '#a855f7', bar: '#a855f7',  quizKey: 'php'  },
  { id: 'mysql',       name: 'MySQL & Database',          icon: 'SQL',  bg: 'rgba(255,107,53,0.12)',  color: '#ff6b35', bar: '#ff6b35',  quizKey: 'mysql'},
  { id: 'git',         name: 'Git & GitHub',              icon: 'GIT',  bg: 'rgba(255,107,53,0.12)',  color: '#d4562a', bar: '#ff6b35',  quizKey: 'git'  },
  { id: 'api',         name: 'REST API & Fetch',          icon: 'API',  bg: 'rgba(0,212,255,0.12)',   color: '#0077cc', bar: '#00d4ff',  quizKey: 'api'  },
  { id: 'deployment',  name: 'Deployment & Hosting',      icon: 'DEV',  bg: 'rgba(0,255,136,0.12)',   color: '#00904d', bar: '#00ff88',  quizKey: 'deployment' },
  { id: 'performance', name: 'Web Performance',           icon: 'PERF', bg: 'rgba(255,214,10,0.12)',  color: '#d4900a', bar: '#ffd60a',  quizKey: 'performance' },
  { id: 'cli',         name: 'Command Line & Terminal',   icon: 'CLI',  bg: 'rgba(0,255,136,0.12)',   color: '#00904d', bar: '#00ff88',  quizKey: 'cli'  },
  { id: 'security',    name: 'Web Security Basics',       icon: 'SEC',  bg: 'rgba(244,114,182,0.12)', color: '#db2777', bar: '#f472b6',  quizKey: 'security' },
];

// ── Quiz State ────────────────────────────────
const QuizState = {
  track: null, questions: [], current: 0,
  score: 0, wrong: 0, answered: false,
  timer: null, timeLeft: 20,
  startTime: null, totalTime: 0,
  wrongAnswers: [], // [{qIndex, q, userAns, correctAns, timedOut}]

  reset(trackKey) {
    const data = QUIZ_DATA[trackKey];
    // Shuffle dan ambil 16 soal
    const shuffled = [...data.questions]
      .sort(() => Math.random() - 0.5)
      .map(q => {
        // Buat pasangan [teks opsi, apakah ini jawaban benar]
        const pairs = q.opts.map((opt, i) => ({ opt, correct: i === q.ans }));
        // Acak urutan opsi
        pairs.sort(() => Math.random() - 0.5);
        return {
          ...q,
          opts: pairs.map(p => p.opt),
          ans:  pairs.findIndex(p => p.correct)
        };
      });
    this.track       = trackKey;
    this.questions   = shuffled;
    this.current     = 0;
    this.score       = 0;
    this.wrong       = 0;
    this.answered    = false;
    this.startTime   = Date.now();
    this.totalTime   = 0;
    this.wrongAnswers = [];
  }
};

// ── DOM Helper ────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ── Track Cards (inject ke HTML) ─────────────
const TrackCards = {
  init() {
    const grid = document.getElementById('track-grid');
    if (!grid) return;

    const tracks = [
      { key: 'html',  cls: 'html-track',  label: 'HTML Fundamentals',       desc: 'Struktur web, elemen semantik, form, dan HTML5.',              badge: 'badge-orange', level: 'Pemula'   },
      { key: 'css',   cls: 'css-track',   label: 'CSS Styling & Layout',    desc: 'Selektor, box model, Flexbox, Grid, dan responsivitas.',        badge: 'badge-cyan',   level: 'Pemula'   },
      { key: 'js',    cls: 'js-track',    label: 'JavaScript Essentials',   desc: 'Variabel, fungsi, DOM, async, ES6+, dan module.',               badge: 'badge-yellow', level: 'Menengah' },
      { key: 'php',   cls: 'php-track',   label: 'PHP Backend Development', desc: 'Sintaks PHP, OOP, form handling, session, dan PDO.',            badge: 'badge-purple', level: 'Menengah' },
      { key: 'mysql', cls: 'mysql-track', label: 'MySQL & Database',        desc: 'DDL, DML, JOIN, agregasi, index, relasi, normalisasi.',         badge: 'badge-orange', level: 'Menengah' },
      { key: 'git',         cls: 'git-track',         label: 'Git & GitHub',            desc: 'Commit, branching, merge, remote, pull request, GitHub Flow.', badge: 'badge-orange', level: 'Pemula'   },
      { key: 'performance', cls: 'performance-track', label: 'Web Performance',          desc: 'Core Web Vitals, Lighthouse, lazy loading, caching, CRP.',      badge: 'badge-yellow', level: 'Lanjutan' },
      { key: 'cli',         cls: 'cli-track',         label: 'Command Line & Terminal',  desc: 'Navigasi CLI, npm, env vars, shell script, SSH, productivity.',  badge: 'badge-green',  level: 'Pemula'   },
      { key: 'security',    cls: 'security-track',    label: 'Web Security Basics',      desc: 'OWASP, XSS, CSRF, SQL Injection, HTTPS, auth, CSP.',            badge: 'badge-pink',   level: 'Lanjutan' },
      { key: 'responsive',  cls: 'rwd-track',         label: 'Responsive Web Design',    desc: 'Viewport, media queries, mobile-first, fluid typography, images.', badge: 'badge-cyan',   level: 'Pemula'   },
      { key: 'api',         cls: 'api-track',         label: 'REST API & Fetch',         desc: 'HTTP, REST, Fetch, async/await, error handling, CORS, auth.',      badge: 'badge-green',  level: 'Menengah' },
      { key: 'deployment',  cls: 'dep-track',         label: 'Deployment & Hosting',     desc: 'Static hosting, domain, HTTPS, CI/CD, env vars, VPS, Nginx.',     badge: 'badge-green',  level: 'Menengah' },
    ];

    grid.innerHTML = tracks.map(t => {
      const q = QUIZ_DATA[t.key];
      return `
        <div class="card track-card ${t.cls} reveal" data-track="${t.key}" role="button" tabindex="0" aria-pressed="false">
          <div class="track-header">
            <div class="track-icon">${q.icon}</div>
            <div class="track-check" aria-hidden="true">✓</div>
          </div>
          <h3 class="track-name">${t.label}</h3>
          <p class="track-desc">${t.desc}</p>
          <div class="track-meta">
            <span>📝 ${q.totalQ} Soal</span>
            <span>⏱ 20 detik/soal</span>
            <span class="badge ${t.badge}" style="font-size:0.7rem">${t.level}</span>
          </div>
        </div>`;
    }).join('');

    // Event listeners
    $$('.track-card').forEach(card => {
      card.addEventListener('click',    () => TrackSelector.select(card));
      card.addEventListener('keypress', e => { if (e.key === 'Enter' || e.key === ' ') TrackSelector.select(card); });
    });
  }
};

// ── Track Selector ────────────────────────────
const TrackSelector = {
  selected: null,

  init() {
    const startBtn = $('btn-start-quiz');
    if (startBtn) startBtn.addEventListener('click', () => this.start());
  },

  select(card) {
    $$('.track-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    this.selected = card.getAttribute('data-track');

    const data = QUIZ_DATA[this.selected];
    const info = $('selected-track-info');
    if (info && data) info.innerHTML = `<strong>${data.name} — Siap Dimulai!</strong>`;

    const btn = $('btn-start-quiz');
    if (btn) {
      btn.disabled = false;
      btn.classList.replace('btn-ghost', 'btn-primary');
    }
  },

  start() {
    if (!this.selected) return;
    QuizState.reset(this.selected);
    QuizModal.open();
    QuizEngine.loadQuestion();
  }
};

// ── Quiz Modal ────────────────────────────────
const QuizModal = {
  open() {
    const overlay = $('quiz-modal-overlay');
    if (overlay) { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    $('quiz-modal-question').style.display = 'block';
    $('quiz-modal-score').style.display    = 'none';
    $('quiz-modal-footer').style.display   = 'flex';
  },
  close() {
    QuizEngine.clearTimer();
    const overlay = $('quiz-modal-overlay');
    if (overlay) { overlay.classList.remove('open'); document.body.style.overflow = ''; }
  },
  showScore() {
    $('quiz-modal-question').style.display = 'none';
    $('quiz-modal-score').style.display    = 'block';
    $('quiz-modal-footer').style.display   = 'none';
  }
};

// ── Quiz Engine ───────────────────────────────
const QuizEngine = {

  loadQuestion() {
    const q = QuizState.questions[QuizState.current];
    if (!q) return;

    QuizState.answered = false;
    this.clearTimer();

    // Header modal
    const trackData = QUIZ_DATA[QuizState.track];
    const badge = $('quiz-track-badge-label');
    const title = $('quiz-modal-title');
    if (badge) badge.textContent = trackData.icon;
    if (title) title.textContent = trackData.name;

    // Counter
    const cur = $('q-current'), tot = $('q-total');
    if (cur) cur.textContent = QuizState.current + 1;
    if (tot) tot.textContent = QuizState.questions.length;

    // Progress bar
    // const pct = ((QuizState.current+1) / QuizState.questions.length) * 100;
    // const bar = $('quiz-progress-bar'), lbl = $('progress-label');
    // if (bar) bar.style.width = pct + '%';
    // if (lbl) lbl.textContent = Math.round(pct) + '%';

    // Question meta
    const qText = $('question-text'), qNum = $('q-num-badge'), qDiff = $('q-difficulty');
    if (qText) qText.textContent = q.q;
    if (qNum)  qNum.textContent  = `Q${QuizState.current + 1}`;
    if (qDiff) qDiff.textContent = this.getDifficulty(QuizState.current);

    // Topic badge
    if (q.topic) {
      let topicEl = document.getElementById('q-topic-badge');
      if (!topicEl) {
        topicEl = document.createElement('span');
        topicEl.id = 'q-topic-badge';
        topicEl.className = 'badge badge-purple q-topic-badge';
        qDiff?.after(topicEl);
      }
      topicEl.textContent = '📌 ' + q.topic;
    }

    // Options
    const grid = $('options-grid');
    if (grid) {
      grid.innerHTML = q.opts.map((opt, i) => `
        <button class="option-btn" data-index="${i}">
          <span class="option-label">${String.fromCharCode(65 + i)}</span>
          <span class="option-text">${this.escapeHtml(opt)}</span>
        </button>`).join('');

      grid.querySelectorAll('.option-btn').forEach((btn, i) => {
        btn.addEventListener('click', () => this.answer(i));
      });
    }

    // Reset feedback & next btn
    const fb = $('answer-feedback');
    if (fb) { fb.className = 'answer-feedback'; fb.style.display = 'none'; }
    const next = $('btn-next');
    if (next) next.style.display = 'none';

    // Live score
    this.updateLiveScore();

    this.startTimer();
  },

  getDifficulty(index) {
    const total = QuizState.questions.length;
    if (index < total / 3)       return '⭐ Mudah';
    if (index < (total * 2) / 3) return '⭐⭐ Menengah';
    return '⭐⭐⭐ Susah';
  },

  startTimer() {
    QuizState.timeLeft = 20;
    this.updateTimerDisplay(20);
    QuizState.timer = setInterval(() => {
      QuizState.timeLeft--;
      this.updateTimerDisplay(QuizState.timeLeft);
      if (QuizState.timeLeft <= 0) { this.clearTimer(); if (!QuizState.answered) this.timeUp(); }
    }, 1000);
  },

  updateTimerDisplay(t) {
    const el = $('timer-display');
    if (!el) return;
    el.textContent = t + 's';
    el.className = 'timer-display' + (t <= 5 ? ' danger' : t <= 10 ? ' warning' : '');
  },

  clearTimer() {
    if (QuizState.timer) { clearInterval(QuizState.timer); QuizState.timer = null; }
  },

  answer(idx) {
    if (QuizState.answered) return;
    QuizState.answered = true;
    this.clearTimer();

    const q = QuizState.questions[QuizState.current];
    const ok = idx === q.ans;
    if (ok) QuizState.score++; else {
      QuizState.wrong++;
      QuizState.wrongAnswers.push({
        qNum: QuizState.current + 1,
        q: q.q, topic: q.topic || '',
        opts: q.opts, userAns: idx,
        correctAns: q.ans, exp: q.exp,
        timedOut: false
      });
    }

    $$('.option-btn').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.ans) btn.classList.add('correct');
      if (i === idx && !ok) btn.classList.add('incorrect');
    });

    const fb = $('answer-feedback');
    if (fb) {
      fb.className = `answer-feedback show ${ok ? 'ok' : 'wrong'}`;
      fb.style.display = 'flex';
      const icon  = $('feedback-icon'),  title = $('feedback-title'), text = $('feedback-text');
      if (icon)  icon.textContent  = ok ? '✅' : '❌';
      if (title) title.textContent = ok ? 'Benar!' : 'Kurang tepat!';
      if (text)  text.textContent  = q.exp;
    }

    const next = $('btn-next');
    if (next) next.style.display = 'inline-flex';

    this.updateLiveScore();
    this.updateProgressBar();
  },

  timeUp() {
    QuizState.answered = true;
    QuizState.wrong++;
    const q = QuizState.questions[QuizState.current];
    QuizState.wrongAnswers.push({
      qNum: QuizState.current + 1,
      q: q.q, topic: q.topic || '',
      opts: q.opts, userAns: -1,
      correctAns: q.ans, exp: q.exp,
      timedOut: true
    });

    $$('.option-btn').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.ans) btn.classList.add('correct');
    });

    const fb = $('answer-feedback');
    if (fb) {
      fb.className = 'answer-feedback show wrong';
      fb.style.display = 'flex';
      const icon  = $('feedback-icon'),  title = $('feedback-title'), text = $('feedback-text');
      if (icon)  icon.textContent  = '⏰';
      if (title) title.textContent = 'Waktu habis!';
      if (text)  text.textContent  = `Jawaban benar: ${q.opts[q.ans]}. ${q.exp}`;
    }

    const next = $('btn-next');
    if (next) next.style.display = 'inline-flex';
    this.updateLiveScore();
    this.updateProgressBar()
  },

  next() {
    if (!QuizState.answered) return;
    QuizState.current++;
    if (QuizState.current >= QuizState.questions.length) this.showScore();
    else this.loadQuestion();
  },

  updateProgressBar() {
    const answered = QuizState.current + 1;
    const total    = QuizState.questions.length;
    const pct      = Math.round((answered / total) * 100);
    const bar      = $('quiz-progress-bar'), lbl = $('progress-label');
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = pct + '%';
  },

  showScore() {
    this.clearTimer();
    QuizState.totalTime = Math.round((Date.now() - QuizState.startTime) / 1000);

    const total = QuizState.questions.length;
    const pct   = Math.round((QuizState.score / total) * 100);

    let emoji, sub;
    if (pct >= 90)      { emoji = '🏆'; sub = 'Luar biasa! Kamu master-nya!'; }
    else if (pct >= 70) { emoji = '🎉'; sub = 'Bagus sekali! Terus tingkatkan!'; }
    else if (pct >= 50) { emoji = '💪'; sub = 'Lumayan! Masih ada ruang berkembang.'; }
    else                { emoji = '📚'; sub = 'Jangan menyerah, terus belajar!'; }

    const set = (id, val) => { const el = $(id); if (el) el.textContent = val; };
    set('score-emoji',    emoji);
    set('score-subtitle', sub);
    set('score-correct',  QuizState.score);
    set('score-wrong',    QuizState.wrong);
    set('score-time',     QuizState.totalTime + 's');
    set('score-message',  `${QuizState.score}/${total} soal benar · ${pct}%`);

    const scorePct = $('score-pct'), scoreCircle = $('score-circle');
    if (scorePct && scoreCircle) {
      scorePct.textContent = '0%';
      let cur = 0;
      const iv = setInterval(() => {
        cur += 2;
        if (cur > pct) { cur = pct; clearInterval(iv); }
        scorePct.textContent = cur + '%';
        scoreCircle.style.setProperty('--pct', `${cur}%`);
      }, 16);
    }

    this.saveResult(pct);
    QuizModal.showScore();
    QuizProgressSummary.refresh();
    // Cek badge baru setelah hasil quiz tersimpan
    if (typeof BadgeNotifier !== 'undefined') BadgeNotifier.check('quiz');
    // Render breakdown soal yang salah
    this.renderBreakdown();
  },

  renderBreakdown() {
    const reviewEl  = $('score-review');
    const listEl    = $('score-review-list');
    const subEl     = $('score-review-sub');
    if (!reviewEl || !listEl) return;

    const wrongs = QuizState.wrongAnswers;
    if (wrongs.length === 0) {
      reviewEl.style.display = 'none';
      return;
    }

    reviewEl.style.display = 'block';
    if (subEl) subEl.textContent = `${wrongs.length} soal perlu diulang`;

    listEl.innerHTML = wrongs.map((item, i) => {
      const escape = s => s.replace(/[&<>"']/g, c =>
        ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c])
      );
      const userLabel = item.timedOut
        ? '<span class="review-ans-tag timeout">⏰ Timeout</span>'
        : `<span class="review-ans-tag wrong-ans">✗ ${escape(item.opts[item.userAns])}</span>`;

      const optsList = item.opts.map((opt, oi) => `
        <div class="review-opt ${oi === item.correctAns ? 'correct' : (oi === item.userAns && !item.timedOut ? 'wrong' : '')}">
          <span class="review-opt-label">${String.fromCharCode(65 + oi)}</span>
          <span>${escape(opt)}</span>
          ${oi === item.correctAns ? '<span class="review-opt-check">✓</span>' : ''}
        </div>`).join('');

      return `
        <div class="review-item">
          <div class="review-item-header">
            <span class="review-q-num">Q${item.qNum}</span>
            ${item.topic ? `<span class="review-topic">📌 ${escape(item.topic)}</span>` : ''}
            ${userLabel}
          </div>
          <div class="review-q-text">${escape(item.q)}</div>
          <div class="review-opts">${optsList}</div>
          <div class="review-explanation">
            <span class="review-exp-label">💡 Penjelasan</span>
            <p>${escape(item.exp)}</p>
          </div>
        </div>`;
    }).join('');
  },

  saveResult(pct) {
    const history = Store.get('quiz_history', []);
    history.unshift({
      track: QuizState.track, score: QuizState.score,
      total: QuizState.questions.length, pct,
      time: QuizState.totalTime, date: new Date().toLocaleDateString('id-ID')
    });
    Store.set('quiz_history', history.slice(0, 20));

    const progress = Store.get('module_progress', {});
    if (pct > (progress[QuizState.track] || 0)) {
      progress[QuizState.track] = pct;
      Store.set('module_progress', progress);
    }
  },

  updateLiveScore() {
    const lc = $('live-correct'), lw = $('live-wrong');
    if (lc) lc.textContent = QuizState.score;
    if (lw) lw.textContent = QuizState.wrong;
  },

  restart() {
    QuizModal.close();
    $$('.track-card').forEach(c => c.classList.remove('selected'));
    TrackSelector.selected = null;
    const btn = $('btn-start-quiz');
    if (btn) { btn.disabled = true; btn.classList.replace('btn-primary', 'btn-ghost'); }
    const info = $('selected-track-info');
    if (info) info.innerHTML = '<strong>Pilih track di atas untuk memulai</strong>';
  },

  escapeHtml(str) {
    const map = { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;' };
    return str.replace(/[&<>"']/g, c => map[c]);
  }
};

// ── Quiz Progress Summary (semua modul) ───────
const QuizProgressSummary = {
  init() {
    this.render();
    const resetBtn = $('qps-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Reset semua progress quiz?')) {
          Store.set('quiz_history', []);
          Store.set('module_progress', {});
          this.render();
        }
      });
    }
  },

  render() {
    const container = $('qps-tracks');
    if (!container) return;
    const progress = Store.get('module_progress', {});

    container.innerHTML = ALL_MODULES_PROGRESS.map(m => {
      const pct      = progress[m.id] || 0;
      const hasQuiz  = !!m.quizKey;
      const pctLabel = hasQuiz ? (pct > 0 ? pct + '%' : 'Belum dikerjakan') : 'Segera Hadir';
      const barColor = pct > 0 ? m.bar : 'var(--border-bright)';

      return `
        <div class="qps-track ${!hasQuiz ? 'qps-track-locked' : ''}" ${hasQuiz ? `data-track="${m.quizKey}" role="button" tabindex="0" title="Klik untuk mulai quiz"` : 'title="Quiz belum tersedia"'}>
          <div class="qps-track-icon" style="background:${m.bg};color:${m.color}">${m.icon}</div>
          <div class="qps-track-info">
            <div class="qps-track-name">${m.name}</div>
            <div class="qps-track-bar-wrap">
              <div class="qps-track-bar" style="width:${pct}%;background:${barColor}"></div>
            </div>
          </div>
          <span class="qps-track-pct" style="color:${pct > 0 ? m.color : 'var(--text-muted)'}">
            ${!hasQuiz ? '🔒' : ''} ${pctLabel}
          </span>
        </div>`;
    }).join('');

    // Klik card langsung mulai quiz
    container.querySelectorAll('.qps-track[data-track]').forEach(card => {
      card.addEventListener('click', () => {
        const key = card.dataset.track;
        QuizState.reset(key);
        QuizModal.open();
        QuizEngine.loadQuestion();
      });
    });
  },

  refresh() { this.render(); }
};

// ── Init ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  TrackCards.init();
  TrackSelector.init();
  QuizProgressSummary.init();

  // Tombol Lanjut
  const nextBtn = $('btn-next');
  if (nextBtn) nextBtn.addEventListener('click', () => QuizEngine.next());

  // Tombol Ulangi
  const retryBtn = $('btn-retry');
  if (retryBtn) retryBtn.addEventListener('click', () => {
    QuizState.reset(QuizState.track);
    $('quiz-modal-question').style.display = 'block';
    $('quiz-modal-score').style.display    = 'none';
    $('quiz-modal-footer').style.display   = 'flex';
    // Reset breakdown
    const rv = $('score-review');
    if (rv) rv.style.display = 'none';
    QuizEngine.loadQuestion();
  });

  // Tombol Pilih Track Lain
  const restartBtn = $('btn-restart');
  if (restartBtn) restartBtn.addEventListener('click', () => QuizEngine.restart());

  // Tutup modal
  const closeBtn = $('quiz-modal-close');
  if (closeBtn) closeBtn.addEventListener('click', () => QuizModal.close());

  // Tutup modal klik overlay
  const overlay = $('quiz-modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) QuizModal.close();
    });
  }

  // Keyboard: Escape tutup modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') QuizModal.close();
  });

  // IntersectionObserver untuk reveal cards
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); } });
  }, { threshold: 0.05 });
  $$('.reveal').forEach(el => obs.observe(el));
});