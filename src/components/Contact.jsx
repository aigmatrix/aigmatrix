import { Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-32 scroll-mt-20"
      style={{ background: 'linear-gradient(180deg, #0a0a22 0%, #07071a 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="gradient-line w-12" style={{ height: '1px' }} />
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">Kontak Kami</span>
        </div>

        {/* CTA Headline */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-5xl font-black text-white leading-tight mb-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Siap Kembangkan Ide &<br />
              <span style={{
                background: 'linear-gradient(135deg, #00e5ff, #7b5cff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Inovasi untuk Bisnis Anda?</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              "Punya rencana bisnis yang jelas? Atau masih bingung mau mulai dari mana? Tenang, mari diskusi dulu. Aigmatrix siap bantu merancang dan mengeksekusi."
            </p>

            {/* Info */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-cyan-400 flex-shrink-0" />
                <span>Surabaya, East Java, Indonesia</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={16} className="text-cyan-400 flex-shrink-0" />
                <a href="https://wa.me/6287845333239" target="_blank" className="hover:text-cyan-400 transition-colors">
                  +62 878 4533 3239 (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-cyan-400 flex-shrink-0" />
                <a href="mailto:aigmatrix@gmail.com" className="hover:text-cyan-400 transition-colors">
                  aigmatrix@gmail.com
                </a>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/putragama", label: "LinkedIn", color: "#0077b5" },
                { icon: <Instagram size={18} />, href: "https://instagram.com/aigmatrix", label: "Instagram", color: "#e1306c" },
                { icon: <Mail size={18} />, href: "https://mail.google.com/mail/?view=cm&fs=1&to=aigmatrix@gmail.com", label: "Email", color: "#00e5ff" },
                { icon: <Phone size={18} />, href: "https://wa.me/6287845333239", label: "WhatsApp", color: "#25d366" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#9ca3af',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = s.color;
                    e.currentTarget.style.borderColor = `${s.color}40`;
                    e.currentTarget.style.background = `${s.color}12`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = '#9ca3af';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact Form Style Card */}
          <div
            className="rounded-3xl p-8"
            style={{
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <h3 className="text-white font-bold text-lg mb-6" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Kirim Pesan
            </h3>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-2 block">Nama Anda</label>
                  <input
                    type="text"
                    placeholder="Budi"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none focus:ring-1 transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      focusRingColor: '#00e5ff',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-2 block">Alamat Email</label>
                  <input
                    type="email"
                    placeholder="budi@gmail.com"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-xs font-medium mb-2 block">Layanan yang anda butuhkan</label>
                <select
                  className="w-full px-4 py-3 rounded-xl text-sm text-gray-300 outline-none transition-all appearance-none"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                >
                  <option value="" style={{ background: '#0d0d2e' }}>Pilih layanan...</option>
                  <option style={{ background: '#0d0d2e' }}>AI / Computer Vision</option>
                  <option style={{ background: '#0d0d2e' }}>IoT & Embedded Systems</option>
                  <option style={{ background: '#0d0d2e' }}>Web Development</option>
                  <option style={{ background: '#0d0d2e' }}>Mobile Application</option>
                  <option style={{ background: '#0d0d2e' }}>Lainnya / Kombinasi</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 text-xs font-medium mb-2 block">Detail Proyek</label>
                <textarea
                  rows={4}
                  placeholder="Ceritakan tentang proyek, tujuan, dan timeline Anda..."
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none resize-none transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                  onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                />
              </div>

              <a
                href="https://wa.me/6287845333239?text=Hi%20Aigmatrix!%20I%20am%20interested%20in%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
              >
                <button
                  className="w-full py-3.5 rounded-xl font-bold text-sm text-white relative overflow-hidden group"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600" />
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center justify-center gap-2">
                    Kirim via WhatsApp
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-20 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-gray-600 text-sm">
            © 2026 Aigmatrix. All rights reserved.
          </span>
          <span
            className="text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, #00e5ff, #7b5cff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
            }}
          >
            We Build. We Create. We Help Everyone Grow. ⚡
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;