"use client";
import { useState } from "react";
import InsightBox from "@/components/ui/InsightBox";
import { hitungAlokasi, formatRupiah, formatPersen, AlokasiResult } from "@/lib/calculations";
import { useAppStore } from "@/store/useAppStore";

const STRATEGI = [
  { key: "defensif", label: "Defensif", desc: "Blue chip, dividen stabil, risiko rendah", color: "#1d4ed8", bg: "#eff6ff", ret: "8–12%" },
  { key: "growth", label: "Growth", desc: "Saham tumbuh, reinvestasi laba, risiko sedang", color: "#2D8A4E", bg: "#f0faf4", ret: "15–25%" },
  { key: "turnaround", label: "Turnaround", desc: "Undervalued, pemulihan, risiko sedang-tinggi", color: "#d97706", bg: "#fffbeb", ret: "25–50%" },
  { key: "spekulatif", label: "Spekulatif", desc: "High risk high reward, hype, momentum", color: "#DC2626", bg: "#fff1f2", ret: "50%+ / bisa 0" },
];

export default function AlokasiCalc() {
  const addHistory = useAppStore((s) => s.addHistory);
  const [modal, setModal] = useState("");
  const [persen, setPersen] = useState({ defensif: 40, growth: 30, turnaround: 20, spekulatif: 10 });
  const [inputPersen, setInputPersen] = useState({ defensif: "40", growth: "30", turnaround: "20", spekulatif: "10" });
  const [result, setResult] = useState<AlokasiResult | null>(null);
  const [error, setError] = useState("");

  const total = Object.values(persen).reduce((a, b) => a + b, 0);
  const isValid = Math.abs(total - 100) < 0.01;

  const setP = (k: string, v: number) => {
    setPersen((p) => ({ ...p, [k]: v }));
  };

  const handleInput = (k: string, val: string) => {
    setInputPersen((p) => ({ ...p, [k]: val }));
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0 && num <= 100) {
      setP(k, num);
    }
  };

  const handleSlider = (k: string, v: number) => {
    setP(k, v);
    setInputPersen((p) => ({ ...p, [k]: String(v) }));
  };

  const hitung = () => {
    if (!modal || +modal <= 0) { setError("Modal wajib diisi"); return; }
    if (!isValid) { setError(`Total alokasi harus 100% (sekarang ${total.toFixed(1)}%)`); return; }
    setError("");
    const res = hitungAlokasi({ totalModal: +modal, ...persen });
    setResult(res);
    addHistory({
      tab: "alokasi",
      label: `Modal Rp ${(+modal / 1e6).toFixed(0)} jt, ${persen.defensif}/${persen.growth}/${persen.turnaround}/${persen.spekulatif}`,
      result: `Base return: ${formatPersen(res.skenario[1].total / +modal * 100)}`
    });
  };

  const reset = () => {
    setModal("");
    setPersen({ defensif: 40, growth: 30, turnaround: 20, spekulatif: 10 });
    setInputPersen({ defensif: "40", growth: "30", turnaround: "20", spekulatif: "10" });
    setResult(null);
    setError("");
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#1a1a1a] tracking-tight">Alokasi Dana</h2>
        <p className="text-xs text-gray-500 mt-0.5">Simulasi pembagian modal ke 4 strategi investasi secara proporsional</p>
      </div>

      <div>
        <label className="text-[11px] font-medium text-gray-500 block mb-1">
          Total modal yang akan dialokasikan (Rp)
        </label>
        <input
          className="sketch-field text-sm"
          type="number"
          placeholder="e.g. 50000000"
          value={modal}
          onChange={(e) => setModal(e.target.value)}
        />
        {error && <p className="text-red-500 text-[10px] mt-1">{error}</p>}
      </div>

      {/* 4 Strategi — slider + input angka */}
      <div className="grid grid-cols-2 gap-3">
        {STRATEGI.map((s) => {
          const val = persen[s.key as keyof typeof persen];
          const inputVal = inputPersen[s.key as keyof typeof inputPersen];
          const modalVal = modal ? (+modal * val / 100) : 0;
          return (
            <div
              key={s.key}
              className="border-2 border-[#1a1a1a] rounded-lg p-3 space-y-2 bg-white"
              style={{ boxShadow: "2px 2px 0 #1a1a1a" }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-[#1a1a1a]">{s.label}</p>
                  <p className="text-[10px] text-gray-400 leading-tight">{s.desc}</p>
                </div>
                {/* Input angka langsung */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={inputVal}
                    onChange={(e) => handleInput(s.key, e.target.value)}
                    className="w-12 text-center border-2 rounded-md px-1 py-0.5 text-sm font-bold focus:outline-none"
                    style={{
                      borderColor: s.color,
                      color: s.color,
                      boxShadow: `1px 1px 0 ${s.color}`,
                    }}
                  />
                  <span className="text-[11px] font-bold" style={{ color: s.color }}>%</span>
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={val}
                onChange={(e) => handleSlider(s.key, +e.target.value)}
                className="w-full"
                style={{ accentColor: s.color }}
              />

              <div className="flex justify-between text-[10px]">
                <span className="text-gray-400">Est: {s.ret}/thn</span>
                {modal && (
                  <span className="font-medium" style={{ color: s.color }}>
                    {formatRupiah(modalVal)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Total bar */}
      <div className="sketch-field !p-3 space-y-2">
        <div className="flex justify-between text-[11px]">
          <span className="font-medium text-gray-600">Total alokasi</span>
          <span className={`font-bold ${isValid ? "text-[#2D8A4E]" : total > 100 ? "text-red-600" : "text-amber-600"}`}>
            {total.toFixed(1)}% {isValid ? "— Sempurna!" : total > 100 ? "— Lebih dari 100%!" : "— Belum 100%"}
          </span>
        </div>
        <div className="flex h-3 rounded-sm overflow-hidden border border-gray-200">
          {STRATEGI.map((s) => (
            <div
              key={s.key}
              style={{
                width: `${Math.min(persen[s.key as keyof typeof persen], 100)}%`,
                background: s.color,
                transition: "width 0.2s"
              }}
            />
          ))}
        </div>
        <div className="flex gap-3 flex-wrap">
          {STRATEGI.map((s) => (
            <div key={s.key} className="flex items-center gap-1 text-[10px] text-gray-500">
              <div className="w-2 h-2 rounded-sm" style={{ background: s.color }} />
              {s.label} {persen[s.key as keyof typeof persen]}%
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          className="btn-primary flex-1 sm:flex-none justify-center"
          onClick={hitung}
          disabled={!isValid}
          style={{ opacity: isValid ? 1 : 0.5 }}
        >
          Simulasikan Alokasi
        </button>
        <button className="btn-secondary" onClick={reset}>Reset</button>
      </div>

      {result && (
        <div className="sketch-card p-4 space-y-4">
          <h3 className="text-sm font-bold text-[#1a1a1a] border-b border-gray-100 pb-3">
            Hasil simulasi alokasi
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {result.strategi.map((s) => {
              const strat = STRATEGI.find(x => x.key === s.nama.toLowerCase());
              return (
                <div
                  key={s.nama}
                  className="rounded-lg p-3 border-[1.5px]"
                  style={{ background: strat?.bg, borderColor: s.color }}
                >
                  <p className="text-[10px] font-bold mb-1" style={{ color: s.color }}>
                    {strat?.label}
                  </p>
                  <p className="text-sm font-bold text-[#1a1a1a]">{formatRupiah(s.modal)}</p>
                  <p className="text-[10px]" style={{ color: s.color }}>{s.persen}% modal</p>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Est: +{formatRupiah(s.modal * s.returnMin / 100)}–{formatRupiah(s.modal * s.returnMax / 100)}/thn
                  </p>
                </div>
              );
            })}
          </div>

          <InsightBox text={`Dengan alokasi <strong>${persen.defensif}/${persen.growth}/${persen.turnaround}/${persen.spekulatif}</strong>, potensi return gabungan skenario base: <strong>${formatRupiah(result.skenario[1].total)}</strong> (${formatPersen(result.skenario[1].total / +modal * 100)} dari modal). Risiko maksimal dari spekulatif: <strong>${formatRupiah(+modal * persen.spekulatif / 100)}</strong>.`} />

          {/* 3 Skenario */}
          <div className="grid grid-cols-3 gap-2">
            {result.skenario.map((s) => (
              <div key={s.nama} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <p className="text-[11px] font-bold mb-2" style={{ color: s.warna }}>
                  {s.nama === "Bearish" ? "Skenario Bearish" : s.nama === "Base" ? "Skenario Base" : "Skenario Bullish"}
                </p>
                <div className="space-y-1">
                  {s.breakdown.map((b) => (
                    <div key={b.nama} className="flex justify-between text-[10px]">
                      <span className="text-gray-500">{b.nama}</span>
                      <span className={`font-medium ${b.nilai >= 0 ? "text-[#2D8A4E]" : "text-red-600"}`}>
                        {b.nilai >= 0 ? "+" : ""}{formatRupiah(b.nilai)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200 flex justify-between">
                  <span className="text-[10px] font-bold text-[#1a1a1a]">Net</span>
                  <span className="text-[11px] font-bold" style={{ color: s.total >= 0 ? "#2D8A4E" : "#DC2626" }}>
                    {s.total >= 0 ? "+" : ""}{formatRupiah(s.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
