"use client";
import { useState } from "react";
import { ViewType } from "@/app/page";

interface NavbarProps {
  view: ViewType;
  onGoLanding: () => void;
  onGoKamus: () => void;
  onGoKalkulator: () => void;
}

// SVG logo icon untuk HitungLot
function HitungLotIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="26" height="26" rx="6" fill="#f0faf4" stroke="#1a1a1a" strokeWidth="1.5"/>
      <rect x="5" y="5" width="8" height="8" rx="1.5" fill="#2D8A4E" stroke="#1a1a1a" strokeWidth="1"/>
      <rect x="15" y="5" width="8" height="8" rx="1.5" fill="white" stroke="#1a1a1a" strokeWidth="1"/>
      <rect x="5" y="15" width="8" height="8" rx="1.5" fill="white" stroke="#1a1a1a" strokeWidth="1"/>
      <rect x="15" y="15" width="8" height="8" rx="1.5" fill="white" stroke="#1a1a1a" strokeWidth="1"/>
      <line x1="17" y1="19" x2="21" y2="19" stroke="#2D8A4E" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="19" y1="17" x2="19" y2="21" stroke="#2D8A4E" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="7" y1="17" x2="11" y2="21" stroke="#6b7280" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="11" y1="17" x2="7" y2="21" stroke="#6b7280" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export default function Navbar({ view, onGoLanding, onGoKamus, onGoKalkulator }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    {
      label: "Kalkulator",
      onClick: view === "landing" ? onGoKalkulator : onGoLanding,
      title: view === "landing" ? "Buka kalkulator" : "Kembali ke beranda",
    },
    { label: "Kamus", onClick: onGoKamus },
    {
      label: "Tentang",
      onClick: onGoLanding,
      scrollTo: "cara-pakai",
    },
  ];

  const handleTentang = () => {
    onGoLanding();
    setTimeout(() => {
      document.getElementById("cara-pakai")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <nav className="bg-white border-b-2 border-[#1a1a1a] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={onGoLanding}
          className="flex items-center gap-2 font-bold tracking-tight select-none hover:opacity-80 transition-opacity"
        >
          <HitungLotIcon />
          <span className="text-lg">
            <span style={{ color: "#2D8A4E" }}>Hitung</span>
            <span style={{ color: "#1a1a1a" }}>Lot</span>
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <button
            onClick={view === "landing" ? onGoKalkulator : onGoLanding}
            className="text-xs font-medium text-gray-500 px-3 py-2 rounded-md hover:text-[#1a1a1a] hover:bg-gray-50 transition-colors"
          >
            {view === "landing" ? "Kalkulator" : "Beranda"}
          </button>
          <button
            onClick={onGoKamus}
            className={`text-xs font-medium px-3 py-2 rounded-md hover:bg-gray-50 transition-colors ${
              view === "kamus" ? "text-[#2D8A4E] font-bold" : "text-gray-500 hover:text-[#1a1a1a]"
            }`}
          >
            Kamus
          </button>
          <button
            onClick={handleTentang}
            className="text-xs font-medium text-gray-500 px-3 py-2 rounded-md hover:text-[#1a1a1a] hover:bg-gray-50 transition-colors"
          >
            Tentang
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t-2 border-[#1a1a1a] bg-white px-4 py-3 flex flex-col gap-1">
          <button
            onClick={() => { setMenuOpen(false); view === "landing" ? onGoKalkulator() : onGoLanding(); }}
            className="text-sm font-medium text-gray-600 py-2.5 border-b border-gray-100 text-left"
          >
            {view === "landing" ? "Kalkulator" : "Beranda"}
          </button>
          <button
            onClick={() => { setMenuOpen(false); onGoKamus(); }}
            className="text-sm font-medium text-gray-600 py-2.5 border-b border-gray-100 text-left"
          >
            Kamus
          </button>
          <button
            onClick={() => { setMenuOpen(false); handleTentang(); }}
            className="text-sm font-medium text-gray-600 py-2.5 text-left"
          >
            Tentang
          </button>
        </div>
      )}
    </nav>
  );
}
