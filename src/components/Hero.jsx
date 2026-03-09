import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const useRandomValue = (min, max, interval, decimals = 0) => {
  const [value, setValue] = useState(() =>
    parseFloat((Math.random() * (max - min) + min).toFixed(decimals))
  );
  const [prev, setPrev] = useState(null);
  useEffect(() => {
    const tick = () => {
      setValue((old) => {
        setPrev(old);
        const delta = (Math.random() - 0.5) * (max - min) * 0.3;
        const next = Math.min(max, Math.max(min, old + delta));
        return parseFloat(next.toFixed(decimals));
      });
    };
    const jitter = interval + Math.random() * (interval * 0.4);
    const id = setInterval(tick, jitter);
    return () => clearInterval(id);
  }, [min, max, interval, decimals]);
  return { value, prev };
};

const useRandomBars = (count, interval) => {
  const [bars, setBars] = useState(() =>
    Array.from({ length: count }, () => Math.floor(Math.random() * 60 + 25))
  );
  useEffect(() => {
    const id = setInterval(() => {
      setBars((old) =>
        old.map((v) => {
          const delta = (Math.random() - 0.5) * 25;
          return Math.min(95, Math.max(15, Math.round(v + delta)));
        })
      );
    }, interval);
    return () => clearInterval(id);
  }, [count, interval]);
  return bars;
};

const AnimatedNumber = ({ value, decimals = 0, className = "" }) => {
  const [display, setDisplay] = useState(value);
  const rafRef = useRef(null);
  useEffect(() => {
    const start = display;
    const end = value;
    const duration = 800;
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const current = start + (end - start) * ease;
      setDisplay(parseFloat(current.toFixed(decimals)));
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);
  return <span className={className}>{display}</span>;
};

const RadarPulse = () => (
  <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full opacity-40">
    {[35, 65, 95].map((r, i) => (
      <motion.circle key={r} cx="100" cy="100" r={r}
        fill="none" stroke="#00e5ff" strokeWidth="0.8"
        animate={{ opacity: [0.8, 0, 0.8], scale: [1, 1.12, 1] }}
        transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
        style={{ transformOrigin: "100px 100px" }}
      />
    ))}
    <motion.line x1="100" y1="100" x2="100" y2="5"
      stroke="#00e5ff" strokeWidth="1.2"
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "100px 100px" }}
    />
    <motion.path d="M100 100 L100 5 A95 95 0 0 1 160 160 Z"
      fill="url(#sweepCyan)" opacity={0.15}
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "100px 100px" }}
    />
    <defs>
      <radialGradient id="sweepCyan" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

