"use client";
import { useRef, useState } from "react";
import { KalkulatorTab } from "@/store/useAppStore";

const KALKULATORS = [
  {
    key: "average" as KalkulatorTab,
    name: "Average Saham",
    desc: "Hitung harga rata-rata baru setelah membeli saham tambahan. Lengkap dengan simulasi \"bagaimana kalau tidak average?\" untuk mempertimbangkan opportunity cost sebelum averaging down.",
    tags: ["Average down", "BEP calculator", "Floating loss"],
    color: "#2D8A4E", bg: "#f0faf4", tagBg: "#f0faf4", tagColor: "#1a5c35", tagBorder: "#2D8A4E",
  },
  {
    key: "rights" as KalkulatorTab,
    name: "Rights Issue",
    desc: "Hitung HMETD yang kamu peroleh, TERP (harga teoritis saham setelah ex-rights), dan bandingkan keputusan menebus vs menjual rights agar tidak rugi akibat dilusi kepemilikan.",
    tags: ["HMETD", "TERP", "Dilusi saham"],
    color: "#7c3aed", bg: "#f5f3ff", tagBg: "#f5f3ff", tagColor: "#5b21b6", tagBorder: "#7c3aed",
  },
  {
    key: "recovery" as KalkulatorTab,
    name: "Recovery",
    desc: "Hitung berapa persen gain yang dibutuhkan untuk balik modal setelah cutloss. Lihat tabel asimetri — fakta bahwa rugi 50% butuh gain 100% sering mengejutkan investor ritel.",
    tags: ["Cutloss", "Gain required", "Loss recovery"],
    color: "#DC2626", bg: "#fff1f2", tagBg: "#fff1f2", tagColor: "#991b1b", tagBorder: "#DC2626",
  },
  {
    key: "dividen" as KalkulatorTab,
    name: "Dividen Snowball",
    desc: "Proyeksikan snowball effect dividen selama 10 tahun dan lihat kapan dividen tahunanmu cukup untuk beli minimal 1 lot saham baru secara otomatis tanpa tambah modal.",
    tags: ["Snowball effect", "Yield on Cost", "Proyeksi 10 thn"],
    color: "#d97706", bg: "#fffbeb", tagBg: "#fffbeb", tagColor: "#92400e", tagBorder: "#d97706",
  },
  {
    key: "alokasi" as KalkulatorTab,
    name: "Alokasi Dana",
    desc: "Simulasikan pembagian modal ke 4 strategi — Defensif, Growth, Turnaround, dan Spekulatif — dengan estimasi return per strategi dan 3 skenario pasar: bearish, base, dan bullish.",
    tags: ["Diversifikasi", "4 strategi IDX", "Risk/Reward"],
    color: "#0369a1", bg: "#e0f2fe", tagBg: "#e0f2fe", tagColor: "#0c4a6e", tagBorder: "#0369a1",
  },
];

interface LandingPageProps {
  onEnter: (tab: KalkulatorTab) => void;
  onGoKamus: () => void;
}

