import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div
          className="text-2xl font-black tracking-wide"
          style={{
            fontFamily: "'Noto Sans Malayalam', sans-serif",
            background: "linear-gradient(135deg, #ff4500 0%, #ff8c00 60%, #ffd000 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          നുണേശൻ
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-white text-lg font-bold hover:text-orange-400 transition-colors duration-200"
            style={{ fontFamily: "'Noto Sans Malayalam', sans-serif" }}
          >
            ഹോം
          </a>
          <a
            href="#"
            className="text-white text-lg font-bold hover:text-orange-400 transition-colors duration-200"
            style={{ fontFamily: "'Noto Sans Malayalam', sans-serif" }}
          >
            നുണകൾ
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white" />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black/95 px-6 py-4 flex flex-col gap-4 border-t border-white/10">
          <a
            href="#"
            className="text-white text-xl font-bold hover:text-orange-400 transition-colors"
            style={{ fontFamily: "'Noto Sans Malayalam', sans-serif" }}
            onClick={() => setMenuOpen(false)}
          >
            ഹോം
          </a>
          <a
            href="#"
            className="text-white text-xl font-bold hover:text-orange-400 transition-colors"
            style={{ fontFamily: "'Noto Sans Malayalam', sans-serif" }}
            onClick={() => setMenuOpen(false)}
          >
            നുണകൾ
          </a>
        </div>
      )}
    </nav>
  );
}