const LiveWave = ({ speed }) => {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    let frame;
    const tick = () => { setPhase((p) => p + 0.06); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const amplitude = 6 + ((speed - 30) / 20) * 6;
  const points = Array.from({ length: 13 }, (_, i) => {
    const x = (i / 12) * 120;
    const y = 15 + Math.sin(i * 0.9 + phase) * amplitude;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 120 30" className="w-full h-7">
      <polyline points={points} fill="none" stroke="#00e5ff" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const LiveBarChart = ({ bars }) => {
  const colors = ["#00e5ff","#7b5cff","#00e5ff","#3b82f6","#7b5cff","#00e5ff","#3b82f6"];
  return (
    <div className="flex items-end gap-1 h-10">
      {bars.map((h, i) => (
        <motion.div key={i} className="flex-1 rounded-sm"
          style={{ backgroundColor: colors[i] }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

const ParticleCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.2 + 0.3, a: Math.random() * 0.35 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,255,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++)
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,229,255,${0.06 * (1 - d / 120)})`; ctx.lineWidth = 0.5; ctx.stroke();
          }
        }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-50" style={{ zIndex: 0 }} />;
};

const Hero = () => {
  const speed     = useRandomValue(30, 50, 2200, 1);
  const bars      = useRandomBars(7, 2800);
  const cpu       = useRandomValue(30, 88, 2500);
  const ram       = useRandomValue(30, 75, 3100);
  const net       = useRandomValue(45, 95, 1900);
  const isSpeedUp = speed.value >= (speed.prev ?? speed.value);

  const systemStats = [
    { label: "CPU", data: cpu,  color: "#00e5ff" },
    { label: "RAM", data: ram,  color: "#7b5cff" },
    { label: "NET", data: net,  color: "#3b82f6" },
  ];

  const services = ["AI Solutions", "Computer Vision", "IoT Systems", "Web Development", "Mobile Apps"];
  const [activeService, setActiveService] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setActiveService(s => (s + 1) % services.length), 2000);
    return () => clearInterval(iv);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #07071a 0%, #0d0d2e 50%, #07071a 100%)' }}
    >
      <ParticleCanvas />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.06), transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(123,92,255,0.06), transparent)' }} />

      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px', zIndex: 0,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-16 items-center w-full">

        {/* ── LEFT ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-8"
            style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.2)', borderRadius: '999px', padding: '6px 16px' }}>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Web, AI & Automation Solutions</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-black leading-none tracking-tight text-white mb-2"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>We Build</h1>
          <h1 className="text-5xl lg:text-7xl font-black leading-none tracking-tight mb-2"
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              background: 'linear-gradient(135deg, #00e5ff 0%, #7b5cff 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>We Create.</h1>
          <h1 className="text-3xl lg:text-5xl font-black leading-none tracking-tight text-white mb-8 whitespace-nowrap"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>We Help Everyone Grow.</h1>

          {/* Rotating service */}
          <div className="flex items-center gap-3 mb-8 h-8">
            <span className="text-gray-400 text-sm">Spesialis di bidang</span>
            <motion.span
              key={activeService}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-semibold text-cyan-400"
            >
              {services[activeService]} →
            </motion.span>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed max-w-lg mb-10">
            Aigmatrix hadir sebagai rekan inovasi bagi UMKM dan startup kecil yang ingin bertumbuh tanpa khawatir soal biaya mahal. Kami menyediakan layanan pengembangan sistem cerdas dari website, aplikasi, hingga teknologi AI vision dengan harga yang ramah di kantong namun tetap mengutamakan kualitas dan kepercayaan. Karena kami percaya, usaha kecil juga berhak punya teknologi dan branding yang bikin usaha mereka lebih dikenal banyak orang.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#portfolio">
              <button className="relative px-7 py-3.5 rounded-xl text-sm font-bold overflow-hidden group"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600" />
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity blur-sm" />
                <span className="relative text-white flex items-center gap-2">
                  Lihat Karya Kami
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </a>
            <a href="#contact">
              <button className="px-7 py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:bg-white/5"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', border: '1px solid rgba(255,255,255,0.12)' }}>
                Minta Penawaran
              </button>
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-14 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            {[{ val: "20+", label: "Proyek Selesai" }, { val: "15+", label: "Klien Puas" }, { val: "4", label: "Layanan Utama" }].map((s) => (
              <div key={s.label}>
                <p className="stat-number text-3xl font-black">{s.val}</p>
                <p className="text-gray-500 text-xs mt-1 font-medium tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── RIGHT: macOS Window Dark ── */}
        <motion.div
          className="hidden lg:block relative"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          style={{ transform: 'translateY(-80px)' }}
        >
          {/* Window */}
          <div className="relative rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(10,10,28,0.9)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,229,255,0.06), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {/* macOS bar */}
            <div className="flex items-center gap-2 px-5 py-3.5"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.03)' }}>
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="ml-4 text-xs text-gray-500 font-medium tracking-widest uppercase">
                Aigmatrix — IoT Command Center
              </span>
              <div className="ml-auto flex items-center gap-1.5">
                <motion.span className="w-1.5 h-1.5 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
                <span className="text-xs text-green-400 font-semibold tracking-wide">LIVE</span>
              </div>
            </div>

            {/* 2x2 Grid */}
            <div className="p-4 grid grid-cols-2 gap-3">

              <div className="relative rounded-xl overflow-hidden flex items-center justify-center"
                style={{ background: 'rgba(0,229,255,0.03)', border: '1px solid rgba(0,229,255,0.1)', minHeight: '130px' }}>
                <RadarPulse />
                <div className="relative z-10 text-center">
                  <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-1">Sensor Grid</p>
                  <p className="text-2xl font-bold text-white">24<span className="text-sm text-gray-600">/24</span></p>
                  <p className="text-xs text-gray-500 mt-0.5">nodes online</p>
                </div>
              </div>

              <div className="rounded-xl flex flex-col justify-between p-3"
                style={{ background: 'rgba(0,229,255,0.03)', border: '1px solid rgba(0,229,255,0.08)' }}>
                <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">Vehicle Speed</p>
                <div>
                  <p className="text-2xl font-bold text-white tabular-nums">
                    <AnimatedNumber value={speed.value} decimals={1} />
                    <span className="text-sm font-normal text-gray-500"> km/h</span>
                  </p>
                  <LiveWave speed={speed.value} />
                </div>
                <motion.p
                  key={isSpeedUp ? "up" : "down"}
                  initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                  className={`text-xs font-semibold ${isSpeedUp ? "text-green-400" : "text-red-400"}`}
                >
                  {isSpeedUp ? "↑" : "↓"} {Math.abs(speed.value - (speed.prev ?? speed.value)).toFixed(1)} km/h
                </motion.p>
              </div>

              <div className="rounded-xl flex flex-col justify-between p-3"
                style={{ background: 'rgba(123,92,255,0.04)', border: '1px solid rgba(123,92,255,0.1)' }}>
                <div className="flex justify-between items-start">
                  <p className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Traffic Flow</p>
                  <motion.span key={bars[3]} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="text-xs text-purple-400 font-mono font-semibold">
                    {bars[3]} v/h
                  </motion.span>
                </div>
                <LiveBarChart bars={bars} />
                <p className="text-xs text-gray-500">vehicles / hour</p>
              </div>

              <div className="rounded-xl flex flex-col gap-2 p-3"
                style={{ background: 'rgba(34,197,94,0.03)', border: '1px solid rgba(34,197,94,0.08)' }}>
                <p className="text-xs font-semibold text-green-400 uppercase tracking-widest">System</p>
                {systemStats.map(({ label, data, color }) => (
                  <div key={label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-500 font-medium">{label}</span>
                      <motion.span key={data.value} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                        className="text-xs text-white font-semibold tabular-nums">
                        <AnimatedNumber value={data.value} />%
                      </motion.span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <motion.div className="h-1.5 rounded-full"
                        style={{ backgroundColor: color }}
                        animate={{ width: `${data.value}%` }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Floating Card: AI Computer Vision */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 right-4 flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl z-10"
            style={{
              background: 'linear-gradient(135deg, rgba(0,229,255,0.9), rgba(123,92,255,0.9))',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="text-base">🤖</span>
            <div>
              <p className="text-xs font-bold text-white leading-none">AI Computer Vision</p>
              <p className="text-xs text-white/70 mt-0.5">YOLO v26 active</p>
            </div>
          </motion.div>

          {/* Floating Card: IoT Device */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -right-8 top-1/3 flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl z-10"
            style={{
              background: 'linear-gradient(135deg, rgba(0,200,255,0.85), rgba(14,116,144,0.85))',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="text-base">📡</span>
            <div>
              <p className="text-xs font-bold text-white leading-none">IoT Device</p>
              <p className="text-xs text-white/70 mt-0.5">24 connected</p>
            </div>
          </motion.div>

          {/* Floating Card: Real-Time Data */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-8 left-6 flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl z-10"
            style={{
              background: 'linear-gradient(135deg, rgba(34,197,94,0.9), rgba(5,150,105,0.9))',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="text-base">⚡</span>
            <div>
              <p className="text-xs font-bold text-white leading-none">Real-Time Data</p>
              <motion.p key={Math.round(net.value)} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }}
                className="text-xs text-white/70 mt-0.5">
                {Math.round(8 + (net.value / 95) * 20)}ms latency
              </motion.p>
            </div>
          </motion.div>

        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #07071a, transparent)' }} />

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gray-600 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;