export default function LandingPage({ onEnter, onGoKamus }: LandingPageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const CARD_W = 300;
  const GAP = 16;
  const STEP = CARD_W + GAP;
  const MAX = KALKULATORS.length - 1;

  const goTo = (idx: number) => {
    const next = Math.max(0, Math.min(idx, MAX));
    setCurrent(next);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${next * STEP}px)`;
    }
  };

  const onDragEnd = (offset: number) => {
    if (offset < -60) goTo(current + 1);
    else if (offset > 60) goTo(current - 1);
    else goTo(current);
  };

  const scrollToKalkulator = () => {
    document.getElementById("kalkulator-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f2]">

      {/* ── HERO ── */}
      <section className="bg-white border-b-2 border-[#1a1a1a] py-14 px-4 text-center relative overflow-hidden">
        <div
          className="inline-flex items-center gap-2 border-[1.5px] rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider mb-5"
          style={{ background: "#f0faf4", color: "#1a5c35", borderColor: "#2D8A4E" }}
        >
          Kalkulator Saham Indonesia
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] tracking-tight leading-tight mb-4">
          Investasi lebih <span style={{ color: "#2D8A4E" }}>rasional</span>,<br />bukan sekadar hype
        </h1>
        <p className="text-sm text-gray-500 max-w-lg mx-auto mb-8 leading-relaxed">
          5 kalkulator gratis untuk bantu kamu membuat keputusan investasi yang lebih cerdas — dari average down sampai simulasi dividen snowball.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button className="btn-primary text-sm" onClick={() => onEnter("average")}>
            Mulai hitung sekarang
          </button>
          {/* Lihat fitur → scroll ke section kalkulator */}
          <button className="btn-secondary text-sm" onClick={scrollToKalkulator}>
            Lihat fitur ↓
          </button>
        </div>
        <p className="font-caveat text-xs text-gray-400 mt-4">100% gratis · tanpa login · tanpa iklan</p>
      </section>

      {/* ── STATS ── */}
      <div className="bg-[#f5f5f2] border-b-2 border-[#1a1a1a] grid grid-cols-2 sm:grid-cols-4">
        {[
          { val: "5", label: "Kalkulator tersedia" },
          { val: "100%", label: "Gratis selamanya" },
          { val: "0", label: "Perlu login/daftar" },
          { val: "IDX", label: "Khusus pasar Indonesia" },
        ].map((s) => (
          <div key={s.label} className="py-4 px-3 text-center border-r border-gray-200 last:border-r-0">
            <p className="text-xl font-bold" style={{ color: "#2D8A4E" }}>{s.val}</p>
            <p className="text-[10px] text-gray-400 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── 5 KALKULATOR CAROUSEL ── */}
      <section id="kalkulator-section" className="py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-7">
            <p className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: "#2D8A4E" }}>
              5 kalkulator utama
            </p>
            <h2 className="text-2xl font-bold text-[#1a1a1a] tracking-tight mb-2">
              Pilih kalkulator yang kamu butuhkan
            </h2>
            <p className="text-xs text-gray-500">
              Geser kartu atau klik tombol navigasi · Klik &quot;Buka&quot; untuk langsung mulai
            </p>
          </div>

          {/* Carousel track */}
          <div className="overflow-hidden rounded-xl">
            <div
              ref={trackRef}
              className="flex gap-4"
              style={{
                transition: "transform 420ms cubic-bezier(.25,.46,.45,.94)",
                willChange: "transform",
                paddingBottom: "4px",
              }}
              onMouseDown={(e) => {
                setIsDragging(true);
                setDragStart(e.clientX);
                if (trackRef.current) trackRef.current.style.transition = "none";
              }}
              onMouseMove={(e) => {
                if (!isDragging || !trackRef.current) return;
                const d = e.clientX - dragStart;
                trackRef.current.style.transform = `translateX(${-current * STEP + d}px)`;
              }}
              onMouseUp={(e) => {
                if (!isDragging) return;
                setIsDragging(false);
                if (trackRef.current)
                  trackRef.current.style.transition = "transform 420ms cubic-bezier(.25,.46,.45,.94)";
                onDragEnd(e.clientX - dragStart);
              }}
              onMouseLeave={() => {
                if (!isDragging) return;
                setIsDragging(false);
                if (trackRef.current) {
                  trackRef.current.style.transition = "transform 420ms cubic-bezier(.25,.46,.45,.94)";
                  trackRef.current.style.transform = `translateX(-${current * STEP}px)`;
                }
              }}
              onTouchStart={(e) => setDragStart(e.touches[0].clientX)}
              onTouchMove={(e) => {
                if (!trackRef.current) return;
                const d = e.touches[0].clientX - dragStart;
                trackRef.current.style.transform = `translateX(${-current * STEP + d}px)`;
              }}
              onTouchEnd={(e) => {
                if (trackRef.current)
                  trackRef.current.style.transition = "transform 420ms cubic-bezier(.25,.46,.45,.94)";
                onDragEnd(e.changedTouches[0].clientX - dragStart);
              }}
            >
              {KALKULATORS.map((k) => (
                <div
                  key={k.key}
                  className="flex-none rounded-xl border-2 border-[#1a1a1a] overflow-hidden bg-white transition-all hover:-translate-y-0.5 select-none"
                  style={{ width: `${CARD_W}px`, boxShadow: "3px 3px 0 #1a1a1a" }}
                >
                  <div className="h-1.5" style={{ background: k.color }} />
                  <div className="p-5 flex flex-col" style={{ minHeight: "280px" }}>
                    {/* Warna accent block pengganti icon/emoji */}
                    <div
                      className="w-10 h-10 rounded-lg border-2 border-[#1a1a1a] mb-4 flex items-center justify-center"
                      style={{ background: k.bg }}
                    >
                      <div className="w-4 h-4 rounded-sm" style={{ background: k.color }} />
                    </div>
                    <h3 className="text-sm font-bold text-[#1a1a1a] mb-2">{k.name}</h3>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-3 flex-1">{k.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {k.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-medium px-2 py-0.5 rounded border-[1.5px]"
                          style={{ background: k.tagBg, color: k.tagColor, borderColor: k.tagBorder }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      className="w-full rounded-md py-2.5 text-[11px] font-bold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                      style={{ background: k.color, boxShadow: "2px 2px 0 rgba(0,0,0,.2)" }}
                      onClick={() => onEnter(k.key)}
                    >
                      Buka kalkulator
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center justify-center gap-5 mt-5">
            <button
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              className="group w-10 h-10 bg-white border-2 border-[#1a1a1a] rounded-full flex items-center justify-center transition-all hover:bg-[#f0faf4] hover:border-[#2D8A4E] disabled:opacity-25 disabled:cursor-not-allowed"
              style={{ boxShadow: "2px 2px 0 #1a1a1a" }}
              aria-label="Sebelumnya"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1a1a1a] group-hover:text-[#2D8A4E] transition-colors" />
              </svg>
            </button>

            <div className="flex gap-2 items-center">
              {KALKULATORS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="h-2 rounded-full border-[1.5px] border-[#1a1a1a] transition-all duration-300"
                  style={{
                    width: i === current ? "24px" : "8px",
                    background: i === current ? "#2D8A4E" : "#d1d5db",
                  }}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(current + 1)}
              disabled={current === MAX}
              className="group w-10 h-10 bg-white border-2 border-[#1a1a1a] rounded-full flex items-center justify-center transition-all hover:bg-[#f0faf4] hover:border-[#2D8A4E] disabled:opacity-25 disabled:cursor-not-allowed"
              style={{ boxShadow: "2px 2px 0 #1a1a1a" }}
              aria-label="Berikutnya"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1a1a1a] group-hover:text-[#2D8A4E] transition-colors" />
              </svg>
            </button>
          </div>
          <p className="font-caveat text-xs text-center text-gray-400 mt-2">
            geser untuk melihat semua kalkulator
          </p>
        </div>
      </section>

      {/* ── CARA PAKAI ── id="cara-pakai" untuk anchor Tentang */}
      <section id="cara-pakai" className="bg-white border-y-2 border-[#1a1a1a] py-10 px-4">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <p className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: "#2D8A4E" }}>
            Cara pakai
          </p>
          <h2 className="text-xl font-bold text-[#1a1a1a]">Tiga langkah mudah</h2>
        </div>
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { num: "1", title: "Pilih kalkulator", desc: "Geser kartu dan pilih kalkulator yang sesuai kondisi investasimu." },
            { num: "2", title: "Masukkan angka", desc: "Input harga dan jumlah lot. Setiap field dilengkapi tooltip penjelasan.", active: true },
            { num: "3", title: "Dapat hasil & insight", desc: "Lihat hasil kalkulasi lengkap dengan insight yang mudah dipahami." },
          ].map((s) => (
            <div key={s.num} className="text-center p-4">
              <div
                className="w-8 h-8 border-2 border-[#1a1a1a] rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3"
                style={
                  s.active
                    ? { background: "#2D8A4E", color: "#fff", boxShadow: "2px 2px 0 #1a5c35" }
                    : { boxShadow: "2px 2px 0 #1a1a1a" }
                }
              >
                {s.num}
              </div>
              <h3 className="text-sm font-bold text-[#1a1a1a] mb-1.5">{s.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── KAMUS PROMO ── */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div
            className="bg-white border-2 border-[#1a1a1a] rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ boxShadow: "4px 4px 0 #1a1a1a" }}
          >
            <div>
              <h3 className="text-base font-bold text-[#1a1a1a] mb-1">Bingung dengan istilah saham?</h3>
              <p className="text-xs text-gray-500">
                Kamus lengkap istilah saham Indonesia — dari yang dasar sampai teknikal, lebih dari 30 istilah tersedia.
              </p>
            </div>
            <button
              onClick={onGoKamus}
              className="btn-secondary whitespace-nowrap shrink-0 text-sm"
            >
              Buka Kamus Istilah
            </button>
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER ── */}
      <div className="bg-[#f5f5f2] border-b border-gray-200 px-4 py-4">
        <div className="max-w-5xl mx-auto flex items-start gap-3">
          <div className="w-4 h-4 rounded-full border-[1.5px] border-gray-300 flex items-center justify-center text-[9px] text-gray-400 shrink-0 mt-0.5">
            !
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed">
            <strong className="text-gray-500">Disclaimer:</strong> HitungLot adalah alat bantu kalkulasi matematika —
            bukan rekomendasi investasi. Semua hasil kalkulasi bersifat edukatif dan tidak menjamin profit.
            Keputusan investasi sepenuhnya tanggung jawab pengguna.
          </p>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t-2 border-[#1a1a1a] px-4 py-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[10px] text-gray-400">HitungLot © 2025 · Kalkulator Saham Pintar Indonesia · Gratis selamanya</p>
          <div className="flex gap-4">
            <button onClick={onGoKamus} className="text-[10px] text-gray-500 underline hover:text-[#1a1a1a]">
              Kamus
            </button>
            <a href="#" className="text-[10px] text-gray-500 underline hover:text-[#1a1a1a]">Privacy Policy</a>
            <a href="#" className="text-[10px] text-gray-500 underline hover:text-[#1a1a1a]">Disclaimer</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
