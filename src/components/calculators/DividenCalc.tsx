"use client";
import { useState } from "react";
import SketchField from "@/components/ui/SketchField";
import MetricCard from "@/components/ui/MetricCard";
import InsightBox from "@/components/ui/InsightBox";
import { hitungDividen, formatRupiah, formatPersen, DividenResult } from "@/lib/calculations";
import { useAppStore } from "@/store/useAppStore";

export default function DividenCalc() {
  const addHistory = useAppStore((s) => s.addHistory);
  const [form, setForm] = useState({ hargaSaham: "", jumlahLot: "", dividenPerSaham: "", kenaikanDividen: "5", kenaikanHarga: "8", pajakDividen: "10" });
  const [result, setResult] = useState<DividenResult | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.hargaSaham || +form.hargaSaham <= 0) e.hargaSaham = "Wajib diisi";
    if (!form.jumlahLot || +form.jumlahLot <= 0) e.jumlahLot = "Wajib diisi";
    if (!form.dividenPerSaham || +form.dividenPerSaham <= 0) e.dividenPerSaham = "Wajib diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const hitung = () => {
    if (!validate()) return;
    const res = hitungDividen({
      hargaSaham: +form.hargaSaham, jumlahLot: +form.jumlahLot,
      dividenPerSaham: +form.dividenPerSaham, kenaikanDividen: +form.kenaikanDividen,
      kenaikanHarga: +form.kenaikanHarga, pajakDividen: +form.pajakDividen,
    });
    setResult(res);
    addHistory({ tab: "dividen", label: `${form.jumlahLot} lot, div Rp ${form.dividenPerSaham}/saham`, result: `Beli lot: thn ke-${res.tahunBisaBeli1Lot ?? ">10"}` });
  };

  const reset = () => { setForm({ hargaSaham: "", jumlahLot: "", dividenPerSaham: "", kenaikanDividen: "5", kenaikanHarga: "8", pajakDividen: "10" }); setResult(null); setErrors({}); };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-sketch tracking-tight">Dividen Snowball</h2>
        <p className="text-xs text-gray-500 mt-0.5">Proyeksi reinvestasi dividen & kapan bisa beli 1 lot otomatis</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <SketchField label="Harga saham (Rp)" type="number" placeholder="e.g. 8500" value={form.hargaSaham} onChange={(e) => set("hargaSaham", e.target.value)} />
        <SketchField label="Jumlah lot dimiliki" type="number" placeholder="e.g. 10" value={form.jumlahLot} onChange={(e) => set("jumlahLot", e.target.value)} hint={form.jumlahLot ? `= ${(+form.jumlahLot * 100).toLocaleString()} lembar` : ""} />
        <SketchField label="Dividen per saham/tahun (Rp)" tooltip="Total dividen per lembar per tahun (semua periode)" type="number" placeholder="e.g. 400" value={form.dividenPerSaham} onChange={(e) => set("dividenPerSaham", e.target.value)} />
      </div>

      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 border-t border-dashed border-gray-300" />
          <span className="text-[10px] text-gray-400 font-medium">Asumsi proyeksi</span>
          <div className="flex-1 border-t border-dashed border-gray-300" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <SketchField label="Kenaikan dividen/thn %" optional type="number" placeholder="5" value={form.kenaikanDividen} onChange={(e) => set("kenaikanDividen", e.target.value)} />
          <SketchField label="Kenaikan harga/thn %" optional type="number" placeholder="8" value={form.kenaikanHarga} onChange={(e) => set("kenaikanHarga", e.target.value)} />
          <SketchField label="Pajak dividen %" optional tooltip="Pajak final dividen di Indonesia saat ini 10%" type="number" placeholder="10" value={form.pajakDividen} onChange={(e) => set("pajakDividen", e.target.value)} />
        </div>
      </div>

      <div className="flex gap-3">
        <button className="btn-primary flex-1 sm:flex-none justify-center" onClick={hitung}>Proyeksikan Dividen</button>
        <button className="btn-secondary" onClick={reset}>Reset</button>
      </div>

      {result && (
        <div className="sketch-card p-4 space-y-4">
          <h3 className="text-sm font-bold text-sketch border-b border-gray-100 pb-3">Hasil proyeksi</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <MetricCard label="Dividen bersih tahun ini" value={formatRupiah(result.dividenBersihTahunIni)} sub={`setelah pajak ${form.pajakDividen}%`} color="green" />
            <MetricCard label="Yield on Cost" value={formatPersen(result.yieldOnCost)} sub="dividen / modal awal" color="green" />
            <MetricCard label="Beli 1 lot otomatis di" value={result.tahunBisaBeli1Lot ? `Tahun ke-${result.tahunBisaBeli1Lot}` : "> 10 tahun"} sub="dividen ≥ harga 1 lot" color={result.tahunBisaBeli1Lot && result.tahunBisaBeli1Lot <= 10 ? "green" : "default"} />
          </div>

          <InsightBox text={result.tahunBisaBeli1Lot
            ? `Di tahun ke-<strong>${result.tahunBisaBeli1Lot}</strong>, dividen tahunanmu sudah cukup untuk beli <strong>1 lot saham baru</strong> tanpa tambah modal. Di tahun ke-10, kumulatif dividen bersihmu mencapai <strong>${formatRupiah(result.proyeksi[9]?.kumulatif ?? 0)}</strong>.`
            : `Dalam 10 tahun proyeksi, dividen tahunanmu belum cukup untuk beli 1 lot. Pertimbangkan naikkan jumlah lot awal atau pilih saham dengan yield lebih tinggi.`} />

          {/* Proyeksi tabel */}
          <div>
            <p className="text-[11px] font-bold text-sketch mb-2">Proyeksi 10 tahun snowball dividen</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[10px] border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-gray-50">
                    {["Tahun", "Harga Saham", "Dividen/Saham", "Dividen Bersih", "Kumulatif", "Lot Bisa Dibeli"].map((h) => (
                      <th key={h} className="border border-gray-200 px-2 py-2 text-left font-medium text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.proyeksi.map((row) => (
                    <tr key={row.tahun} className={row.isMilestone ? "bg-green-50 font-bold" : ""}>
                      <td className={`border border-gray-200 px-2 py-1.5 ${row.isMilestone ? "text-green-primary" : ""}`}>
                        {row.tahun} {row.isMilestone && <span className="ml-1 bg-green-primary text-white text-[9px] px-1.5 py-0.5 rounded">Milestone!</span>}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5">{formatRupiah(row.hargaSaham)}</td>
                      <td className="border border-gray-200 px-2 py-1.5">{formatRupiah(row.dividenPerSaham)}</td>
                      <td className="border border-gray-200 px-2 py-1.5 text-green-primary font-medium">{formatRupiah(row.dividenBersih)}</td>
                      <td className="border border-gray-200 px-2 py-1.5">{formatRupiah(row.kumulatif)}</td>
                      <td className={`border border-gray-200 px-2 py-1.5 font-bold ${row.lotBisaDibeli >= 1 ? "text-green-primary" : "text-gray-400"}`}>
                        {row.lotBisaDibeli >= 1 ? `${row.lotBisaDibeli} lot` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
