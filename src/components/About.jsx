const techStack = [
  { name: "Python", cat: "AI / Backend" },
  { name: "YOLO v26", cat: "Computer Vision" },
  { name: "React", cat: "Frontend" },
  { name: "Next.js", cat: "Frontend" },
  { name: "Flutter", cat: "Mobile" },
  { name: "Node.js", cat: "Backend" },
  { name: "ESP32", cat: "Embedded" },
  { name: "Jetson Nano", cat: "Edge AI" },
  { name: "TailwindCSS", cat: "Styling" },
  { name: "Firebase", cat: "Cloud" },
  { name: "FastAPI", cat: "API" },
  { name: "OpenCV", cat: "Vision" },
];

const values = [
  {
    icon: "⚡",
    title: "Cepat & Presisi",
    desc: "Kami deliver cepat tanpa mengorbankan kualitas. Setiap sistem diuji, dioptimalkan, dan siap produksi.",
  },
  {
    icon: "🔗",
    title: "End-to-End Ownership",
    desc: "Dari hardware hingga UI, kami menangani full stack sehingga proyek Anda punya satu mitra yang bertanggung jawab.",
  },
  {
    icon: "🧩",
    title: "Solusi Kustom",
    desc: "Tidak ada template. Setiap proyek dirancang dari nol sesuai kebutuhan teknis dan bisnis Anda yang spesifik.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-32 scroll-mt-20"
      style={{ background: 'linear-gradient(180deg, #07071a 0%, #0a0a22 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="gradient-line w-12" style={{ height: '1px' }} />
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Tentang Kami</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <h2 className="text-5xl font-black text-white leading-tight mb-8" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Kenalan Sama<br />
              <span style={{
                background: 'linear-gradient(135deg, #00e5ff, #7b5cff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Aigmatrix</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              Aigmatrix adalah studio pengembangan website dan aplikasi yang diperkuat oleh riset dan implementasi teknologi mutakhir: Artificial Intelligence, Computer Vision, Internet of Things, dan sistem embedded berbasis mikrokontroler.
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              Dengan latar belakang para engineer di bidang full-stack development, embedded systems, dan computer vision, kami menjembatani riset akademis dengan solusi industri yang siap pakai. Kami merancang sistem yang utuh dari perangkat fisik hingga pengalaman pengguna yang mulus dan estetis.
            </p>

            {/* Values */}
            <div className="space-y-5">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="flex gap-4 p-5 rounded-2xl"
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <span className="text-2xl flex-shrink-0 mt-0.5">{v.icon}</span>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                      {v.title}
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            {/* Tech Stack */}
            <div
              className="rounded-3xl p-8 mb-6"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <h3 className="text-white font-bold mb-6 text-sm tracking-widest uppercase"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((t) => (
                  <div
                    key={t.name}
                    className="flex flex-col items-center px-3 py-2 rounded-xl group cursor-default"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(0,229,255,0.3)';
                      e.currentTarget.style.background = 'rgba(0,229,255,0.06)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    }}
                  >
                    <span className="text-white text-xs font-semibold">{t.name}</span>
                    <span className="text-gray-500 text-xs">{t.cat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div
              className="rounded-3xl p-8"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <h3 className="text-white font-bold mb-6 text-sm tracking-widest uppercase"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Proses Kami
              </h3>
              <div className="space-y-4">
                {[
                  { step: "01", label: "Diskusi & Perencanaan", color: "#00e5ff" },
                  { step: "02", label: "Desain Arsitektur", color: "#7b5cff" },
                  { step: "03", label: "Pengembangan & Testing", color: "#3b82f6" },
                  { step: "04", label: "Deploy & Serah Terima", color: "#22c55e" },
                ].map((p, i) => (
                  <div key={p.step} className="flex items-center gap-4">
                    <div className="relative">
                      <span
                        className="text-xs font-black w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${p.color}18`,
                          border: `1px solid ${p.color}40`,
                          color: p.color,
                          fontFamily: 'Plus Jakarta Sans, sans-serif',
                        }}
                      >
                        {p.step}
                      </span>
                      {i < 3 && (
                        <div
                          className="absolute top-full left-1/2 -translate-x-1/2 w-px h-4 mt-0.5"
                          style={{ background: `${p.color}30` }}
                        />
                      )}
                    </div>
                    <span className="text-gray-300 text-sm font-medium">{p.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;