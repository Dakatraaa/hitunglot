"use client";
import { useAppStore, KalkulatorTab } from "@/store/useAppStore";
import AverageCalc from "@/components/calculators/AverageCalc";
import RightsCalc from "@/components/calculators/RightsCalc";
import RecoveryCalc from "@/components/calculators/RecoveryCalc";
import DividenCalc from "@/components/calculators/DividenCalc";
import AlokasiCalc from "@/components/calculators/AlokasiCalc";

interface KalkulatorPageProps {
  onGoKamus: () => void;
}

const TABS: { key: KalkulatorTab; label: string; color: string }[] = [
  { key: "average", label: "Average Saham", color: "#2D8A4E" },
  { key: "rights", label: "Rights Issue", color: "#7c3aed" },
  { key: "recovery", label: "Recovery", color: "#DC2626" },
  { key: "dividen", label: "Dividen Snowball", color: "#d97706" },
  { key: "alokasi", label: "Alokasi Dana", color: "#0369a1" },
];

const TAG_COLOR: Record<KalkulatorTab, string> = {
  average: "#2D8A4E", rights: "#7c3aed", recovery: "#DC2626", dividen: "#d97706", alokasi: "#0369a1",
};

function Sidebar({ onGoKamus }: { onGoKamus: () => void }) {
  const history = useAppStore((s) => s.history);
  const setActiveTab = useAppStore((s) => s.setActiveTab);

  return (
    <aside className="w-64 shrink-0 space-y-4">
      {/* Riwayat */}
      <div className="sketch-card p-4 space-y-3">
        <h3 className="text-xs font-bold text-[#1a1a1a] border-b border-gray-100 pb-2">
          Riwayat sesi ini
        </h3>
        {history.length === 0 ? (
          <p className="text-[11px] text-gray-400 font-caveat">Belum ada kalkulasi. Mulai hitung!</p>
        ) : (
          <div className="space-y-2">
            {history.map((h) => (
              <button
                key={h.id}
                onClick={() => setActiveTab(h.tab)}
                className="w-full text-left border border-gray-100 rounded-lg p-2.5 hover:border-gray-300 transition-colors bg-white"
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded text-white"
                    style={{ background: TAG_COLOR[h.tab] }}
                  >
                    {TABS.find((t) => t.key === h.tab)?.label}
                  </span>
                  <span className="text-[9px] text-gray-400">
                    {new Date(h.time).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 truncate">{h.label}</p>
                <p className="text-[11px] font-bold text-[#1a1a1a]">{h.result}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Kamus mini dengan link ke halaman kamus */}
      <div className="sketch-card p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <h3 className="text-xs font-bold text-[#1a1a1a]">Kamus istilah</h3>
          <button
            onClick={onGoKamus}
            className="flex items-center gap-1 text-[10px] font-medium hover:underline transition-colors group"
            style={{ color: "#2D8A4E" }}
          >
            Lihat semua
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M3 2L8 5.5L3 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <div className="space-y-2.5">
          {[
            { kata: "Average Down", def: "Beli saham tambahan di harga lebih rendah untuk turunkan harga rata-rata." },
            { kata: "BEP", def: "Harga saham yang harus dicapai agar posisi tidak untung tidak rugi." },
            { kata: "HMETD", def: "Hak pemegang saham lama untuk beli saham baru di harga exercise." },
            { kata: "TERP", def: "Harga teoritis saham setelah tanggal ex-rights." },
            { kata: "Floating Loss", def: "Kerugian yang belum direalisasikan — posisi merah tapi belum dijual." },
            { kata: "Cutloss", def: "Menjual saham saat rugi untuk membatasi kerugian lebih lanjut." },
          ].map((k) => (
            <div key={k.kata}>
              <p className="text-[11px] font-bold text-[#1a1a1a]">{k.kata}</p>
              <p className="text-[10px] text-gray-500 leading-relaxed">{k.def}</p>
            </div>
          ))}
        </div>
        <button
          onClick={onGoKamus}
          className="w-full text-center text-[11px] font-medium py-2 border border-dashed border-gray-300 rounded-lg hover:border-[#2D8A4E] transition-colors flex items-center justify-center gap-1.5 group"
          style={{ color: "#2D8A4E" }}
        >
          Buka Kamus Lengkap
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="group-hover:translate-x-0.5 transition-transform">
            <path d="M3 2L9 6L3 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </aside>
  );
}

export default function KalkulatorPage({ onGoKamus }: KalkulatorPageProps) {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);

  const calcMap: Record<KalkulatorTab, React.ReactNode> = {
    average: <AverageCalc />,
    rights: <RightsCalc />,
    recovery: <RecoveryCalc />,
    dividen: <DividenCalc />,
    alokasi: <AlokasiCalc />,
  };

  return (
    <div className="min-h-screen bg-[#f5f5f2]">
      {/* Tab bar */}
      <div className="bg-white border-b-2 border-[#1a1a1a] sticky top-14 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-2">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`px-3 py-1.5 rounded-full border-[1.5px] text-[11px] font-medium whitespace-nowrap transition-all ${
                  activeTab === t.key
                    ? "text-white border-transparent"
                    : "bg-white text-gray-500 border-[#1a1a1a] hover:text-[#1a1a1a]"
                }`}
                style={
                  activeTab === t.key
                    ? { background: t.color, boxShadow: "2px 2px 0 #1a1a1a" }
                    : {}
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex gap-6">
        <main className="flex-1 min-w-0">
          <div className="sketch-card p-5 sm:p-6">
            {calcMap[activeTab]}
          </div>
        </main>
        <div className="hidden lg:block">
          <Sidebar onGoKamus={onGoKamus} />
        </div>
      </div>
    </div>
  );
}
