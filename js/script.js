/* ============================================
   PASAR BUDAYA NUSANTARA - ADVANCED ES6+ JS
   OOP Architecture, LocalStorage State, & Detailed SVG Vector Particle System
   ============================================ */

/**
 * 1. DATA 7 SENTRA WISATA BELANJA & KOMUNITAS UMKM NYATA (5 WILAYAH NUSANTARA)
 */
const SENTRA_BUDAYA_DATA = [
  {
    id: 'laweyan-solo',
    name: 'Kampung Batik Laweyan, Solo',
    region: 'jawa',
    regionLabel: 'Jawa · Jawa Tengah',
    paguyuban: 'Forum Pengembangan Kampoeng Batik Laweyan (FPKBL)',
    kriya: 'Batik Tulis & Cap Klasik Surakarta',
    alamat: 'Kel. Laweyan, Kec. Laweyan, Kota Surakarta, Jawa Tengah',
    jamBuka: '08.00 – 17.00 WIB',
    iconClass: 'bi-brush-fill',
    image: 'img/galeri1.jpg',
    fallbackImage: 'https://placehold.co/600x400/6b3e26/faf6ef?text=Kampung+Batik+Laweyan',
    badge: 'Sentra Bersejarah',
    deskripsi: 'Kawasan sentra batik tertua di Surakarta dengan arsitektur rumah saudagar Jawa-Eropa serta puluhan showroom pengrajin batik tulis dan cap asli.',
    aktivitas: ['Belanja langsung di showroom pengrajin Laweyan', 'Workshop membatik tulis singkat', 'Tur arsitektur gang bersejarah Laweyan']
  },
  {
    id: 'mulyoharjo-jepara',
    name: 'Sentra Ukir Mulyoharjo, Jepara',
    region: 'jawa',
    regionLabel: 'Jawa · Jawa Tengah',
    paguyuban: 'Paguyuban Pengrajin Ukir Mulyoharjo',
    kriya: 'Seni Ukir, Patung & Relief Kayu Jati',
    alamat: 'Desa Mulyoharjo, Kec. Jepara, Kab. Jepara, Jawa Tengah',
    jamBuka: '08.00 – 16.30 WIB',
    iconClass: 'bi-hammer',
    image: 'img/galeri4.jpg',
    fallbackImage: 'https://placehold.co/600x400/4a2a18/faf6ef?text=Sentra+Ukir+Jepara',
    badge: 'Kriya Ukir Jati',
    deskripsi: 'Pusat pengrajin seni pahat dan relief kayu jati di Jepara yang mewarisi teknik ukir tradisional turun-temurun untuk dekorasi maupun furnitur seni.',
    aktivitas: ['Melihat langsung proses memahat kayu jati', 'Pemesanan relief & patung ukir kustom', 'Konsultasi kriya kayu dengan pengrajin lokal']
  },
  {
    id: 'pasar-ubud-bali',
    name: 'Pasar Seni Ubud, Gianyar',
    region: 'bali-ntt',
    regionLabel: 'Bali & Nusa Tenggara · Bali',
    paguyuban: 'Komunitas Perajin & Pedagang Pasar Seni Ubud',
    kriya: 'Anyaman, Lukisan, Ukiran & Kriya Bali',
    alamat: 'Jl. Raya Ubud No.35, Ubud, Kab. Gianyar, Bali',
    jamBuka: '08.00 – 18.00 WITA',
    iconClass: 'bi-shop-window',
    image: 'img/galeri3.jpg',
    fallbackImage: 'https://placehold.co/600x400/8b2635/faf6ef?text=Pasar+Seni+Ubud',
    badge: 'Ikon Seni Bali',
    deskripsi: 'Pasar seni tradisional di jantung Ubud (berseberangan dengan Puri Saren Agung) yang menghimpun karya anyaman ata, ukiran, dan lukisan seniman Gianyar.',
    aktivitas: ['Belanja tas anyaman ata & kriya tangan Bali', 'Eksplorasi galeri lukisan tradisional Ubud', 'Interaksi budaya di pusat seni Gianyar']
  },
  {
    id: 'prailiu-sumba',
    name: 'Kampung Adat Prailiu, Sumba Timur',
    region: 'bali-ntt',
    regionLabel: 'Bali & Nusa Tenggara · NTT',
    paguyuban: 'Kelompok Tenun Ikat Kampung Adat Prailiu',
    kriya: 'Kain Tenun Ikat Motif Marapu',
    alamat: 'Kel. Prailiu, Kec. Kambera, Waingapu, Sumba Timur, NTT',
    jamBuka: '09.00 – 17.00 WITA',
    iconClass: 'bi-scissors',
    image: 'img/galeri2.jpg',
    fallbackImage: 'https://placehold.co/600x400/7a2323/faf6ef?text=Tenun+Ikat+Prailiu',
    badge: 'Wastra Leluhur',
    deskripsi: 'Kampung adat di Waingapu di mana para mama penenun memproduksi kain tenun ikat Sumba dengan pewarna alami akar mengkudu dan daun nila.',
    aktivitas: ['Menyaksikan proses mengikat & mencelup benang alami', 'Membeli kain tenun ikat langsung dari penenun', 'Mengenal filosofi motif kuda & mamuli Sumba']
  },
  {
    id: 'tuan-kentang-palembang',
    name: 'Kampung Tuan Kentang, Palembang',
    region: 'sumatra',
    regionLabel: 'Sumatra · Sumatra Selatan',
    paguyuban: 'Sentra Pengrajin Songket & Jumputan Tuan Kentang',
    kriya: 'Kain Songket Lepus & Tajung Palembang',
    alamat: 'Kel. Tuan Kentang, Kec. Jakabaring, Kota Palembang, Sumsel',
    jamBuka: '08.30 – 17.00 WIB',
    iconClass: 'bi-gem',
    image: 'img/galeri6.jpg',
    fallbackImage: 'https://placehold.co/600x400/9e1b32/faf6ef?text=Songket+Palembang',
    badge: 'Wastra Sriwijaya',
    deskripsi: 'Sentra pengrajin wastra khas Palembang di tepian Sungai Musi yang melestarikan tenun songket benang emas dan kain jumputan pewarna alam.',
    aktivitas: ['Melihat alat tenun bukan mesin (ATBM) songket', 'Belanja songket lepus, tajung, dan jumputan', 'Wisata edukasi kerajinan tepian Musi']
  },
  {
    id: 'lok-baintan-banjar',
    name: 'Pasar Terapung Lok Baintan, Banjar',
    region: 'kalimantan',
    regionLabel: 'Kalimantan · Kalimantan Selatan',
    paguyuban: 'Komunitas Pedagang Jukung & Kriya Purun Lok Baintan',
    kriya: 'Anyaman Purun, Tanggui & Kain Sasirangan',
    alamat: 'Desa Sungai Pinang, Kec. Sungai Tabuk, Kab. Banjar, Kalsel',
    jamBuka: '05.30 – 09.30 WITA',
    iconClass: 'bi-water',
    image: 'img/galeri6.jpg',
    fallbackImage: 'https://placehold.co/600x400/154c39/faf6ef?text=Pasar+Terapung+Lok+Baintan',
    badge: 'Budaya Sungai Borneo',
    deskripsi: 'Pasar tradisional di atas perahu jukung di Sungai Martapura tempat wisatawan berbelanja kerajinan anyaman purun, topi tanggui, dan hasil bumi lokal.',
    aktivitas: ['Wisata belanja di atas perahu kelotok', 'Membeli anyaman purun & kain sasirangan Banjar', 'Interaksi budaya sungai khas Kalimantan Selatan']
  },
  {
    id: 'kampung-asei-jayapura',
    name: 'Kampung Seni Asei, Danau Sentani',
    region: 'papua',
    regionLabel: 'Papua · Papua',
    paguyuban: 'Kelompok Perajin Lukisan Kulit Kayu Khombow Asei',
    kriya: 'Lukisan Kulit Kayu Khombow & Tas Noken',
    alamat: 'Pulau Asei, Kec. Sentani Timur, Kab. Jayapura, Papua',
    jamBuka: '09.00 – 17.00 WIT',
    iconClass: 'bi-palette2',
    image: 'img/galeri5.jpg',
    fallbackImage: 'https://placehold.co/600x400/3b2314/faf6ef?text=Kampung+Seni+Asei+Sentani',
    badge: 'Kriya Tanah Papua',
    deskripsi: 'Kampung pulau di Danau Sentani yang menjadi pusat pelestarian seni lukis di atas kulit kayu pohon kombouw serta rajutan tas tradisional Noken Papua.',
    aktivitas: ['Menyaksikan pembuatan kanvas dari kulit pohon kombouw', 'Membeli lukisan motif Sentani & Noken asli', 'Wisata perahu menyeberangi Danau Sentani']
  }
];

