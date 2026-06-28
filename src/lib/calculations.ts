// ─── AVERAGE SAHAM ───────────────────────────────────────────────
export interface AverageInput {
  hargaAwal: number;
  lotAwal: number;
  hargaBaru: number;
  lotBaru: number;
  biayaTransaksi?: number;
  hargaPasar?: number;
}

export interface AverageResult {
  hargaRataRata: number;
  totalModal: number;
  totalLot: number;
  totalLembar: number;
  perluNaikPersen: number;
  floatingLoss?: number;
  nilaiSekarang?: number;
  altCutlossModal?: number;
  altCutlossPerlu?: number;
}

export function hitungAverage(input: AverageInput): AverageResult {
  const { hargaAwal, lotAwal, hargaBaru, lotBaru, biayaTransaksi = 0, hargaPasar } = input;
  const lembarAwal = lotAwal * 100;
  const lembarBaru = lotBaru * 100;
  const modalAwal = hargaAwal * lembarAwal;
  const modalBaru = hargaBaru * lembarBaru;
  const fee = (biayaTransaksi / 100) * (modalAwal + modalBaru);
  const totalModal = modalAwal + modalBaru + fee;
  const totalLembar = lembarAwal + lembarBaru;
  const totalLot = lotAwal + lotBaru;
  const hargaRataRata = totalModal / totalLembar;
  const perluNaikPersen = ((hargaRataRata - (hargaPasar ?? hargaRataRata)) / (hargaPasar ?? hargaRataRata)) * 100;

  let floatingLoss: number | undefined;
  let nilaiSekarang: number | undefined;
  let altCutlossModal: number | undefined;
  let altCutlossPerlu: number | undefined;

  if (hargaPasar) {
    nilaiSekarang = hargaPasar * totalLembar;
    floatingLoss = ((nilaiSekarang - totalModal) / totalModal) * 100;
    altCutlossModal = hargaPasar * lembarAwal;
    altCutlossPerlu = ((totalModal - altCutlossModal) / altCutlossModal) * 100;
  }

  return { hargaRataRata, totalModal, totalLot, totalLembar, perluNaikPersen, floatingLoss, nilaiSekarang, altCutlossModal, altCutlossPerlu };
}

// ─── RIGHTS ISSUE ────────────────────────────────────────────────
export interface RightsInput {
  jumlahSaham: number;
  hargaPasarSebelum: number;
  rasioLama: number;
  rasioHak: number;
  hargaExercise: number;
  hargaBeliAwal?: number;
}

export interface RightsResult {
  hmetd: number;
  terp: number;
  biayaTebus: number;
  hargaAvgBaru: number;
  selisihTerpExercise: number;
  potensialProfit: number;
  totalSahamSetelahTebus: number;
  perluNaikBEP: number;
  nilaiDilusi: number;
}

export function hitungRightsIssue(input: RightsInput): RightsResult {
  const { jumlahSaham, hargaPasarSebelum, rasioLama, rasioHak, hargaExercise, hargaBeliAwal } = input;
  const hmetd = Math.floor((jumlahSaham / rasioLama) * rasioHak);
  const terp = (hargaPasarSebelum * jumlahSaham + hargaExercise * hmetd) / (jumlahSaham + hmetd);
  const biayaTebus = hmetd * hargaExercise;
  const totalSahamSetelahTebus = jumlahSaham + hmetd;
  const modalAwal = (hargaBeliAwal ?? hargaPasarSebelum) * jumlahSaham;
  const totalModal = modalAwal + biayaTebus;
  const hargaAvgBaru = totalModal / totalSahamSetelahTebus;
  const selisihTerpExercise = terp - hargaExercise;
  const potensialProfit = selisihTerpExercise * hmetd;
  const perluNaikBEP = ((hargaAvgBaru - terp) / terp) * 100;
  const nilaiDilusi = ((hargaPasarSebelum - terp) / hargaPasarSebelum) * 100;

  return { hmetd, terp, biayaTebus, hargaAvgBaru, selisihTerpExercise, potensialProfit, totalSahamSetelahTebus, perluNaikBEP, nilaiDilusi };
}

// ─── RECOVERY ────────────────────────────────────────────────────
export interface RecoveryInput {
  modalAwal: number;
  persenLoss: number;
}

export interface RecoveryResult {
  modalSisa: number;
  gainDibutuhkan: number;
  nominalHilang: number;
  tabel: { loss: number; modalSisa: number; gainDibutuhkan: number; label: string }[];
}

export function hitungRecovery(input: RecoveryInput): RecoveryResult {
  const { modalAwal, persenLoss } = input;
  const modalSisa = modalAwal * (1 - persenLoss / 100);
  const nominalHilang = modalAwal - modalSisa;
  const gainDibutuhkan = ((modalAwal - modalSisa) / modalSisa) * 100;
  const lossList = [10, 20, 30, 40, 50, 60, 70, 80, 90];
  const tabel = lossList.map((l) => {
    const sisa = modalAwal * (1 - l / 100);
    const gain = ((modalAwal - sisa) / sisa) * 100;
    const label = gain > 200 ? "Sangat berat" : gain > 100 ? "Butuh 2× lipat!" : gain > 50 ? "Butuh waktu" : "Masih realistis";
    return { loss: l, modalSisa: sisa, gainDibutuhkan: gain, label };
  });
  return { modalSisa, gainDibutuhkan, nominalHilang, tabel };
}

// ─── DIVIDEN SNOWBALL ─────────────────────────────────────────────
export interface DividenInput {
  hargaSaham: number;
  jumlahLot: number;
  dividenPerSaham: number;
  kenaikanDividen: number;
  kenaikanHarga: number;
  pajakDividen: number;
  tahunProyeksi?: number;
}

