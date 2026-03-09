import { useState } from "react";

const projects = [
  {
    id: 1,
    category: "AI / Computer Vision",
    title: "Smart Traffic Monitoring System",
    desc: "Sistem deteksi kendaraan, penghitungan, dan estimasi kecepatan secara real-time yang di-deploy di Jetson Nano. Terintegrasi dengan dashboard web live untuk analisis lalu lintas.",
    tech: ["YOLO v26", "Python", "Jetson Nano", "WebSocket", "React"],
    accent: "#00e5ff",
    metrics: [
      { val: "98.4%", label: "Detection Accuracy" },
      { val: "25ms", label: "Latency" },
      { val: "4 lanes", label: "Coverage" },
    ],
    icon: "🚦",
    image: "/assets/traffic-monitoring.png",
    type: "image",
  },
  {
    id: 2,
    category: "IoT & Embedded",
    title: "Industrial PLTU Monitoring Dashboard",
    desc: "Platform monitoring sensor real-time untuk operasional pembangkit listrik — suhu, tekanan, dan laju aliran dari 20+ node sensor via MQTT.",
    tech: ["ESP32", "MQTT", "Node.js", "HTML/CSS/JS", "MySQL"],
    accent: "#7b5cff",
    metrics: [
      { val: "20+", label: "Sensor Nodes" },
      { val: "99.9%", label: "Uptime" },
      { val: "Real-time", label: "Data Feed" },
    ],
    icon: "⚡",
    image: "/assets/monitoring.png",
    type: "dashboard",
  },
  {
    id: 3,
    category: "Mobile App",
    title: "UMKM Business Management App",
    desc: "Aplikasi Android berbasis Flutter untuk usaha kecil — manajemen inventaris, pencatatan penjualan, dan laporan keuangan dengan arsitektur offline-first.",
    tech: ["Flutter", "Dart", "Firebase", "SQLite"],
    accent: "#22c55e",
    metrics: [
      { val: "5K+", label: "Downloads" },
      { val: "4.8★", label: "Rating" },
      { val: "Offline", label: "Support" },
    ],
    icon: "📱",
    video: "/assets/proyek/UMKM.mp4",
    type: "mobile",
  },
  {
    id: 4,
    category: "Web Development",
    title: "Company Profile & Web Platform",
    desc: "Website company profile multi-halaman yang responsif dengan animasi, form kontak, dan integrasi CMS dibangun menggunakan Next.js.",
    tech: ["Next.js", "TailwindCSS", "Framer Motion", "Vercel"],
    accent: "#3b82f6",
    metrics: [
      { val: "95+", label: "Lighthouse Score" },
      { val: "< 1s", label: "Load Time" },
      { val: "SEO", label: "Optimized" },
    ],
    icon: "🌐",
    type: "default",
  },
  {
    id: 5,
    category: "AI / Computer Vision",
    title: "Object Detection Security Camera",
    desc: "Sistem kamera keamanan Edge AI menggunakan YOLO untuk deteksi orang dan pembuatan alert, dengan logging snapshot dan notifikasi email otomatis.",
    tech: ["YOLO v26", "Python", "OpenCV", "Raspberry Pi", "SMTP"],
    accent: "#f59e0b",
    metrics: [
      { val: "30fps", label: "Processing" },
      { val: "< 2s", label: "Alert Time" },
      { val: "24/7", label: "Monitoring" },
    ],
    icon: "🔍",
    type: "default",
  },
  {
    id: 6,
    category: "Web Development",
    title: "Wedding Website v2.0",
    desc: "Undangan pernikahan digital yang elegan dengan manajemen RSVP, daftar tamu, hitung mundur, dan galeri kustom. Dibangun dengan React dan di-deploy di CDN.",
    tech: ["React", "Vite", "TailwindCSS", "AOS", "Netlify"],
    accent: "#ec4899",
    metrics: [
      { val: "500+", label: "Guests" },
      { val: "100%", label: "Responsive" },
      { val: "RSVP", label: "System" },
    ],
    icon: "💍",
    type: "default",
  },
];