const GALERI_ITEMS_DATA = [
  {
    title: 'Batik Tulis Laweyan',
    subtitle: 'Wastra · Surakarta, Jawa Tengah',
    img: 'img/galeri1.jpg',
    desc: 'Proses dan hasil batik tulis klasik khas Kampung Batik Laweyan dengan pewarnaan sogan tradisional.'
  },
  {
    title: 'Tenun Ikat Prailiu',
    subtitle: 'Wastra · Sumba Timur, NTT',
    img: 'img/galeri2.jpg',
    desc: 'Kain tenun ikat Sumba Timur bermotif flora-fauna Marapu yang ditenun secara manual oleh kelompok penenun Prailiu.'
  },
  {
    title: 'Ukiran Tradisional Nusantara',
    subtitle: 'Seni Ukir · Bali & Jepara',
    img: 'img/galeri3.jpg',
    desc: 'Detail seni ukir tradisional berornamen flora dan mitologi khas seniman pahat Nusantara.'
  },
  {
    title: 'Wayang Kulit Purwa',
    subtitle: 'Seni Tatah Sungging · Jawa',
    img: 'img/galeri4.jpg',
    desc: 'Kriya tatahan kulit kerbau yang dipadukan dengan seni sungging warna tradisional Jawa.'
  },
  {
    title: 'Keramik & Kriya Lukis Nusantara',
    subtitle: 'Kriya Tradisional · Nusantara & Papua',
    img: 'img/galeri5.jpg',
    desc: 'Kerajinan dekoratif bermotif etnik hasil karya seniman dan pengrajin daerah.'
  },
  {
    title: 'Anyaman Serat Alam & Purun',
    subtitle: 'Kriya Anyam · Nusantara & Kalimantan',
    img: 'img/galeri6.jpg',
    desc: 'Anyaman tangan berbahan bambu, rotan, dan purun ramah lingkungan karya pengrajin desa wisata.'
  }
];