export interface DividenRow {
  tahun: number;
  hargaSaham: number;
  dividenPerSaham: number;
  dividenBersih: number;
  kumulatif: number;
  lotBisaDibeli: number;
  isMilestone: boolean;
}

export interface DividenResult {
  dividenBersihTahunIni: number;
  yieldOnCost: number;
  tahunBisaBeli1Lot: number | null;
  proyeksi: DividenRow[];
}

export function hitungDividen(input: DividenInput): DividenResult {
  const { hargaSaham, jumlahLot, dividenPerSaham, kenaikanDividen, kenaikanHarga, pajakDividen, tahunProyeksi = 10 } = input;
  const lembar = jumlahLot * 100;
  const modalAwal = hargaSaham * lembar;
  const dividenBersihTahunIni = dividenPerSaham * lembar * (1 - pajakDividen / 100);
  const yieldOnCost = (dividenBersihTahunIni / modalAwal) * 100;

  let kumulatif = 0;
  let tahunBisaBeli1Lot: number | null = null;
  const proyeksi: DividenRow[] = [];

  for (let t = 1; t <= tahunProyeksi; t++) {
    const harga = hargaSaham * Math.pow(1 + kenaikanHarga / 100, t - 1);
    const dividen = dividenPerSaham * Math.pow(1 + kenaikanDividen / 100, t - 1);
    const bersih = dividen * lembar * (1 - pajakDividen / 100);
    kumulatif += bersih;
    const harga1Lot = harga * 100;
    const lotBisaDibeli = Math.floor(kumulatif / harga1Lot);
    const isMilestone = tahunBisaBeli1Lot === null && lotBisaDibeli >= 1;
    if (isMilestone) tahunBisaBeli1Lot = t;
    proyeksi.push({ tahun: t, hargaSaham: harga, dividenPerSaham: dividen, dividenBersih: bersih, kumulatif, lotBisaDibeli, isMilestone });
  }

  return { dividenBersihTahunIni, yieldOnCost, tahunBisaBeli1Lot, proyeksi };
}

// ─── ALOKASI DANA ────────────────────────────────────────────────
export interface AlokasiInput {
  totalModal: number;
  defensif: number;
  growth: number;
  turnaround: number;
  spekulatif: number;
}

export interface AlokasiResult {
  isValid: boolean;
  totalPersen: number;
  strategi: {
    nama: string;
    persen: number;
    modal: number;
    returnMin: number;
    returnMax: number;
    color: string;
  }[];
  skenario: {
    nama: string;
    warna: string;
    total: number;
    breakdown: { nama: string; nilai: number }[];
  }[];
}

export function hitungAlokasi(input: AlokasiInput): AlokasiResult {
  const { totalModal, defensif, growth, turnaround, spekulatif } = input;
  const totalPersen = defensif + growth + turnaround + spekulatif;
  const isValid = Math.abs(totalPersen - 100) < 0.01;
  const strategi = [
    { nama: "Defensif", persen: defensif, modal: (defensif / 100) * totalModal, returnMin: 8, returnMax: 12, color: "#1d4ed8" },
    { nama: "Growth", persen: growth, modal: (growth / 100) * totalModal, returnMin: 15, returnMax: 25, color: "#2D8A4E" },
    { nama: "Turnaround", persen: turnaround, modal: (turnaround / 100) * totalModal, returnMin: 25, returnMax: 50, color: "#d97706" },
    { nama: "Spekulatif", persen: spekulatif, modal: (spekulatif / 100) * totalModal, returnMin: -100, returnMax: 100, color: "#DC2626" },
  ];

  const skenario = [
    {
      nama: "Bearish", warna: "#DC2626",
      breakdown: [
        { nama: "Defensif", nilai: (defensif / 100) * totalModal * 0.06 },
        { nama: "Growth", nilai: (growth / 100) * totalModal * 0.05 },
        { nama: "Turnaround", nilai: -(turnaround / 100) * totalModal * 0.15 },
        { nama: "Spekulatif", nilai: -(spekulatif / 100) * totalModal },
      ],
      total: 0,
    },
    {
      nama: "Base", warna: "#2D8A4E",
      breakdown: [
        { nama: "Defensif", nilai: (defensif / 100) * totalModal * 0.10 },
        { nama: "Growth", nilai: (growth / 100) * totalModal * 0.20 },
        { nama: "Turnaround", nilai: (turnaround / 100) * totalModal * 0.30 },
        { nama: "Spekulatif", nilai: (spekulatif / 100) * totalModal * 0.30 },
      ],
      total: 0,
    },
    {
      nama: "Bullish", warna: "#d97706",
      breakdown: [
        { nama: "Defensif", nilai: (defensif / 100) * totalModal * 0.12 },
        { nama: "Growth", nilai: (growth / 100) * totalModal * 0.25 },
        { nama: "Turnaround", nilai: (turnaround / 100) * totalModal * 0.50 },
        { nama: "Spekulatif", nilai: (spekulatif / 100) * totalModal * 0.50 },
      ],
      total: 0,
    },
  ];
  skenario.forEach((s) => { s.total = s.breakdown.reduce((a, b) => a + b.nilai, 0); });

  return { isValid, totalPersen, strategi, skenario };
}

// ─── FORMATTER ───────────────────────────────────────────────────
export function formatRupiah(n: number): string {
  if (Math.abs(n) >= 1_000_000_000) return `Rp ${(n / 1_000_000_000).toFixed(1)} M`;
  if (Math.abs(n) >= 1_000_000) return `Rp ${(n / 1_000_000).toFixed(1)} jt`;
  return `Rp ${Math.round(n).toLocaleString("id-ID")}`;
}

export function formatPersen(n: number, sign = true): string {
  const s = sign && n > 0 ? "+" : "";
  return `${s}${n.toFixed(1)}%`;
}