const categories = ["All", "AI / Computer Vision", "IoT & Embedded", "Web Development", "Mobile App"];

const MediaPreview = ({ p }) => {
  // Dashboard — browser mockup frame
  if (p.type === "dashboard" && p.image) {
    return (
      <div className="mb-5 rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Browser bar */}
        <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <span className="w-2 h-2 rounded-full bg-red-400" />
          <span className="w-2 h-2 rounded-full bg-yellow-400" />
          <span className="w-2 h-2 rounded-full bg-green-400" />
          <div
            className="ml-2 flex-1 rounded px-2 py-0.5 text-xs truncate"
            style={{ background: 'rgba(0,0,0,0.3)', color: '#4b5563' }}
          >
            pltu-monitor.local/dashboard
          </div>
        </div>
        <img
          src={p.image}
          alt={p.title}
          className="w-full object-cover object-top"
          style={{ maxHeight: '160px' }}
        />
      </div>
    );
  }

  // Image preview
  if (p.type === "image" && p.image) {
    return (
      <div
        className="mb-5 rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <img
          src={p.image}
          alt={p.title}
          className="w-full object-cover"
          style={{ maxHeight: '160px' }}
        />
      </div>
    );
  }

  // Mobile — phone frame
  if (p.type === "mobile" && p.video) {
    return (
      <div className="mb-5 flex justify-center">
        <div
          className="relative overflow-hidden"
          style={{
            width: '90px',
            height: '180px',
            borderRadius: '18px',
            border: '3px solid rgba(255,255,255,0.15)',
            background: '#000',
            boxShadow: `0 8px 32px ${p.accent}30`,
          }}
        >
          <video
            src={p.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  // Default — icon placeholder
  return (
    <div
      className="mb-5 rounded-2xl flex items-center justify-center"
      style={{
        height: '80px',
        background: `${p.accent}08`,
        border: `1px solid ${p.accent}15`,
      }}
    >
      <span className="text-4xl opacity-40">{p.icon}</span>
    </div>
  );
};

const Portfolio = () => {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);

  return (
    <section
      id="portfolio"
      className="relative py-32 scroll-mt-20"
      style={{ background: 'linear-gradient(180deg, #0a0a22 0%, #07071a 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="gradient-line w-12" style={{ height: '1px' }} />
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Karya Kami</span>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-14">
          <h2 className="text-5xl font-black text-white" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Proyek Yang<br />
            <span style={{
              background: 'linear-gradient(135deg, #00e5ff, #7b5cff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Kami Buat</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Kumpulan solusi nyata — dari sistem AI embedded dan dashboard industri hingga platform web dan aplikasi mobile.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                background: active === c ? 'linear-gradient(135deg, #00e5ff22, #7b5cff22)' : 'transparent',
                border: active === c ? '1px solid rgba(0,229,255,0.4)' : '1px solid rgba(255,255,255,0.08)',
                color: active === c ? '#00e5ff' : '#9ca3af',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group rounded-3xl p-6 flex flex-col transition-all duration-400 hover:-translate-y-2"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.border = `1px solid ${p.accent}40`;
                e.currentTarget.style.boxShadow = `0 20px 60px ${p.accent}10`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Media Preview */}
              <MediaPreview p={p} />

              {/* Category + Icon */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: `${p.accent}15`,
                    border: `1px solid ${p.accent}30`,
                    color: p.accent,
                  }}
                >
                  {p.category}
                </span>
                <span className="text-2xl">{p.icon}</span>
              </div>

              {/* Title + Desc */}
              <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-5">
                {p.desc}
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                {p.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="text-center p-2 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <p className="text-sm font-bold" style={{ color: p.accent }}>{m.val}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded-md"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#9ca3af',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="#contact">
            <button
              className="px-8 py-3.5 rounded-xl font-bold text-sm relative overflow-hidden group"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              <span className="absolute inset-0" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(0,229,255,0.06)', border: '1px solid rgba(0,229,255,0.2)' }} />
              <span className="relative text-white">Punya Proyek? Hubungi Kami →</span>
            </button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;