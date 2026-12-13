/**
 * ============================================================================
 * KONFIGURASI PORTOFOLIO PERSONAL — FAISAL
 * GIS ANALYST & URBAN REGIONAL PLANNING
 * ============================================================================
 * Edit file ini untuk mengubah seluruh isi website portofolio Anda
 * tanpa perlu menyentuh file HTML, CSS, atau logika JS.
 */

window.PORTFOLIO_CONFIG = {
  // Pengaturan Umum & SEO
  siteTitle: "Muhammad Paisal — GIS Analyst & Urban Regional Planning",
  defaultTheme: "dark", // "dark" | "light"
  showAmbientAura: true,
  enableSpotlight: true,

  // Profil Utama (Header)
  profile: {
    name: "Muhammad Paisal",
    handle: "@fxxsxl_",
    handleUrl: "https://instagram.com/fxxsxl_",
    role: "GIS Analyst & Urban Regional Planning",
    company: "Balai Penataan Bangunan, Prasarana dan Kawasan Kaltim",
    location: "Samarinda, Kalimantan Timur",
    avatar: "assets/avatar.jpg?v=2",
    verified: true,
    availability: {
      show: true,
      available: true,
      label: "Tersedia untuk proyek GIS & Tata Ruang",
    },
    timezone: "Asia/Makassar", // Ubah ke "Asia/Jakarta" (WIB) jika diperlukan
    timezoneLabel: "WITA",
    bio: "Mengintegrasikan analisis geospasial, penginderaan jauh, dan perencanaan wilayah & kota untuk menghasilkan peta tematik, kajian tata ruang (RDTR/RTRW), serta rekomendasi pembangunan berkelanjutan.",
    highlights: [
      { value: "4+", label: "Tahun Pengalaman" },
      { value: "50+", label: "Peta & Kajian" },
      { value: "100%", label: "Presisi Spasial" },
    ],
  },

  // Informasi Kontak Cepat
  contact: {
    email: "contact@fxxsxl.cloud",
    whatsapp: "https://wa.me/6281234567890",
    whatsappLabel: "+62 812-3456-7890",
    cvUrl: "#cv-download",
    ctaLabel: "Diskusi Proyek",
    responseTime: "Biasanya membalas dalam < 24 jam",
  },

  // Daftar Tab (Urutan & Ikon RemixIcon)
  tabs: [
    { id: "projects", label: "Proyek", icon: "ri-map-2-line" },
    { id: "skills", label: "Keahlian", icon: "ri-earth-line" },
    { id: "experience", label: "Pengalaman", icon: "ri-briefcase-4-line" },
    { id: "services", label: "Layanan", icon: "ri-compass-3-line" },
    { id: "links", label: "Tautan", icon: "ri-links-line" },
  ],

  // TAB 1: Proyek GIS & Urban Regional Planning Pilihan
  projects: [
    {
      id: "webgis-pengadaan-tanah-ikn",
      title: "WebGIS Pengadaan Tanah BPBPK Kaltim",
      subtitle: "Portal Bidang Tanah, Patok & Plang BMN — Kawasan IKN",
      year: "2026",
      category: "WebGIS · Live",
      role: "GIS Analyst & WebGIS Developer",
      icon: "ri-global-line",
      accent: "#2f81f7",
      gradient: "linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 55%, #10b981 100%)",
      summary:
        "Portal WebGIS interaktif Kementerian PU (BPBPK Kalimantan Timur) untuk pemantauan pengadaan tanah kawasan IKN/Sepaku (KIPP 1A, SubWP 1B, IPA, Transmisi, IPAL & TPST), patok batas, dan Plang BMN dengan sinkronisasi Google Sheets secara real-time.",
      highlights: [
        "Menyajikan 1.264 objek spasial tersinkronisasi Google Sheets (759 bidang tanah, 426 patok, & 82 Plang BMN)",
        "Fitur pencarian NIS/pemilik/koordinat, editor simbologi layer, pengukuran luas/jarak, serta digitasi ekspor GeoJSON",
        "Mendukung 5 basemap, overlay Pola Ruang, unggah data GeoJSON/KML/CSV/WMS, dan mode perspektif 3D Kadaster",
      ],
      stack: ["Leaflet.js", "GeoJSON", "Google Sheets", "JavaScript"],
      liveUrl: "https://lahan.fxxsxl.cloud/",
      repoUrl: "https://github.com/fxxsxl-id",
      featured: true,
    },
    {
      id: "rdtr-zonasi-tata-ruang",
      title: "Penyusunan Peta RDTR & Zonasi Tata Ruang",
      subtitle: "Pola Ruang, Struktur Ruang & Standar Geodatabase BIG",
      year: "2026",
      category: "Urban Planning",
      role: "GIS Analyst & Urban Planner",
      icon: "ri-building-2-line",
      accent: "#6366f1",
      gradient: "linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #38bdf8 100%)",
      summary:
        "Penyusunan peta dasar skala 1:5.000, analisis pola ruang, struktur ruang, serta peraturan zonasi wilayah perkotaan sesuai pedoman teknis ATR/BPN dan kaidah kartografi BIG.",
      highlights: [
        "Validasi topologi penuh (zero overlap/gap) dan struktur atribut sesuai standar BIG",
        "Sinkronisasi batas administrasi, jaringan jalan, dan peruntukan lahan kawasan",
        "Menghasilkan album peta cetak HD serta geodatabase siap integrasi OSS-RBA",
      ],
      stack: ["QGIS", "ArcGIS Pro", "Geodatabase BIG", "RDTR"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/fxxsxl-id",
      featured: true,
    },
    {
      id: "urban-sprawl-lulc",
      title: "Analisis Urban Sprawl & Tutupan Lahan",
      subtitle: "Pemantauan Ekspansi Perkotaan Sentinel-2 di GEE",
      year: "2026",
      category: "Remote Sensing",
      role: "Lead GIS & Remote Sensing Analyst",
      icon: "ri-radar-line",
      accent: "#10b981",
      gradient: "linear-gradient(135deg, #047857 0%, #10b981 55%, #2dd4bf 100%)",
      summary:
        "Pemetaan dinamika pertumbuhan kawasan terbangun dan alih fungsi lahan pertanian periode 2016–2026 menggunakan Random Forest di Google Earth Engine untuk evaluasi arah perkembangan kota.",
      highlights: [
        "Mencapai Overall Accuracy 91,4% (Kappa 0,88) dengan validasi sampel lapangan",
        "Otomasi cloud-masking & ekstraksi indeks perkotaan/vegetasi (NDBI, NDVI, NDWI)",
        "Menghasilkan matriks transisi lahan dan proyeksi koridor pertumbuhan perkotaan",
      ],
      stack: ["Google Earth Engine", "Sentinel-2", "QGIS", "Python"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/fxxsxl-id",
      featured: true,
    },
    {
      id: "skl-risiko-banjir",
      title: "Analisis SKL & Pemetaan Risiko Banjir",
      subtitle: "Satuan Kemampuan Lahan, DEMNAS & Multi-Kriteria (AHP)",
      year: "2025",
      category: "Spatial Modeling",
      role: "GIS & Regional Planning Analyst",
      icon: "ri-water-flash-line",
      accent: "#0ea5e9",
      gradient: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 55%, #22d3ee 100%)",
      summary:
        "Evaluasi kemampuan lahan (SKL Morfologi, Drainase, Bencana) dan identifikasi zona rawan banjir berbasis DEMNAS, curah hujan, serta geologi untuk rekomendasi arahan pemanfaatan ruang.",
      highlights: [
        "Deliniasi otomatis DAS, kemiringan lereng, dan jaringan drainase dari DEMNAS",
        "Pembobotan 6 parameter fisik berbasis AHP untuk kelas kemampuan & kerawanan lahan",
        "Menyediakan rekomendasi zona lindung, budidaya, dan jalur mitigasi per kecamatan",
      ],
      stack: ["ArcGIS Pro", "DEMNAS", "AHP Overlay", "Analisis SKL"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/fxxsxl-id",
      featured: false,
    },
    {
      id: "site-selection-wilayah",
      title: "Analisis Aksesibilitas & Site Selection",
      subtitle: "Network Analysis, Isochrone & Jangkauan Fasilitas Wilayah",
      year: "2024",
      category: "Regional Planning",
      role: "Urban & Geospatial Analyst",
      icon: "ri-map-pin-range-line",
      accent: "#f59e0b",
      gradient: "linear-gradient(135deg, #b45309 0%, #f59e0b 55%, #fbbf24 100%)",
      summary:
        "Evaluasi keterjangkauan fasilitas kesehatan, pendidikan, dan transportasi publik serta penentuan lokasi optimal pengembangan kawasan baru berbasis jaringan jalan dan kepadatan penduduk.",
      highlights: [
        "Pemodelan area layanan isochrone 5, 10, dan 15 menit pada jaringan jalan eksisting",
        "Identifikasi area underserved (blank spot layanan) di tingkat kelurahan/desa",
        "Skoring komparatif 12 kandidat tapak untuk mendukung keputusan perencanaan wilayah",
      ],
      stack: ["ArcGIS Pro", "Network Analyst", "GeoPandas", "OSM"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/fxxsxl-id",
      featured: false,
    },
  ],

  // TAB 2: Keahlian GIS & Perencanaan Wilayah/Kota (Dengan Ikon Aplikasi)
  skills: [
    {
      group: "GIS & Penginderaan Jauh",
      icon: "ri-map-pin-2-line",
      items: [
        { name: "QGIS", brand: "qgis" },
        { name: "ArcGIS Pro / ArcMap", brand: "arcgis" },
        { name: "Google Earth Engine", brand: "gee" },
        { name: "Agisoft Metashape (UAV)", brand: "agisoft" },
        { name: "AutoCAD Map", brand: "autocad" },
      ],
    },
    {
      group: "Urban & Regional Planning",
      icon: "ri-building-4-line",
      items: [
        { name: "RDTR / RTRW & Zonasi", icon: "ri-layout-grid-2-line", color: "#2f81f7" },
        { name: "Analisis SKL & Kesesuaian Lahan", icon: "ri-stack-line", color: "#10b981" },
        { name: "Kartografi Standar BIG", icon: "ri-map-2-line", color: "#6366f1" },
        { name: "Kajian Urban Sprawl & Demografi", icon: "ri-building-2-line", color: "#f59e0b" },
        { name: "Site Planning & Evaluasi Kawasan", icon: "ri-compasses-2-line", color: "#ec4899" },
      ],
    },
    {
      group: "Spatial Data, WebGIS & Survei",
      icon: "ri-compass-discover-line",
      items: [
        { name: "Python (GeoPandas / ArcPy)", brand: "python" },
        { name: "PostgreSQL / PostGIS", brand: "postgis" },
        { name: "Leaflet / Mapbox GL", brand: "leaflet" },
        { name: "RTK-GNSS & KoboToolbox", brand: "gnss" },
      ],
    },
  ],

  // TAB 3: Pengalaman Kerja (Sesuai LinkedIn)
  experience: [
    {
      role: "Tenaga Pendukung Pemetaan",
      company: "Balai Penataan Bangunan, Prasarana dan Kawasan Kalimantan Timur",
      location: "Samarinda, Kalimantan Timur · Kontrak",
      period: "Jan 2026 — Sekarang",
      current: true,
      description:
        "Mendukung pemetaan spasial dan pengelolaan data Geographic Information Systems (GIS) untuk kegiatan penataan bangunan, prasarana, serta pengembangan kawasan di Kalimantan Timur.",
    },
    {
      role: "Konsultan Pemetaan",
      company: "Balai Prasarana Permukiman Wilayah Kalimantan Timur",
      location: "Samarinda, Kalimantan Timur · Kontrak",
      period: "Nov 2022 — Des 2025",
      current: false,
      description:
        "Menyusun peta tematik, basis data geospasial (GIS), dan analisis spasial prasarana permukiman wilayah selama 3 tahun 2 bulan untuk mendukung perencanaan dan evaluasi infrastruktur permukiman.",
    },
    {
      role: "Tenaga Pendamping Masyarakat",
      company: "BWS Kalimantan V Dirjen SDA Kementerian PUPR",
      location: "Tarakan, Kalimantan Utara · Kontrak",
      period: "Apr 2022 — Jul 2022",
      current: false,
      description:
        "Bekerja dalam Program Percepatan Pembangunan Tata Guna Air Irigasi (P3-TGAI) Tahun Anggaran 2022, mendampingi perencanaan teknis lapangan dan pemberdayaan masyarakat tani.",
    },
  ],

  // TAB 4: Layanan GIS & Perencanaan Wilayah
  services: [
    {
      title: "Pemetaan Tata Ruang (RDTR / RTRW) & Kartografi",
      badge: "Paling Populer",
      icon: "ri-building-2-line",
      description:
        "Penyusunan peta dasar, pola ruang, struktur ruang, dan album peta cetak/digital sesuai standar BIG & ATR/BPN.",
      deliverables: ["Album Peta HD", "Geodatabase BIG", "Topologi Bersih"],
    },
    {
      title: "Analisis Spasial, SKL & Penginderaan Jauh",
      badge: "Spatial Analysis",
      icon: "ri-radar-line",
      description:
        "Kajian Satuan Kemampuan Lahan (SKL), urban sprawl, perubahan tutupan lahan (LULC), serta pemetaan risiko bencana.",
      deliverables: ["Sentinel / DEMNAS", "Model AHP & SKL", "Laporan Kajian"],
    },
    {
      title: "Kajian Wilayah, Site Selection & Aksesibilitas",
      badge: "Urban Planning",
      icon: "ri-map-pin-range-line",
      description:
        "Analisis kesesuaian lokasi kawasan, jangkauan fasilitas publik (isochrone), dan rekomendasi pengembangan wilayah.",
      deliverables: ["Network Analysis", "Peta Kesesuaian", "Rekomendasi"],
    },
    {
      title: "Pengembangan Dashboard WebGIS Tata Ruang",
      badge: "WebGIS",
      icon: "ri-global-line",
      description:
        "Publikasi data tata ruang dan aset wilayah menjadi peta web interaktif dengan fitur cek zonasi dan statistik kawasan.",
      deliverables: ["Leaflet / Mapbox", "PostGIS", "Responsif"],
    },
  ],

  // TAB 5: Tautan & Sumber Daya
  links: [
    {
      title: "WebGIS Pengadaan Tanah BPBPK Kaltim",
      subtitle: "Portal peta interaktif bidang tanah, patok, & Plang BMN (lahan.fxxsxl.cloud)",
      icon: "ri-global-line",
      url: "https://lahan.fxxsxl.cloud/",
    },
    {
      title: "Lihat & Unduh Curriculum Vitae (CV)",
      subtitle: "Ringkasan pengalaman GIS, perencanaan wilayah/kota, & sertifikasi",
      icon: "ri-file-text-line",
      url: "#cv-download",
      action: "cv",
    },
    {
      title: "Galeri Peta & Portofolio Tata Ruang",
      subtitle: "Koleksi peta RDTR, infografis urban planning, & studi kasus spasial",
      icon: "ri-road-map-line",
      url: "https://behance.net/fxxsxl_",
    },
    {
      title: "Skrip Google Earth Engine & Python GIS",
      subtitle: "Repositori analisis urban sprawl, otomatisasi QGIS, & GeoPandas",
      icon: "ri-github-line",
      url: "https://github.com/fxxsxl-id",
    },
    {
      title: "Konsultasi Proyek GIS & Tata Ruang",
      subtitle: "Diskusikan kebutuhan pemetaan, kajian PWK, atau WebGIS Anda",
      icon: "ri-compass-3-line",
      url: "#contact",
      action: "contact",
    },
  ],

  // Media Sosial (Dock Bawah)
  socials: [
    { name: "LinkedIn (@fxxsxl)", icon: "ri-linkedin-fill", url: "https://www.linkedin.com/in/fxxsxl/" },
    { name: "GitHub (@fxxsxl-id)", icon: "ri-github-fill", url: "https://github.com/fxxsxl-id" },
    { name: "Instagram (@fxxsxl_)", icon: "ri-instagram-line", url: "https://instagram.com/fxxsxl_" },
    { name: "X / Twitter (@fxxsxl_)", icon: "ri-twitter-x-line", url: "https://x.com/fxxsxl_" },
    { name: "WebGIS (lahan.fxxsxl.cloud)", icon: "ri-earth-line", url: "https://lahan.fxxsxl.cloud/" },
    { name: "Email", icon: "ri-mail-send-line", url: "mailto:contact@fxxsxl.cloud", action: "contact" },
  ],
};
