"use client";
import { useState } from "react";
import SketchField from "@/components/ui/SketchField";
import MetricCard from "@/components/ui/MetricCard";
import InsightBox from "@/components/ui/InsightBox";
import { hitungAverage, formatRupiah, formatPersen, AverageResult } from "@/lib/calculations";
import { useAppStore } from "@/store/useAppStore";

export default function AverageCalc() {
  const addHistory = useAppStore((s) => s.addHistory);
  const [form, setForm] = useState({ hargaAwal: "", lotAwal: "", hargaBaru: "", lotBaru: "", biayaTransaksi: "", hargaPasar: "" });
  const [result, setResult] = useState<AverageResult | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.hargaAwal || +form.hargaAwal <= 0) e.hargaAwal = "Wajib diisi";
    if (!form.lotAwal || +form.lotAwal <= 0) e.lotAwal = "Wajib diisi";
    if (!form.hargaBaru || +form.hargaBaru <= 0) e.hargaBaru = "Wajib diisi";
    if (!form.lotBaru || +form.lotBaru <= 0) e.lotBaru = "Wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const hitung = () => {
    if (!validate()) return;
    const res = hitungAverage({
      hargaAwal: +form.hargaAwal,
      lotAwal: +form.lotAwal,
      hargaBaru: +form.hargaBaru,
      lotBaru: +form.lotBaru,
      biayaTransaksi: form.biayaTransaksi ? +form.biayaTransaksi : 0,
      hargaPasar: form.hargaPasar ? +form.hargaPasar : undefined,
    });
    setResult(res);
    addHistory({ tab: "average", label: `${form.lotAwal} lot @ ${form.hargaAwal}`, result: `Avg: ${formatRupiah(res.hargaRataRata)}` });
  };

  const reset = () => { setForm({ hargaAwal: "", lotAwal: "", hargaBaru: "", lotBaru: "", biayaTransaksi: "", hargaPasar: "" }); setResult(null); setErrors({}); };

  return (
    <div className="space-y-4">
      {/* Annotation */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-sketch tracking-tight">Average Saham</h2>
          <p className="text-xs text-gray-500 mt-0.5">Hitung harga rata-rata baru dan pertimbangkan opportunity cost</p>
        </div>
        <span className="font-caveat text-xs text-gray-400 hidden sm:flex items-center gap-1.5 mt-1">
          <span className="w-6 h-px bg-gray-300 block" /> isi semua field wajib
        </span>
      </div>

      {/* Input wajib */}
      <div className="grid grid-cols-2 gap-3">
        <SketchField label="Harga beli awal (Rp)" tooltip="Harga per lembar saat pertama kali beli" type="number" placeholder="e.g. 1200" value={form.hargaAwal} onChange={(e) => set("hargaAwal", e.target.value)} />
        {errors.hargaAwal && <p className="text-red-500 text-[10px] -mt-2 col-span-2">{errors.hargaAwal}</p>}
        <SketchField label="Jumlah lot awal" tooltip="1 lot = 100 lembar saham" type="number" placeholder="e.g. 10" value={form.lotAwal} onChange={(e) => set("lotAwal", e.target.value)} />
        <SketchField label="Harga average baru (Rp)" tooltip="Harga per lembar saat mau average down" type="number" placeholder="e.g. 900" value={form.hargaBaru} onChange={(e) => set("hargaBaru", e.target.value)} />
        <SketchField label="Jumlah lot tambahan" type="number" placeholder="e.g. 10" value={form.lotBaru} onChange={(e) => set("lotBaru", e.target.value)} />
      </div>

      {/* Input opsional */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 border-t border-dashed border-gray-300" />
          <span className="text-[10px] text-gray-400 font-medium">Input tambahan (opsional)</span>
          <div className="flex-1 border-t border-dashed border-gray-300" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <SketchField label="Biaya transaksi %" optional tooltip="Fee broker + levy BEI biasanya 0.15%-0.25%" type="number" placeholder="e.g. 0.15" step="0.01" value={form.biayaTransaksi} onChange={(e) => set("biayaTransaksi", e.target.value)} hint="Untuk hasil BEP lebih akurat" />
          <SketchField label="Harga pasar saat ini (Rp)" optional tooltip="Harga saham sekarang di market" type="number" placeholder="e.g. 850" value={form.hargaPasar} onChange={(e) => set("hargaPasar", e.target.value)} hint="Untuk melihat floating loss & panel VS cutloss" />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-3">
        <button className="btn-primary flex-1 sm:flex-none justify-center" onClick={hitung}>
          Hitung Sekarang
        </button>
        <button className="btn-secondary" onClick={reset}>Reset</button>
      </div>

      {/* Result */}
      {result && (
        <div className="sketch-card p-4 space-y-4">
          <h3 className="text-sm font-bold text-sketch border-b border-gray-100 pb-3">
            Hasil kalkulasi
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <MetricCard label="Harga rata-rata baru" value={formatRupiah(result.hargaRataRata)} sub="harga BEP kamu" color="green" />
            <MetricCard label="Perlu naik untuk BEP" value={formatPersen(result.perluNaikPersen)} sub="dari harga rata-rata" />
            <MetricCard label="Total modal tertanam" value={formatRupiah(result.totalModal)} sub={`${result.totalLot} lot total`} />
            <MetricCard label="Total lot dimiliki" value={`${result.totalLot} lot`} sub={`${result.totalLembar.toLocaleString()} lembar`} />
            {result.floatingLoss !== undefined ? (
              <MetricCard label="Floating loss saat ini" value={formatPersen(result.floatingLoss)} color={result.floatingLoss < 0 ? "red" : "green"} sub="dari modal tertanam" />
            ) : (
              <MetricCard label="Floating loss" value="— isi harga pasar" color="muted" disabled sub="field opsional di atas" />
            )}
            {result.nilaiSekarang !== undefined ? (
              <MetricCard label="Nilai investasi sekarang" value={formatRupiah(result.nilaiSekarang)} sub="di harga pasar" />
            ) : (
              <MetricCard label="Nilai investasi" value="— isi harga pasar" color="muted" disabled sub="field opsional di atas" />
            )}
          </div>

          <InsightBox text={`Harga rata-ratamu turun dari <strong>Rp ${(+form.hargaAwal).toLocaleString("id-ID")}</strong> ke <strong>${formatRupiah(result.hargaRataRata)}</strong>. Sahammu perlu naik <strong>${formatPersen(result.perluNaikPersen)}</strong> dari rata-rata untuk balik modal.${result.floatingLoss !== undefined ? ` Saat ini kamu sedang floating <strong>${formatPersen(result.floatingLoss)}</strong>.` : " Isi harga pasar untuk melihat posisi floating-mu."}`} />

          {/* Panel VS cutloss */}
          {result.altCutlossModal !== undefined && result.altCutlossPerlu !== undefined ? (
            <div className="alt-panel">
              <p className="text-[11px] font-bold text-red-600 mb-3 flex items-center gap-1.5">
                Bagaimana kalau tidak average?
              </p>
              <div className="grid grid-cols-3 gap-2 items-center">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-green-primary">Jika average:</p>
                  <p className="text-xs text-gray-700">Perlu naik <strong className="text-green-primary">{formatPersen(result.perluNaikPersen)}</strong></p>
                  <p className="text-[10px] text-gray-400">dari harga pasar</p>
                </div>
                <div className="text-center text-xs font-bold text-gray-300">VS</div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-red-600">Jika cutloss:</p>
                  <p className="text-xs text-gray-700">Modal sisa <strong>{formatRupiah(result.altCutlossModal)}</strong></p>
                  <p className="text-[10px] text-gray-400">perlu naik <strong className="text-red-600">{formatPersen(result.altCutlossPerlu)}</strong> di saham baru</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 border-[1.5px] border-dashed border-gray-200 rounded-lg p-3 flex items-center gap-3">
              <span className="text-gray-300 text-lg">—</span>
              <div>
                <p className="text-[11px] font-bold text-gray-400">Panel &quot;Bagaimana kalau tidak average?&quot; terkunci</p>
                <p className="text-[10px] text-gray-400">Isi field <strong className="text-gray-500">Harga pasar saat ini</strong> untuk membuka perbandingan average vs cutloss.</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
