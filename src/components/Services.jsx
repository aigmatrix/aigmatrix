const services = [
  {
    icon: "🧠",
    title: "AI & Computer Vision",
    desc: "Sistem deteksi, klasifikasi, dan pelacakan objek cerdas menggunakan YOLO dan deep learning untuk aplikasi industri, lalu lintas, dan keamanan.",
    features: ["Object Detection (YOLO v26)", "Speed Estimation & Tracking", "Edge AI Deployment", "Custom Model Training"],
    accent: "#00e5ff",
    grad: "from-cyan-500/10 to-transparent",
  },
  {
    icon: "📡",
    title: "IoT & Embedded Systems",
    desc: "Arsitektur IoT end-to-end — mulai dari firmware mikrokontroler hingga integrasi cloud, dashboard real-time, dan jaringan sensor industri.",
    features: ["ESP32 / Jetson Nano", "MQTT & WebSocket", "Real-time Dashboards", "Industrial Automation"],
    accent: "#7b5cff",
    grad: "from-purple-500/10 to-transparent",
  },
  {
    icon: "🌐",
    title: "Web Development",
    desc: "Aplikasi web modern dan berperforma tinggi — dari company profile hingga platform SaaS kompleks dengan UI bersih dan infrastruktur backend yang solid.",
    features: ["React / Next.js", "REST API & Databases", "Company Profiles", "Custom Web Apps"],
    accent: "#3b82f6",
    grad: "from-blue-500/10 to-transparent",
  },
  {
    icon: "📱",
    title: "Mobile Applications",
    desc: "Aplikasi mobile cross-platform untuk Android dan iOS menggunakan Flutter — dari tools bisnis UMKM hingga aplikasi IoT companion dengan sinkronisasi real-time.",
    features: ["Flutter / Dart", "Android & iOS", "Real-time Sync", "UMKM / Business Apps"],
    accent: "#22c55e",
    grad: "from-green-500/10 to-transparent",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-32 scroll-mt-20"
      style={{ background: 'linear-gradient(180deg, #07071a 0%, #0a0a22 100%)' }}
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div className="flex items-center gap-3 mb-6">
          <div className="gradient-line w-12" style={{ height: '1px' }} />
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Keahlian Kami</span>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 items-end">
          <div>
            <h2 className="text-5xl font-black text-white leading-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Apa yang Kami<br />
              <span style={{
                background: 'linear-gradient(135deg, #00e5ff, #7b5cff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Bangun Untuk Anda</span>
            </h2>
          </div>
          <div>
            <p className="text-gray-400 text-lg leading-relaxed">
              Dari sistem AI surveillance hingga platform web dan mobile full-stack — kami menghadirkan solusi teknologi end-to-end yang berkembang bersama bisnis Anda.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card rounded-3xl p-8 group cursor-default"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* Icon + accent glow */}
              <div className="relative inline-block mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{
                    background: `${s.accent}18`,
                    border: `1px solid ${s.accent}30`,
                  }}
                >
                  {s.icon}
                </div>
                <div
                  className="absolute inset-0 rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: s.accent }}
                />
              </div>

              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {s.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {s.desc}
              </p>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-2">
                {s.features.map((f) => (
                  <span
                    key={f}
                    className="text-xs font-medium px-3 py-1 rounded-full"
                    style={{
                      background: `${s.accent}12`,
                      border: `1px solid ${s.accent}25`,
                      color: s.accent,
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>

              {/* Bottom accent line on hover */}
              <div
                className="mt-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, ${s.accent}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;