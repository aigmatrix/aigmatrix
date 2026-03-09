import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const progress = Math.min(Math.max((scrollY - 20) / 100, 0), 1);
  const isScrolled = scrollY > 20;

  const navLinks = ["Home", "Services", "Portfolio", "About", "Contact"];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backdropFilter: isScrolled ? `blur(20px) saturate(180%)` : "none",
        WebkitBackdropFilter: isScrolled ? `blur(20px) saturate(180%)` : "none",
        background: isScrolled
          ? `rgba(7,7,26,${0.75 + progress * 0.15})`
          : "transparent",
        borderBottom: isScrolled ? `1px solid rgba(0,229,255,${0.06 + progress * 0.06})` : "1px solid transparent",
        transition: "all 0.4s ease",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/logo.png"
              alt="Aigmatrix Logo"
              className="h-9 w-9 object-contain rounded-lg"
            />
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Aig<span style={{ color: '#00e5ff' }}>matrix</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 group"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute inset-0 rounded-lg bg-white/0 group-hover:bg-white/5 transition-all duration-200" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#contact">
              <button
                className="relative px-5 py-2 rounded-lg text-sm font-semibold overflow-hidden group"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
                <span className="relative text-white">Start a Project</span>
              </button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-6 border-t border-white/10 pt-4">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 px-2 text-gray-300 hover:text-cyan-400 transition-colors font-medium"
              >
                {item}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              <button className="mt-4 w-full py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-sm">
                Start a Project
              </button>
            </a>
          </div>
        )}
      </div>

      {/* Gradient line */}
      {isScrolled && <div className="gradient-line" />}
    </nav>
  );
};

export default Navbar;