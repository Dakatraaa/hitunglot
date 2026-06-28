"use client";
import { useState } from "react";
import InsightBox from "@/components/ui/InsightBox";
import { hitungRecovery, formatRupiah, formatPersen, RecoveryResult } from "@/lib/calculations";
import { useAppStore } from "@/store/useAppStore";

export default function RecoveryCalc() {
  const addHistory = useAppStore((s) => s.addHistory);
  const [modal, setModal] = useState("");
  const [persen, setPersen] = useState(30);
  const [inputPersen, setInputPersen] = useState("30");
  const [result, setResult] = useState<RecoveryResult | null>(null);
  const [error, setError] = useState("");

  const handlePersenInput = (val: string) => {
    setInputPersen(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 1 && num <= 95) {
      setPersen(num);
    }
  };

  const handleSlider = (val: number) => {
    setPersen(val);
    setInputPersen(String(val));
  };

  const hitung = () => {
    if (!modal || +modal <= 0) { setError("Modal awal wajib diisi"); return; }
    if (persen < 1 || persen > 95) { setError("Persentase harus antara 1% - 95%"); return; }
    setError("");
    const res = hitungRecovery({ modalAwal: +modal, persenLoss: persen });
    setResult(res);
    addHistory({
      tab: "recovery",
      label: `Loss ${persen}% dari ${formatRupiah(+modal)}`,
      result: `Perlu naik: ${formatPersen(res.gainDibutuhkan)}`
    });
  };

  const reset = () => {
    setModal(""); setPersen(30); setInputPersen("30");
    setResult(null); setError("");
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#1a1a1a] tracking-tight">Recovery</h2>
        <p className="text-xs text-gray-500 mt-0.5">Hitung gain yang dibutuhkan untuk balik modal setelah cutloss</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-[11px] font-medium text-gray-500 block mb-1">Modal awal (Rp)</label>
          <input
            className="sketch-field text-sm"
            type="number"
            placeholder="e.g. 10000000"
            value={modal}
            onChange={(e) => setModal(e.target.value)}
          />
        </div>

        {/* Persentase: slider + input angka */}
        <div className="sketch-field !p-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-gray-500">Persentase kerugian</label>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-gray-400">-</span>
              <input
                type="number"
                min="1"
                max="95"
                step="0.5"
                value={inputPersen}
                onChange={(e) => handlePersenInput(e.target.value)}
                className="w-16 text-center border-2 border-[#1a1a1a] rounded-md px-2 py-1 text-sm font-bold text-red-600 focus:outline-none focus:border-red-500"
                style={{ boxShadow: "1px 1px 0 #1a1a1a" }}
              />
              <span className="text-sm font-bold text-red-600">%</span>
            </div>
          </div>

          <input
            type="range"
            min="1"
            max="95"
            step="0.5"
            value={persen}
            onChange={(e) => handleSlider(+e.target.value)}
            className="w-full"
            style={{ accentColor: "#DC2626" }}
          />
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>1%</span><span>50%</span><span>95%</span>
          </div>

          {modal && (
            <div className="flex justify-between items-center pt-1 border-t border-gray-100">
              <span className="text-[10px] text-gray-400">Modal sisa setelah rugi {persen}%</span>
              <span className="text-[11px] font-bold text-red-600">
                {formatRupiah(+modal * (1 - persen / 100))}
              </span>
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-[10px]">{error}</p>}
      </div>

      <div className="flex gap-3">
        <button className="btn-primary flex-1 sm:flex-none justify-center" onClick={hitung}>
          Hitung Recovery
        </button>
        <button className="btn-secondary" onClick={reset}>Reset</button>
      </div>

      {result && (
        <div className="sketch-card p-4 space-y-4">
          <h3 className="text-sm font-bold text-[#1a1a1a] border-b border-gray-100 pb-3">
            Hasil kalkulasi
          </h3>

          {/* Hero result */}
          <div
            className="bg-red-50 border-2 border-red-600 rounded-lg p-4 flex flex-col sm:flex-row justify-between gap-3"
            style={{ boxShadow: "3px 3px 0 #DC2626" }}
          >
            <div>
              <p className="text-[11px] font-medium text-red-600 mb-1">
                Gain yang dibutuhkan untuk balik modal
              </p>
              <p className="text-3xl font-bold text-red-600">
                {formatPersen(result.gainDibutuhkan)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                dari modal sisa {formatRupiah(result.modalSisa)}
              </p>
            </div>
            <div className="sm:border-l sm:border-red-200 sm:pl-4 space-y-2">
              <div>
                <p className="text-[10px] text-gray-400">Modal awal</p>
                <p className="text-sm font-bold text-[#1a1a1a]">{formatRupiah(+modal)}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400">Modal hilang</p>
                <p className="text-sm font-bold text-red-600">{formatRupiah(result.nominalHilang)}</p>
              </div>
            </div>
          </div>

          <InsightBox text={`Rugi <strong>${persen}%</strong> membutuhkan gain <strong>${formatPersen(result.gainDibutuhkan)}</strong> untuk kembali ke modal awal — bukan ${persen}%! Semakin besar kerugian, semakin <strong>asimetris</strong> gain yang dibutuhkan.`} />

          {/* Tabel asimetri */}
          <div>
            <p className="text-[11px] font-bold text-[#1a1a1a] mb-2 flex items-center gap-2">
              Tabel loss vs gain yang dibutuhkan
              <span className="font-caveat text-[10px] text-gray-400 font-normal">baris merah = posisimu</span>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {["Kerugian (%)", "Modal sisa", "Gain dibutuhkan", "Kesimpulan"].map((h) => (
                      <th key={h} className="border border-gray-200 px-2 py-2 text-left font-medium text-gray-500">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.tabel.map((row) => {
                    const exact = row.loss === persen;
                    const near = Math.abs(row.loss - persen) <= 5 && row.loss === Math.round(persen / 10) * 10;
                    const highlight = exact || near;
                    return (
                      <tr key={row.loss} className={highlight ? "bg-red-50 font-bold" : ""}>
                        <td className={`border border-gray-200 px-2 py-1.5 ${highlight ? "text-red-600" : ""}`}>
                          -{row.loss}% {exact && <span className="text-[10px] font-normal ml-1 text-red-400">posisimu</span>}
                        </td>
                        <td className="border border-gray-200 px-2 py-1.5">{formatRupiah(row.modalSisa)}</td>
                        <td className={`border border-gray-200 px-2 py-1.5 font-bold ${row.gainDibutuhkan > 100 ? "text-red-600" : "text-[#2D8A4E]"}`}>
                          +{row.gainDibutuhkan.toFixed(1)}%
                        </td>
                        <td className={`border border-gray-200 px-2 py-1.5 text-[10px] ${row.gainDibutuhkan > 100 ? "text-red-500" : "text-[#1a5c35]"}`}>
                          {row.label}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
