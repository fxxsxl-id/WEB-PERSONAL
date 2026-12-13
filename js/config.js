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
  defaultTheme: "light", // "dark" | "light"
  defaultLang: "id", // "id" | "en"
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
      shortLabel: "Tersedia · GIS",
    },
    timezone: "Asia/Makassar", // Ubah ke "Asia/Jakarta" (WIB) jika diperlukan
    timezoneLabel: "WITA",
    bio: "Mengintegrasikan analisis geospasial, penginderaan jauh, dan perencanaan wilayah & kota untuk menghasilkan peta tematik, kajian tata ruang (RDTR/RTRW), serta rekomendasi pembangunan berkelanjutan.",
    geoSignature: {
      coordsDms: "0°30'08\"S 117°09'13\"E",
      coordsDecimal: "-0.5021, 117.1536",
      place: "Samarinda, Kaltim",
      crsCode: "EPSG:4326",
      crsDetail: "WGS 84 · UTM 50S",
    },
  },

  // Informasi Kontak Cepat
  contact: {
    email: "contact@fxxsxl.cloud",
    whatsapp: "https://wa.me/6281234567890",
    whatsappLabel: "+62 812-3456-7890",
    cvUrl: "#cv-download",
    ctaLabel: "Diskusi",
    responseTime: "Biasanya membalas dalam < 24 jam",
  },

  // Daftar Tab (Urutan & Ikon RemixIcon)
  tabs: [
    { id: "skills", label: "Keahlian", icon: "ri-earth-line" },
    { id: "experience", label: "Pengalaman", icon: "ri-briefcase-4-line" },
    { id: "projects", label: "Proyek", icon: "ri-map-2-line" },
    { id: "services", label: "Layanan", icon: "ri-compass-3-line" },
    { id: "links", label: "Tautan", icon: "ri-links-line" },
  ],

  // TAB 1: Proyek Pilihan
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
      id: "geotag-studio",
      title: "GeoTag Studio — Photo Geotagging & EXIF",
      subtitle: "Geotagging Foto, EXIF GPS, Stamp Lokasi & Batch Peta",
      year: "2026",
      category: "GeoApp · Live",
      role: "GIS Analyst & Web Developer",
      icon: "ri-camera-lens-line",
      accent: "#10b981",
      gradient: "linear-gradient(135deg, #047857 0%, #10b981 55%, #0ea5e9 100%)",
      summary:
        "Aplikasi web 100% client-side untuk membaca & menanam metadata EXIF GPS, memilih titik koordinat di peta interaktif, serta membuat stamp lokasi & telemetri resolusi penuh langsung di browser tanpa mengunggah foto ke server.",
      highlights: [
        "3 mode kerja: Editor & Stamp (4 template visual), Batch Peta (plotting banyak foto), dan Inspektor & Pembersih EXIF",
        "Sinkronisasi 2 arah koordinat DD / DMS / UTM WGS84, reverse-geocoding otomatis, elevasi mdpl, & kompas azimut",
        "Ekspor resolusi penuh JPEG/PNG dengan EXIF GPS tertanam, paket batch ZIP, serta ekspor spasial GeoJSON, KML, & CSV",
      ],
      stack: ["Leaflet.js", "Canvas API", "EXIF GPS", "GeoJSON / KML"],
      liveUrl: "https://geotag.fxxsxl.cloud/",
      repoUrl: "https://github.com/fxxsxl-id",
      featured: true,
    },
  ],

  // TAB 2: Keahlian GIS & Perencanaan Wilayah/Kota (Dengan Ikon Aplikasi)
  skills: [
    {
      group: "GIS & Penginderaan Jauh",
      icon: "ri-map-pin-2-line",
      items: [
        { name: "QGIS", brand: "qgis" },
        { name: "ArcGIS Pro / ArcMap", image: "assets/icons/arcgis-pro.png" },
        { name: "Google Earth Engine", brand: "gee" },
        { name: "Agisoft Metashape (UAV)", brand: "agisoft" },
        { name: "RTK-GNSS & KoboToolbox", brand: "gnss" },
        { name: "Drone Mapping (UAV)", brand: "drone" },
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
  ],

  // TAB 3: Pengalaman Kerja (Sesuai LinkedIn)
  experience: [
    {
      role: "Tenaga Pendukung Pemetaan",
      company: "Balai Penataan Bangunan, Prasarana dan Kawasan Kalimantan Timur",
      location: "Samarinda, Kalimantan Timur · Kontrak",
      period: "Jan 2026 — Sekarang",
      logo: "assets/icons/logo-pu.jpg",
      current: true,
      description:
        "Mendukung pemetaan spasial dan pengelolaan data Geographic Information Systems (GIS) untuk kegiatan penataan bangunan, prasarana, serta pengembangan kawasan di Kalimantan Timur.",
    },
    {
      role: "Konsultan Pemetaan",
      company: "Balai Prasarana Permukiman Wilayah Kalimantan Timur",
      location: "Samarinda, Kalimantan Timur · Kontrak",
      period: "Nov 2022 — Des 2025",
      logo: "assets/icons/logo-pu.jpg",
      current: false,
      description:
        "Menyusun peta tematik, basis data geospasial (GIS), dan analisis spasial prasarana permukiman wilayah selama 3 tahun 2 bulan untuk mendukung perencanaan dan evaluasi infrastruktur permukiman.",
    },
    {
      role: "Tenaga Pendamping Masyarakat",
      company: "BWS Kalimantan V Dirjen SDA Kementerian PUPR",
      location: "Tarakan, Kalimantan Utara · Kontrak",
      period: "Apr 2022 — Jul 2022",
      logo: "assets/icons/logo-pu.jpg",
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
      title: "GeoTag Studio — Geotagging Foto & EXIF GPS",
      subtitle: "Stamp lokasi, konversi DD/DMS/UTM, & batch peta lokal di browser (geotag.fxxsxl.cloud)",
      icon: "ri-camera-lens-line",
      url: "https://geotag.fxxsxl.cloud/",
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

  // Terjemahan Bahasa Inggris (English Version)
  en: {
    profile: {
      location: "Samarinda, East Kalimantan",
      availabilityLabel: "Available for GIS & Spatial Planning",
      availabilityShortLabel: "Available · GIS",
      bio: "Integrating geospatial analysis, remote sensing, and urban & regional planning to deliver thematic maps, spatial zoning studies (RDTR/RTRW), and sustainable development insights.",
      geoPlace: "Samarinda, East Kalimantan",
    },
    contact: {
      ctaLabel: "Let's Talk",
      responseTime: "Typically replies within < 24 hours",
    },
    tabs: {
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      services: "Services",
      links: "Links",
    },
    projects: {
      "webgis-pengadaan-tanah-ikn": {
        title: "BPBPK East Kalimantan Land Acquisition WebGIS",
        subtitle: "Land Parcels, Boundary Markers & BMN Assets Portal — IKN",
        category: "WebGIS · Live",
        role: "GIS Analyst & WebGIS Developer",
        summary:
          "Interactive Ministry of Public Works (BPBPK East Kalimantan) WebGIS portal for monitoring land acquisition in IKN/Sepaku (KIPP 1A, SubWP 1B, IPA, Transmission, IPAL & TPST), boundary markers, and state asset signage (Plang BMN) synced in real time via Google Sheets.",
        highlights: [
          "Manages 1,264 spatial features synced from Google Sheets (759 land parcels, 426 boundary markers, & 82 BMN signs)",
          "Includes NIS/owner/coordinate search, live layer symbology editor, area/distance measurement, & GeoJSON export",
          "Supports 5 basemaps, Spatial Zoning overlay, client-side GeoJSON/KML/CSV/WMS upload, & 3D Cadastre perspective",
        ],
      },
      "geotag-studio": {
        title: "GeoTag Studio — Photo Geotagging & EXIF",
        subtitle: "Photo Geotagging, EXIF GPS, Location Stamp & Batch Map",
        category: "GeoApp · Live",
        role: "GIS Analyst & Web Developer",
        summary:
          "100% client-side web app for reading & embedding EXIF GPS metadata, picking coordinates on an interactive Leaflet map, and rendering full-resolution geotag/telemetry stamps directly in the browser without uploading photos to any server.",
        highlights: [
          "3 workspaces: Editor & Stamp (4 templates), Batch Map (multi-photo map plotting), and EXIF Inspector & Sanitizer",
          "Two-way WGS84 DD / DMS / UTM coordinate sync, auto reverse-geocoding, terrain elevation (m), & compass azimuth",
          "Full-resolution JPEG/PNG export with embedded EXIF GPS, batch ZIP bundles, plus GeoJSON, KML, & CSV spatial export",
        ],
      },
    },
    skills: [
      {
        group: "GIS & Remote Sensing",
        items: [
          "QGIS",
          "ArcGIS Pro / ArcMap",
          "Google Earth Engine",
          "Agisoft Metashape (UAV)",
          "RTK-GNSS & KoboToolbox",
          "Drone Mapping (UAV)",
        ],
      },
      {
        group: "Urban & Regional Planning",
        items: [
          "RDTR / RTRW & Spatial Zoning",
          "Land Capability (SKL) & Suitability",
          "Cartography (BIG Standards)",
          "Urban Sprawl & Spatial Demographics",
          "Site Planning & Area Evaluation",
        ],
      },
    ],
    experience: [
      {
        role: "Mapping Support Specialist",
        company: "Balai Penataan Bangunan, Prasarana dan Kawasan Kalimantan Timur",
        location: "Samarinda, East Kalimantan · Contract",
        period: "Jan 2026 — Present",
        description:
          "Supporting spatial mapping and Geographic Information Systems (GIS) data management for building arrangement, infrastructure, and regional area development across East Kalimantan.",
      },
      {
        role: "Mapping Consultant",
        company: "Balai Prasarana Permukiman Wilayah Kalimantan Timur",
        location: "Samarinda, East Kalimantan · Contract",
        period: "Nov 2022 — Dec 2025",
        description:
          "Produced thematic maps, geospatial databases (GIS), and settlement infrastructure spatial analysis over 3 years and 2 months to support regional infrastructure planning and evaluation.",
      },
      {
        role: "Community Facilitator (TPM)",
        company: "BWS Kalimantan V Dirjen SDA — Ministry of Public Works",
        location: "Tarakan, North Kalimantan · Contract",
        period: "Apr 2022 — Jul 2022",
        description:
          "Worked on the 2022 Irrigation Water Management Acceleration Program (P3-TGAI), supporting field technical planning and local farming community empowerment.",
      },
    ],
    services: [
      {
        title: "Spatial Planning Mapping (RDTR / RTRW) & Cartography",
        badge: "Most Popular",
        description:
          "Base mapping, land-use patterns, spatial structure, and high-resolution map albums compliant with BIG & ATR/BPN standards.",
        deliverables: ["HD Map Album", "BIG Geodatabase", "Clean Topology"],
      },
      {
        title: "Spatial Analysis, SKL & Remote Sensing",
        badge: "Spatial Analysis",
        description:
          "Land Capability Units (SKL), urban sprawl monitoring, land cover change (LULC), and hazard risk modeling.",
        deliverables: ["Sentinel / DEMNAS", "AHP & SKL Model", "Analysis Report"],
      },
      {
        title: "Regional Studies, Site Selection & Accessibility",
        badge: "Urban Planning",
        description:
          "Site suitability analysis, public facility service-area modeling (isochrone), and regional development recommendations.",
        deliverables: ["Network Analysis", "Suitability Map", "Recommendations"],
      },
      {
        title: "Interactive Spatial Planning WebGIS Dashboard",
        badge: "WebGIS",
        description:
          "Publishing spatial plans and regional assets into an interactive web map with zoning lookup and area statistics.",
        deliverables: ["Leaflet / Mapbox", "PostGIS", "Responsive"],
      },
    ],
    links: [
      {
        title: "BPBPK East Kalimantan Land Acquisition WebGIS",
        subtitle: "Interactive land parcel, boundary marker, & BMN portal (lahan.fxxsxl.cloud)",
      },
      {
        title: "GeoTag Studio — Photo Geotagging & EXIF GPS",
        subtitle: "Location stamp, DD/DMS/UTM converter, & client-side batch map (geotag.fxxsxl.cloud)",
      },
      {
        title: "View & Download Curriculum Vitae (CV)",
        subtitle: "Summary of GIS, urban & regional planning experience, & certifications",
      },
      {
        title: "Map Gallery & Spatial Planning Portfolio",
        subtitle: "Collection of RDTR maps, urban planning infographics, & spatial case studies",
      },
      {
        title: "Google Earth Engine & Python GIS Scripts",
        subtitle: "Repositories for urban sprawl analysis, QGIS automation, & GeoPandas",
      },
      {
        title: "GIS & Spatial Planning Consultation",
        subtitle: "Discuss your mapping, urban planning studies, or WebGIS needs",
      },
    ],
  },
};