/**
 * 2. ILUSTRASI VEKTOR SVG DETAIL KHAS 5 WILAYAH NUSANTARA
 */
const REGION_SVGS = {
  nusantara: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="46" fill="none" stroke="#c9a227" stroke-width="3" stroke-dasharray="6 4"/>
    <polygon points="60,12 73,47 108,60 73,73 60,108 47,73 12,60 47,47" fill="#c9a227" stroke="#6b3e26" stroke-width="2"/>
    <circle cx="60" cy="60" r="10" fill="#faf6ef"/>
  </svg>`,

  jawaGunungan: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160">
    <path d="M60 6 C35 38, 12 76, 16 112 C18 128, 32 136, 48 136 L72 136 C88 136, 102 128, 104 112 C108 76, 85 38, 60 6 Z" fill="#c9a227" stroke="#5c3419" stroke-width="3"/>
    <path d="M60 18 C42 45, 24 76, 27 106 C29 118, 38 125, 50 125 L70 125 C82 125, 91 118, 93 106 C96 76, 78 45, 60 18 Z" fill="none" stroke="#faf6ef" stroke-width="2.2"/>
    <line x1="60" y1="22" x2="60" y2="124" stroke="#5c3419" stroke-width="3"/>
    <circle cx="60" cy="54" r="6" fill="#faf6ef" stroke="#5c3419" stroke-width="2"/>
    <path d="M60 74 C44 66, 36 52, 46 44 C52 40, 58 48, 54 56" fill="none" stroke="#5c3419" stroke-width="2.2"/>
    <path d="M60 74 C76 66, 84 52, 74 44 C68 40, 62 48, 66 56" fill="none" stroke="#5c3419" stroke-width="2.2"/>
    <path d="M60 92 C40 84, 30 72, 40 64" fill="none" stroke="#5c3419" stroke-width="2.2"/>
    <path d="M60 92 C80 84, 90 72, 80 64" fill="none" stroke="#5c3419" stroke-width="2.2"/>
    <polygon points="44,104 60,92 76,104" fill="#5c3419"/>
    <rect x="46" y="104" width="28" height="18" fill="#faf6ef" stroke="#5c3419" stroke-width="2"/>
    <line x1="53" y1="104" x2="53" y2="122" stroke="#5c3419" stroke-width="1.8"/>
    <line x1="60" y1="104" x2="60" y2="122" stroke="#5c3419" stroke-width="1.8"/>
    <line x1="67" y1="104" x2="67" y2="122" stroke="#5c3419" stroke-width="1.8"/>
    <rect x="57" y="136" width="6" height="18" rx="2" fill="#5c3419"/>
  </svg>`,

  jawaKeris: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 170">
    <path d="M45 8 C41 24, 51 34, 43 48 C36 61, 52 72, 42 86 C34 98, 52 108, 38 122 L24 128 L64 126 C53 112, 57 98, 49 86 C59 72, 44 61, 50 48 C57 34, 47 24, 45 8 Z" fill="#4a4a4a" stroke="#1f1510" stroke-width="2"/>
    <path d="M45 14 C43 26, 49 36, 44 48 C39 60, 50 72, 43 86 C37 98, 48 110, 42 124" fill="none" stroke="#d8d8d8" stroke-width="1.5" stroke-dasharray="3 2"/>
    <ellipse cx="44" cy="129" rx="10" ry="3.5" fill="#c9a227" stroke="#5c3419" stroke-width="1.5"/>
    <path d="M38 132 L50 132 L52 152 C53 159, 46 164, 39 161 C34 159, 35 152, 37 146 Z" fill="#6b3e26" stroke="#2a180e" stroke-width="2"/>
  </svg>`,

  baliBarong: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <path d="M22 86 C12 72, 18 54, 34 58 C24 44, 34 26, 52 36 C50 18, 66 12, 74 26 C80 12, 86 12, 86 26 C94 12, 110 18, 108 36 C126 26, 136 44, 126 58 C142 54, 148 72, 138 86 Z" fill="#d97706" stroke="#1f1510" stroke-width="2.5"/>
    <path d="M34 72 C34 40, 56 24, 80 18 C104 24, 126 40, 126 72 Z" fill="#f59e0b" stroke="#1f1510" stroke-width="2.5"/>
    <polygon points="80,16 66,42 94,42" fill="#ffffff" stroke="#1f1510" stroke-width="2"/>
    <circle cx="80" cy="31" r="6" fill="#d63031" stroke="#1f1510" stroke-width="1.5"/>
    <circle cx="52" cy="48" r="7" fill="#0ea5e9" stroke="#1f1510" stroke-width="1.5"/>
    <circle cx="108" cy="48" r="7" fill="#0ea5e9" stroke="#1f1510" stroke-width="1.5"/>
    <path d="M40 66 Q80 54 120 66 L116 76 Q80 65 44 76 Z" fill="#ffffff" stroke="#1f1510" stroke-width="2"/>
    <path d="M24 84 Q14 102 32 114 L42 98 Z" fill="#4b5563" stroke="#1f1510" stroke-width="2"/>
    <path d="M136 84 Q146 102 128 114 L118 98 Z" fill="#4b5563" stroke="#1f1510" stroke-width="2"/>
    <path d="M38 74 C32 98, 42 132, 80 138 C118 132, 128 98, 122 74 Q80 66 38 74 Z" fill="#dc2626" stroke="#1f1510" stroke-width="2.8"/>
    <path d="M42 82 Q60 66 76 82" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 82 Q100 66 84 82" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="90" r="12" fill="#ffffff" stroke="#1f1510" stroke-width="2.2"/>
    <circle cx="60" cy="90" r="7" fill="#f59e0b"/>
    <circle cx="60" cy="90" r="4.5" fill="#111111"/>
    <circle cx="100" cy="90" r="12" fill="#ffffff" stroke="#1f1510" stroke-width="2.2"/>
    <circle cx="100" cy="90" r="7" fill="#f59e0b"/>
    <circle cx="100" cy="90" r="4.5" fill="#111111"/>
    <ellipse cx="80" cy="100" rx="11" ry="7" fill="#b91c1c" stroke="#1f1510" stroke-width="2"/>
    <circle cx="75" cy="101" r="2.5" fill="#111"/>
    <circle cx="85" cy="101" r="2.5" fill="#111"/>
    <rect x="54" y="112" width="52" height="16" rx="6" fill="#fda4af" stroke="#1f1510" stroke-width="2"/>
    <line x1="54" y1="120" x2="106" y2="120" stroke="#1f1510" stroke-width="2"/>
    <line x1="67" y1="112" x2="67" y2="128" stroke="#1f1510" stroke-width="1.5"/>
    <line x1="80" y1="112" x2="80" y2="128" stroke="#1f1510" stroke-width="1.5"/>
    <line x1="93" y1="112" x2="93" y2="128" stroke="#1f1510" stroke-width="1.5"/>
    <polygon points="56,112 46,129 62,124" fill="#ffffff" stroke="#1f1510" stroke-width="2"/>
    <polygon points="104,112 114,129 98,124" fill="#ffffff" stroke="#1f1510" stroke-width="2"/>
    <path d="M62 136 L80 152 L98 136 Z" fill="#6b7280" stroke="#1f1510" stroke-width="2"/>
  </svg>`,

  sumatraGonjong: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 140">
    <path d="M16 42 Q48 76 80 58 Q112 76 144 42 Q122 86 114 92 L46 92 Q38 86 16 42 Z" fill="#9e1b32" stroke="#d4af37" stroke-width="3"/>
    <path d="M44 36 Q64 68 80 54 Q96 68 116 36 Q102 74 96 82 L64 82 Q58 74 44 36 Z" fill="#d4af37" stroke="#5e0d1b" stroke-width="2"/>
    <rect x="46" y="92" width="68" height="32" rx="3" fill="#5e0d1b" stroke="#d4af37" stroke-width="2.5"/>
    <polygon points="80,96 90,108 80,120 70,108" fill="#d4af37"/>
    <rect x="54" y="100" width="10" height="14" fill="#faf6ef"/>
    <rect x="96" y="100" width="10" height="14" fill="#faf6ef"/>
  </svg>`,

  kalimantanTalawang: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160">
    <polygon points="60,10 96,32 96,128 60,150 24,128 24,32" fill="#154c39" stroke="#d97706" stroke-width="3.5"/>
    <polygon points="60,22 84,38 84,122 60,138 36,122 36,38" fill="none" stroke="#faf6ef" stroke-width="2"/>
    <circle cx="60" cy="80" r="18" fill="#dc2626" stroke="#f59e0b" stroke-width="3"/>
    <circle cx="60" cy="80" r="7" fill="#faf6ef"/>
    <path d="M60 32 L72 52 L60 62 L48 52 Z" fill="#f59e0b"/>
    <path d="M60 128 L72 108 L60 98 L48 108 Z" fill="#f59e0b"/>
  </svg>`,

  papuaTifa: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 160">
    <path d="M84 44 C104 20, 122 24, 114 48 C108 60, 94 56, 84 44 Z" fill="#f59e0b" stroke="#3b2314" stroke-width="2"/>
    <path d="M84 52 C108 38, 124 48, 110 66 C100 74, 90 64, 84 52 Z" fill="#dc2626" stroke="#3b2314" stroke-width="2"/>
    <path d="M36 28 L84 28 L72 80 L86 136 L34 136 L48 80 Z" fill="#5c3419" stroke="#d97706" stroke-width="3"/>
    <ellipse cx="60" cy="28" rx="24" ry="6" fill="#faf6ef" stroke="#3b2314" stroke-width="2"/>
    <polygon points="60,44 72,56 60,68 48,56" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
    <polygon points="60,92 74,106 60,120 46,106" fill="none" stroke="#faf6ef" stroke-width="2.5"/>
    <path d="M38 66 Q24 80 38 94" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
  </svg>`
};

/**
 * 3. KONFIGURASI TEMA & ANIMASI 5 WILAYAH NUSANTARA
 */
const REGION_THEMES = {
  all: {
    motifName: 'Ikon: Nusantara',
    bannerText: '🌏 Menampilkan seluruh 7 sentra kriya kurasi dari 5 wilayah Nusantara',
    contextText: 'Menampilkan seluruh 7 sentra wisata belanja budaya kurasi Nusantara.',
    contextIcon: '🌏',
    svgKeys: ['nusantara'],
    watermarkKey: 'nusantara'
  },
  jawa: {
    motifName: 'Ikon: Gunungan Wayang & Keris Jawa',
    bannerText: '🗡️ Wilayah Jawa — Animasi Gunungan Wayang Emas & Keris Berluk',
    contextText: 'Menampilkan sentra kriya Jawa: Kampung Batik Laweyan (Solo) & Sentra Ukir Mulyoharjo (Jepara).',
    contextIcon: '🗡️',
    svgKeys: ['jawaGunungan', 'jawaKeris'],
    watermarkKey: 'jawaGunungan'
  },
  'bali-ntt': {
    motifName: 'Ikon: Topeng Leak / Barong Bali & Tenun Sumba',
    bannerText: '👹 Bali & Nusa Tenggara — Animasi Topeng Leak / Barong Bali',
    contextText: 'Menampilkan sentra kriya Bali & NTT: Pasar Seni Ubud (Gianyar) & Kampung Adat Prailiu (Sumba Timur).',
    contextIcon: '👹',
    svgKeys: ['baliBarong'],
    watermarkKey: 'baliBarong'
  },
  sumatra: {
    motifName: 'Ikon: Atap Gonjong & Songket Emas',
    bannerText: '🏛️ Wilayah Sumatra — Animasi Rumah Gadang Gonjong & Songket Palembang',
    contextText: 'Menampilkan sentra kriya Sumatra: Kampung Tenun Songket Tuan Kentang (Palembang).',
    contextIcon: '🏛️',
    svgKeys: ['sumatraGonjong'],
    watermarkKey: 'sumatraGonjong'
  },
  kalimantan: {
    motifName: 'Ikon: Perisai Talawang Dayak Borneo',
    bannerText: '🛡️ Wilayah Kalimantan — Animasi Perisai Talawang & Kriya Sungai',
    contextText: 'Menampilkan sentra kriya Kalimantan: Pasar Terapung Lok Baintan (Banjar, Kalimantan Selatan).',
    contextIcon: '🛡️',
    svgKeys: ['kalimantanTalawang'],
    watermarkKey: 'kalimantanTalawang'
  },
  papua: {
    motifName: 'Ikon: Tifa Sentani & Bulu Cenderawasih',
    bannerText: '🥁 Wilayah Papua — Animasi Tifa & Cenderawasih Danau Sentani',
    contextText: 'Menampilkan sentra kriya Papua: Kampung Seni Asei (Danau Sentani, Jayapura).',
    contextIcon: '🥁',
    svgKeys: ['papuaTifa'],
    watermarkKey: 'papuaTifa'
  }
};

/**
 * 4. CLASS PARTIKEL KANVAS BERBASIS VEKTOR SVG DETAIL
 */
class RegionalVectorParticleAnimator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.animFrameId = null;
    this.imageCache = {};
    this.preloadSvgs();
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  preloadSvgs() {
    Object.entries(REGION_SVGS).forEach(([key, svgString]) => {
      const img = new Image();
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
      img.src = encoded;
      this.imageCache[key] = img;
    });
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  trigger(regionKey) {
    if (!this.ctx) return;
    const theme = REGION_THEMES[regionKey] || REGION_THEMES.all;
    this.particles = [];

    const count = 24;
    for (let i = 0; i < count; i++) {
      const svgKey = theme.svgKeys[i % theme.svgKeys.length];
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: -40 - Math.random() * 260,
        vx: (Math.random() - 0.5) * 2.0,
        vy: 1.9 + Math.random() * 2.4,
        size: 38 + Math.random() * 24,
        rotation: (Math.random() - 0.5) * 0.5,
        vRot: (Math.random() - 0.5) * 0.035,
        alpha: 1,
        life: 0,
        maxLife: 135 + Math.random() * 45,
        svgKey
      });
    }

    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    this.animate();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((p) => {
      p.life++;
      p.x += p.vx + Math.sin(p.life * 0.045) * 0.7;
      p.y += p.vy;
      p.rotation += p.vRot;

      if (p.life > p.maxLife * 0.7) {
        p.alpha = Math.max(0, 1 - (p.life - p.maxLife * 0.7) / (p.maxLife * 0.3));
      }

      const img = this.imageCache[p.svgKey];
      if (img && img.complete) {
        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        const aspect = img.naturalHeight && img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1;
        const w = p.size;
        const h = p.size * aspect;
        this.ctx.drawImage(img, -w / 2, -h / 2, w, h);
        this.ctx.restore();
      }
    });

    this.particles = this.particles.filter((p) => p.life < p.maxLife && p.y < this.canvas.height + 80);

    if (this.particles.length > 0) {
      this.animFrameId = requestAnimationFrame(() => this.animate());
    } else {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

/**
 * 5. APLIKASI UTAMA (OOP STATE MANAGEMENT & INTERACTIONS)
 */
class PasarBudayaApp {
  constructor() {
    this.state = {
      activeRegion: 'all',
      searchQuery: '',
      lightboxIndex: 0,
      wishlist: JSON.parse(localStorage.getItem('pbn_wishlist') || '[]'),
      reservations: JSON.parse(localStorage.getItem('pbn_reservations') || '[]')
    };

    this.particleAnimator = new RegionalVectorParticleAnimator('regionEffectCanvas');
    this.bannerTimer = null;
    this.init();
  }

  init() {
    AOS.init({ duration: 750, once: true, offset: 70 });
    this.populateDestinationSelect();
    this.renderCommunities();
    this.applyRegionTheme('all', false);
    this.renderDestinations();
    this.renderWishlist();
    this.renderReservationHistory();
    this.bindEvents();
    this.initCounters();
    this.setMinReservationDate();
  }

  setMinReservationDate() {
    const tglInput = document.getElementById('tgl');
    if (tglInput) {
      tglInput.min = new Date().toISOString().split('T')[0];
    }
  }

  populateDestinationSelect() {
    const select = document.getElementById('destinasiSelect');
    if (!select) return;
    SENTRA_BUDAYA_DATA.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.name;
      opt.textContent = `${item.name} — ${item.kriya}`;
      select.appendChild(opt);
    });
  }

  renderCommunities() {
    const grid = document.getElementById('komunitasGrid');
    if (!grid) return;
    grid.innerHTML = SENTRA_BUDAYA_DATA.map(
      (item, idx) => `
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${(idx % 3) * 80}">
        <div class="team-card h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="team-avatar"><i class="bi ${item.iconClass}"></i></div>
            <span class="badge bg-light text-dark border mb-2">${item.regionLabel}</span>
            <h3>${item.paguyuban}</h3>
            <p class="team-specialty">${item.kriya}</p>
            <p class="small text-muted mb-3">${item.deskripsi}</p>
          </div>
          <div>
            <button type="button" class="btn btn-sm btn-link text-decoration-none team-contact p-0" onclick="PasarBudayaApp.selectDestinationForBooking('${item.name}')">
              Jadwalkan Kunjungan <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `
    ).join('');
  }

  bindEvents() {
    document.querySelectorAll('.region-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.region-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const region = btn.dataset.region;
        this.state.activeRegion = region;
        this.applyRegionTheme(region, true);
        this.renderDestinations();
      });
    });

    const searchInput = document.getElementById('destinasiSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.state.searchQuery = e.target.value.toLowerCase().trim();
        this.renderDestinations();
      });
    }

    document.querySelectorAll('.galeri-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.galeri-filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.category;
        document.querySelectorAll('.galeri-card-col').forEach((col) => {
          col.classList.toggle('d-none', !(cat === 'all' || col.dataset.category === cat));
        });
      });
    });

    document.querySelectorAll('.galeri-card-col').forEach((col) => {
      const itemEl = col.querySelector('.galeri-item');
      const idx = parseInt(col.dataset.index, 10);
      itemEl.addEventListener('click', () => this.openLightbox(idx));
      itemEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.openLightbox(idx);
        }
      });
    });

    document.getElementById('lightboxPrev')?.addEventListener('click', () => {
      const nextIdx = (this.state.lightboxIndex - 1 + GALERI_ITEMS_DATA.length) % GALERI_ITEMS_DATA.length;
      this.updateLightboxContent(nextIdx);
    });
    document.getElementById('lightboxNext')?.addEventListener('click', () => {
      const nextIdx = (this.state.lightboxIndex + 1) % GALERI_ITEMS_DATA.length;
      this.updateLightboxContent(nextIdx);
    });
    document.addEventListener('keydown', (e) => {
      const lbModal = document.getElementById('galeriLightboxModal');
      if (lbModal && lbModal.classList.contains('show')) {
        if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev')?.click();
        if (e.key === 'ArrowRight') document.getElementById('lightboxNext')?.click();
      }
    });

    const form = document.getElementById('formReservasi');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }
        this.handleReservationSubmit(form);
      });
    }

    document.getElementById('clearHistoryBtn')?.addEventListener('click', () => {
      this.state.reservations = [];
      localStorage.removeItem('pbn_reservations');
      this.renderReservationHistory();
      this.showToast('Riwayat reservasi berhasil dibersihkan.');
    });

    document.getElementById('bookWishlistBtn')?.addEventListener('click', () => {
      if (this.state.wishlist.length > 0) {
        const firstDest = SENTRA_BUDAYA_DATA.find((d) => d.id === this.state.wishlist[0]);
        if (firstDest) {
          PasarBudayaApp.selectDestinationForBooking(firstDest.name);
        }
      }
    });

    window.addEventListener('scroll', () => {
      const nav = document.getElementById('mainNavbar');
      if (nav) {
        nav.classList.toggle('scrolled', window.scrollY > 80);
      }
    });
  }

  applyRegionTheme(regionKey, triggerAnimation = true) {
    const theme = REGION_THEMES[regionKey] || REGION_THEMES.all;
    const section = document.getElementById('destinasi');
    const watermark = document.getElementById('regionWatermark');
    const contextIcon = document.getElementById('regionContextIcon');
    const contextText = document.getElementById('regionContextText');
    const motifTag = document.getElementById('regionMotifTag');

    if (section) section.setAttribute('data-active-region', regionKey);
    if (contextIcon) contextIcon.textContent = theme.contextIcon;
    if (contextText) contextText.textContent = theme.contextText;
    if (motifTag) motifTag.textContent = theme.motifName;

    if (watermark) {
      watermark.innerHTML = REGION_SVGS[theme.watermarkKey] || REGION_SVGS.nusantara;
      watermark.classList.remove('animate-pulse-motif');
      void watermark.offsetWidth;
      watermark.classList.add('animate-pulse-motif');
    }

    if (triggerAnimation) {
      this.particleAnimator.trigger(regionKey);
      this.showRegionBanner(theme.bannerText);
    }
  }

  showRegionBanner(text) {
    const banner = document.getElementById('regionBadgeBanner');
    if (!banner) return;
    banner.textContent = text;
    banner.classList.add('show');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => {
      banner.classList.remove('show');
    }, 2900);
  }

  renderDestinations() {
    const grid = document.getElementById('destinasiGrid');
    const emptyState = document.getElementById('destinasiEmpty');
    if (!grid) return;

    const filtered = SENTRA_BUDAYA_DATA.filter((item) => {
      const matchRegion = this.state.activeRegion === 'all' || item.region === this.state.activeRegion;
      const q = this.state.searchQuery;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.kriya.toLowerCase().includes(q) ||
        item.paguyuban.toLowerCase().includes(q) ||
        item.regionLabel.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState?.classList.remove('d-none');
      return;
    }

    emptyState?.classList.add('d-none');
    grid.innerHTML = filtered
      .map((item, index) => {
        const isSaved = this.state.wishlist.includes(item.id);
        return `
          <div class="col-md-6 col-lg-4" style="animation-delay: ${index * 70}ms;">
            <article class="destinasi-card h-100 d-flex flex-column">
              <div class="card-img-wrap">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='${item.fallbackImage}'">
                <span class="card-region-badge">${item.regionLabel}</span>
                <button type="button" class="wishlist-card-btn ${isSaved ? 'saved' : ''}"
                        onclick="app.toggleWishlist('${item.id}')"
                        title="${isSaved ? 'Hapus dari Rencana' : 'Simpan ke Rencana Kunjungan'}">
                  <i class="bi ${isSaved ? 'bi-bookmark-check-fill' : 'bi-bookmark-plus'}"></i>
                </button>
              </div>
              <div class="p-4 flex-grow-1 d-flex flex-column">
                <span class="small text-uppercase fw-semibold text-warning mb-1">${item.badge}</span>
                <h3 class="mb-2">${item.name}</h3>
                <p class="small text-muted mb-2"><i class="bi bi-people me-1 text-coklat"></i><strong>UMKM:</strong> ${item.paguyuban}</p>
                <p class="small text-secondary flex-grow-1 mb-3">${item.deskripsi}</p>
                <div class="d-flex gap-2 pt-2 border-top">
                  <button type="button" class="btn btn-sm btn-outline-dark rounded-pill flex-grow-1" onclick="app.openDetailModal('${item.id}')">
                    Detail Sentra
                  </button>
                  <button type="button" class="btn btn-sm btn-gold rounded-pill flex-grow-1 fw-semibold" onclick="PasarBudayaApp.selectDestinationForBooking('${item.name}')">
                    Reservasi <i class="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join('');
  }

  openDetailModal(id) {
    const item = SENTRA_BUDAYA_DATA.find((d) => d.id === id);
    if (!item) return;

    document.getElementById('detailModalTitle').textContent = item.name;
    document.getElementById('detailModalBody').innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-100" style="max-height: 290px; object-fit: cover;" onerror="this.src='${item.fallbackImage}'">
      <div class="p-4">
        <div class="d-flex flex-wrap gap-2 mb-3">
          <span class="badge bg-dark text-warning">${item.regionLabel}</span>
          <span class="badge bg-warning text-dark">${item.kriya}</span>
        </div>
        <p class="mb-3">${item.deskripsi}</p>
        <div class="bg-white p-3 rounded-3 border mb-3 small">
          <div class="mb-1"><strong><i class="bi bi-shop me-1 text-coklat"></i> Paguyuban / UMKM:</strong> ${item.paguyuban}</div>
          <div class="mb-1"><strong><i class="bi bi-geo-alt me-1 text-coklat"></i> Lokasi:</strong> ${item.alamat}</div>
          <div><strong><i class="bi bi-clock me-1 text-coklat"></i> Jam Operasional:</strong> ${item.jamBuka}</div>
        </div>
        <h6 class="fw-bold text-coklat small text-uppercase">Aktivitas Wisata Belanja:</h6>
        <ul class="small mb-4">
          ${item.aktivitas.map((act) => `<li>${act}</li>`).join('')}
        </ul>
        <div class="d-flex gap-2">
          <button type="button" class="btn btn-gold rounded-pill px-4 fw-semibold" data-bs-dismiss="modal" onclick="PasarBudayaApp.selectDestinationForBooking('${item.name}')">
            Jadwalkan Kunjungan ke Sini
          </button>
          <button type="button" class="btn btn-outline-dark rounded-pill px-3" onclick="app.toggleWishlist('${item.id}')">
            Simpan ke Rencana
          </button>
        </div>
      </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('detailDestinasiModal'));
    modal.show();
  }

  toggleWishlist(id) {
    const idx = this.state.wishlist.indexOf(id);
    const item = SENTRA_BUDAYA_DATA.find((d) => d.id === id);
    if (idx === -1) {
      this.state.wishlist.push(id);
      this.showToast(`"${item?.name}" ditambahkan ke Rencana Kunjungan.`);
    } else {
      this.state.wishlist.splice(idx, 1);
      this.showToast(`"${item?.name}" dihapus dari Rencana Kunjungan.`);
    }
    localStorage.setItem('pbn_wishlist', JSON.stringify(this.state.wishlist));
    this.renderDestinations();
    this.renderWishlist();
  }

  renderWishlist() {
    const badge = document.getElementById('wishlistBadge');
    const container = document.getElementById('wishlistItemsContainer');
    const bookBtn = document.getElementById('bookWishlistBtn');

    if (badge) badge.textContent = this.state.wishlist.length;
    if (!container) return;

    if (this.state.wishlist.length === 0) {
      container.innerHTML = `
        <div class="text-center py-4 bg-white rounded-3 border">
          <i class="bi bi-bookmark text-muted fs-2 d-block mb-2"></i>
          <p class="small text-muted mb-0">Belum ada sentra budaya yang disimpan.</p>
        </div>
      `;
      bookBtn?.classList.add('d-none');
      return;
    }

    bookBtn?.classList.remove('d-none');
    container.innerHTML = this.state.wishlist
      .map((id) => {
        const item = SENTRA_BUDAYA_DATA.find((d) => d.id === id);
        if (!item) return '';
        return `
          <div class="p-3 bg-white rounded-3 border d-flex justify-content-between align-items-start gap-2">
            <div>
              <span class="badge bg-warning text-dark mb-1" style="font-size:0.68rem;">${item.regionLabel}</span>
              <h6 class="mb-1 fw-bold small">${item.name}</h6>
              <p class="mb-0 text-muted" style="font-size:0.78rem;">${item.kriya}</p>
            </div>
            <button type="button" class="btn btn-sm btn-outline-danger rounded-circle" onclick="app.toggleWishlist('${item.id}')" title="Hapus">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        `;
      })
      .join('');
  }

  openLightbox(index) {
    this.updateLightboxContent(index);
    const modal = new bootstrap.Modal(document.getElementById('galeriLightboxModal'));
    modal.show();
  }

  updateLightboxContent(index) {
    this.state.lightboxIndex = index;
    const item = GALERI_ITEMS_DATA[index];
    if (!item) return;
    document.getElementById('lightboxTitle').textContent = `${item.title} — ${item.subtitle}`;
    document.getElementById('lightboxImg').src = item.img;
    document.getElementById('lightboxDesc').textContent = item.desc;
  }

  handleReservationSubmit(form) {
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const tgl = document.getElementById('tgl').value;
    const destinasi = document.getElementById('destinasiSelect').value;
    const jumlah = document.getElementById('jumlahPengunjung').value;
    const jenis = document.getElementById('jenisKunjungan').value;

    const kodeBooking = 'PBN-' + Math.floor(100000 + Math.random() * 900000);
    const tglFormatted = new Date(tgl).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    const record = { kodeBooking, nama, email, destinasi, tglFormatted, jumlah, jenis };
    this.state.reservations.unshift(record);
    localStorage.setItem('pbn_reservations', JSON.stringify(this.state.reservations.slice(0, 5)));

    const hasilEl = document.getElementById('hasilReservasi');
    hasilEl.innerHTML = `
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
        <span class="badge bg-success"><i class="bi bi-check-circle me-1"></i>Reservasi Terkonfirmasi</span>
        <span class="fw-bold text-coklat">Kode: ${kodeBooking}</span>
      </div>
      <p class="mb-1">Terima kasih <strong>${nama}</strong>! Jadwal kunjungan Anda telah tercatat:</p>
      <ul class="small mb-0">
        <li><strong>Sentra Tujuan:</strong> ${destinasi}</li>
        <li><strong>Tanggal:</strong> ${tglFormatted} (${jumlah} Pengunjung)</li>
        <li><strong>Agenda:</strong> ${jenis}</li>
      </ul>
    `;
    hasilEl.classList.add('show');

    form.reset();
    form.classList.remove('was-validated');
    this.renderReservationHistory();
    this.showToast(`Reservasi ${kodeBooking} berhasil dibuat!`);
    hasilEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  renderReservationHistory() {
    const wrapper = document.getElementById('riwayatReservasiWrapper');
    const list = document.getElementById('riwayatReservasiList');
    if (!wrapper || !list) return;

    if (this.state.reservations.length === 0) {
      wrapper.classList.add('d-none');
      return;
    }

    wrapper.classList.remove('d-none');
    list.innerHTML = this.state.reservations
      .map(
        (r) => `
        <div class="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <span class="badge bg-dark text-warning me-1">${r.kodeBooking}</span>
            <strong class="small">${r.destinasi}</strong>
            <div class="text-muted" style="font-size: 0.78rem;">${r.nama} · ${r.tglFormatted} (${r.jumlah} org)</div>
          </div>
          <span class="badge bg-light text-dark border">${r.jenis}</span>
        </div>
      `
      )
      .join('');
  }

  initCounters() {
    const animateCounter = (el) => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1200;
      const steps = 40;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        const progress = 1 - Math.pow(1 - step / steps, 3);
        el.textContent = Math.round(target * progress);
        if (step >= steps) {
          clearInterval(timer);
          el.textContent = target;
        }
      }, duration / steps);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('.stat-number').forEach((el) => observer.observe(el));
  }

  showToast(message) {
    const toastEl = document.getElementById('appToast');
    const toastBody = document.getElementById('appToastBody');
    if (!toastEl || !toastBody) return;
    toastBody.textContent = message;
    const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3000 });
    toast.show();
  }

  static goToReservation() {
    const section = document.getElementById('reservasi');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('nama')?.focus(), 600);
  }

  static selectDestinationForBooking(destName) {
    const select = document.getElementById('destinasiSelect');
    if (select) {
      select.value = destName;
    }
    PasarBudayaApp.goToReservation();
  }

  static filterRegionFromFooter(regionKey) {
    const btn = document.querySelector(`.region-btn[data-region="${regionKey}"]`);
    btn?.click();
  }
}

const app = new PasarBudayaApp();
