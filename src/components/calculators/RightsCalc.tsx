"use client";
import { useState } from "react";
import SketchField from "@/components/ui/SketchField";
import MetricCard from "@/components/ui/MetricCard";
import InsightBox from "@/components/ui/InsightBox";
import { hitungRightsIssue, formatRupiah, formatPersen, RightsResult } from "@/lib/calculations";
import { useAppStore } from "@/store/useAppStore";

export default function RightsCalc() {
  const addHistory = useAppStore((s) => s.addHistory);
  const [form, setForm] = useState({ jumlahSaham: "", hargaPasar: "", rasioLama: "1", rasioHak: "2", hargaExercise: "", hargaBeliAwal: "" });
  const [result, setResult] = useState<RightsResult | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.jumlahSaham || +form.jumlahSaham <= 0) e.jumlahSaham = "Wajib diisi";
    if (!form.hargaPasar || +form.hargaPasar <= 0) e.hargaPasar = "Wajib diisi";
    if (!form.hargaExercise || +form.hargaExercise <= 0) e.hargaExercise = "Wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const hitung = () => {
    if (!validate()) return;
    const res = hitungRightsIssue({
      jumlahSaham: +form.jumlahSaham,
      hargaPasarSebelum: +form.hargaPasar,
      rasioLama: +form.rasioLama,
      rasioHak: +form.rasioHak,
      hargaExercise: +form.hargaExercise,
      hargaBeliAwal: form.hargaBeliAwal ? +form.hargaBeliAwal : undefined,
    });
    setResult(res);
    addHistory({ tab: "rights", label: `Rasio ${form.rasioLama}:${form.rasioHak}, ex. Rp ${form.hargaExercise}`, result: `TERP: ${formatRupiah(res.terp)}` });
  };

  const reset = () => { setForm({ jumlahSaham: "", hargaPasar: "", rasioLama: "1", rasioHak: "2", hargaExercise: "", hargaBeliAwal: "" }); setResult(null); setErrors({}); };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-sketch tracking-tight">Rights Issue</h2>
        <p className="text-xs text-gray-500 mt-0.5">Hitung HMETD, TERP, dan potensi profit aksi korporasi</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SketchField label="Jumlah saham dimiliki (lembar)" tooltip="Total lembar saham yang kamu miliki sebelum rights issue" type="number" placeholder="e.g. 10000" value={form.jumlahSaham} onChange={(e) => set("jumlahSaham", e.target.value)} />
        {errors.jumlahSaham && <p className="text-red-500 text-[10px] col-span-2 -mt-2">{errors.jumlahSaham}</p>}
        <SketchField label="Harga pasar sebelum ex-rights (Rp)" tooltip="Harga saham sebelum tanggal ex-rights" type="number" placeholder="e.g. 1500" value={form.hargaPasar} onChange={(e) => set("hargaPasar", e.target.value)} />
      </div>

      {/* Rasio */}
      <div className="sketch-field !p-0 overflow-hidden">
        <div className="px-3 pt-2 pb-1">
          <p className="text-[11px] font-medium text-gray-500 mb-2 flex items-center gap-1.5">
            Rasio rights issue
            <span className="w-3.5 h-3.5 border-[1.5px] border-gray-300 rounded-full inline-flex items-center justify-center text-[9px] text-gray-400 cursor-help" title="Misal 1:2 artinya setiap 1 saham lama dapat hak beli 2 saham baru">?</span>
          </p>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <p className="text-[10px] text-gray-400 mb-1">Saham lama</p>
              <input className="sketch-field text-sm w-full" type="number" min="1" value={form.rasioLama} onChange={(e) => set("rasioLama", e.target.value)} />
            </div>
            <span className="text-xl font-bold text-sketch mt-4">:</span>
            <div className="flex-1">
              <p className="text-[10px] text-gray-400 mb-1">Hak yang diperoleh</p>
              <input className="sketch-field text-sm w-full" type="number" min="1" value={form.rasioHak} onChange={(e) => set("rasioHak", e.target.value)} />
            </div>
          </div>
          <p className="text-[10px] text-gray-400 mt-1 font-caveat">contoh: 1:2 = setiap 1 saham lama dapat 2 hak beli</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SketchField label="Harga pelaksanaan rights (Rp)" tooltip="Harga exercise per saham baru" type="number" placeholder="e.g. 800" value={form.hargaExercise} onChange={(e) => set("hargaExercise", e.target.value)} />
        <SketchField label="Harga beli awal saham (Rp)" optional tooltip="Harga saat kamu pertama beli saham ini" type="number" placeholder="e.g. 1200" value={form.hargaBeliAwal} onChange={(e) => set("hargaBeliAwal", e.target.value)} hint="Untuk hitung avg baru setelah tebus" />
      </div>

      <div className="flex gap-3">
        <button className="btn-primary flex-1 sm:flex-none justify-center" onClick={hitung}>Hitung Rights Issue</button>
        <button className="btn-secondary" onClick={reset}>Reset</button>
      </div>

      {result && (
        <div className="sketch-card p-4 space-y-4">
          <h3 className="text-sm font-bold text-sketch border-b border-gray-100 pb-3">Hasil kalkulasi</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <MetricCard label="HMETD diperoleh" value={result.hmetd.toLocaleString("id-ID")} sub="hak memesan efek" color="green" />
            <MetricCard label="TERP (harga teoritis)" value={formatRupiah(result.terp)} sub="setelah ex-rights" />
            <MetricCard label="Total biaya tebus" value={formatRupiah(result.biayaTebus)} sub={`${result.hmetd.toLocaleString()} × Rp ${(+form.hargaExercise).toLocaleString("id-ID")}`} />
            <MetricCard label="Harga avg baru setelah tebus" value={formatRupiah(result.hargaAvgBaru)} sub="turun dari harga awal" color="green" />
            <MetricCard label="Selisih TERP vs exercise" value={formatRupiah(result.selisihTerpExercise)} color={result.selisihTerpExercise > 0 ? "green" : "red"} sub="per saham" />
            <MetricCard label="Potensi profit jika tebus" value={formatRupiah(result.potensialProfit)} color={result.potensialProfit > 0 ? "green" : "red"} sub="dari selisih TERP" />
          </div>

          <InsightBox text={`TERP ${formatRupiah(result.terp)} ${result.selisihTerpExercise > 0 ? "lebih tinggi" : "lebih rendah"} dari harga exercise ${formatRupiah(+form.hargaExercise)} — artinya menebus rights ${result.selisihTerpExercise > 0 ? "<strong>menguntungkan</strong>" : "<strong>tidak menguntungkan</strong>"}. Dilusi kepemilikan: <strong>${formatPersen(result.nilaiDilusi)}</strong>.`} />

          {/* Tebus vs Tidak */}
          <div className="grid grid-cols-2 gap-3">
            <div className="insight-box">
              <p className="text-[11px] font-bold text-green-dark mb-2">✓ Jika menebus rights</p>
              <div className="space-y-1.5">
                {[
                  ["Total saham", `${result.totalSahamSetelahTebus.toLocaleString()} lembar`],
                  ["Harga avg baru", formatRupiah(result.hargaAvgBaru)],
                  ["Perlu naik BEP", formatPersen(result.perluNaikBEP)],
                  ["Total modal keluar", formatRupiah((+form.hargaBeliAwal || +form.hargaPasar) * +form.jumlahSaham + result.biayaTebus)],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-[10px] text-gray-500">{k}</span>
                    <span className="text-[10px] font-medium text-sketch">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="alt-panel">
              <p className="text-[11px] font-bold text-red-600 mb-2">✕ Jika tidak menebus (jual HMETD)</p>
              <div className="space-y-1.5">
                {[
                  ["Saham tetap", `${(+form.jumlahSaham).toLocaleString()} lembar`],
                  ["Harga turun ke TERP", formatRupiah(result.terp)],
                  ["HMETD bisa dijual", `≈ ${formatRupiah(result.potensialProfit)}`],
                  ["Nilai porto terdilusikan", formatPersen(result.nilaiDilusi)],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-[10px] text-gray-500">{k}</span>
                    <span className="text-[10px] font-medium text-sketch">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
