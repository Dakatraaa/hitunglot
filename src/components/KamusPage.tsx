"use client";

interface KamusPageProps {
  onBack: () => void;
}

const KAMUS_DATA = [
  {
    kategori: "Umum",
    warna: "#2D8A4E",
    bg: "#f0faf4",
    border: "#2D8A4E",
    istilah: [
      { kata: "Average Down", def: "Strategi membeli saham tambahan di harga yang lebih rendah dari harga beli awal, dengan tujuan menurunkan harga rata-rata keseluruhan kepemilikan. Cocok dilakukan jika fundamental saham masih baik dan penurunan bersifat sementara." },
      { kata: "BEP (Break Even Point)", def: "Titik impas — harga saham yang harus dicapai agar nilai investasi kembali ke modal awal. Di atas BEP berarti profit, di bawah BEP berarti masih rugi." },
      { kata: "Cutloss", def: "Keputusan menjual saham saat posisi merugi untuk membatasi kerugian lebih lanjut. Strategi manajemen risiko penting, terutama ketika fundamental saham memburuk." },
      { kata: "Floating Loss / Floating Profit", def: "Kerugian atau keuntungan yang belum direalisasikan karena saham belum dijual. Disebut 'floating' karena nilainya berubah setiap saat mengikuti pergerakan harga pasar." },
      { kata: "Lot", def: "Satuan perdagangan saham di Bursa Efek Indonesia (BEI). 1 lot = 100 lembar saham. Pembelian saham harus dalam kelipatan lot." },
      { kata: "Lembar Saham", def: "Unit terkecil kepemilikan saham. 1 lot terdiri dari 100 lembar. Harga saham yang tertera di bursa adalah harga per lembar." },
    ],
  },
  {
    kategori: "Rights Issue",
    warna: "#7c3aed",
    bg: "#f5f3ff",
    border: "#7c3aed",
    istilah: [
      { kata: "Rights Issue", def: "Aksi korporasi di mana perusahaan menerbitkan saham baru dan menawarkannya terlebih dahulu kepada pemegang saham lama dengan harga lebih murah dari harga pasar (harga exercise/pelaksanaan)." },
      { kata: "HMETD (Hak Memesan Efek Terlebih Dahulu)", def: "Hak yang diberikan kepada pemegang saham lama untuk membeli saham baru sebelum ditawarkan ke publik umum. HMETD bisa ditebus (digunakan) atau dijual di pasar." },
      { kata: "TERP (Theoretical Ex-Rights Price)", def: "Harga teoritis saham setelah tanggal ex-rights, dihitung berdasarkan harga pasar sebelumnya dan harga exercise. Rumus: (Harga Pasar × Saham Lama + Harga Exercise × Saham Baru) ÷ Total Saham." },
      { kata: "Ex-Rights", def: "Tanggal di mana saham sudah tidak lagi membawa hak rights issue. Pembeli saham setelah tanggal ini tidak mendapat HMETD." },
      { kata: "Harga Exercise / Harga Pelaksanaan", def: "Harga di mana pemegang HMETD bisa membeli saham baru. Biasanya lebih rendah dari harga pasar sebagai insentif untuk menebus rights." },
      { kata: "Dilusi", def: "Penurunan persentase kepemilikan pemegang saham lama akibat bertambahnya jumlah saham beredar karena rights issue. Dilusi tidak bisa dihindari jika tidak menebus HMETD." },
    ],
  },
  {
    kategori: "Dividen",
    warna: "#d97706",
    bg: "#fffbeb",
    border: "#d97706",
    istilah: [
      { kata: "Dividen", def: "Pembagian keuntungan perusahaan kepada pemegang saham. Bisa berupa dividen tunai (uang) atau dividen saham (saham baru). Dibagikan berdasarkan keputusan RUPS." },
      { kata: "Dividend Yield", def: "Rasio dividen per saham terhadap harga saham saat ini, dinyatakan dalam persen. Mengukur seberapa besar dividen yang kamu dapatkan relatif terhadap harga beli saham sekarang." },
      { kata: "Yield on Cost (YoC)", def: "Rasio dividen per saham terhadap harga beli awalmu, bukan harga pasar saat ini. YoC mencerminkan hasil dividen sesungguhnya dari investasi yang sudah kamu buat." },
      { kata: "Snowball Effect", def: "Efek bola salju investasi — dividen yang diterima digunakan untuk membeli saham baru, sehingga di periode berikutnya dividen yang diterima lebih besar, dan seterusnya secara eksponensial." },
      { kata: "Cum Dividen", def: "Tanggal terakhir di mana pembelian saham masih berhak mendapatkan dividen yang akan dibagikan. Beli sebelum cum date = dapat dividen." },
      { kata: "Pajak Dividen", def: "Di Indonesia, dividen dikenakan pajak final 10% untuk investor individu. Artinya dividen yang kamu terima sudah dipotong 10% sebelum masuk ke rekening." },
      { kata: "RUPS (Rapat Umum Pemegang Saham)", def: "Forum pengambilan keputusan tertinggi perusahaan. Keputusan pembagian dividen dan besarannya ditetapkan di RUPS." },
    ],
  },
  {
    kategori: "Alokasi & Strategi",
    warna: "#0369a1",
    bg: "#e0f2fe",
    border: "#0369a1",
    istilah: [
      { kata: "Diversifikasi", def: "Strategi membagi investasi ke berbagai aset, sektor, atau saham yang berbeda untuk mengurangi risiko. Prinsip dasarnya: jangan taruh semua telur dalam satu keranjang." },
      { kata: "Rebalancing", def: "Penyesuaian alokasi portofolio secara berkala agar tetap sesuai dengan target proporsi awal. Dilakukan karena pergerakan harga saham membuat komposisi berubah dari rencana awal." },
      { kata: "Saham Defensif", def: "Saham dari perusahaan yang bisnisnya stabil dan tidak terlalu terpengaruh kondisi ekonomi — seperti utilitas, consumer staples, atau perbankan besar. Return lebih rendah tapi lebih aman." },
      { kata: "Saham Growth", def: "Saham perusahaan yang mengalami pertumbuhan pendapatan dan laba di atas rata-rata industri. Biasanya tidak membayar dividen besar karena laba diinvestasikan kembali untuk tumbuh." },
      { kata: "Saham Turnaround", def: "Saham perusahaan yang sedang dalam proses pemulihan dari kesulitan keuangan atau penurunan kinerja. Berpotensi return besar jika pemulihan berhasil, namun risikonya tinggi." },
      { kata: "Saham Spekulatif", def: "Saham dengan potensi keuntungan sangat tinggi namun risiko kerugian juga sangat besar. Sering bergerak berdasarkan sentimen, rumor, atau tema tertentu — bukan fundamental." },
      { kata: "Risk/Reward Ratio", def: "Perbandingan antara potensi keuntungan dan potensi kerugian dalam sebuah keputusan investasi. Idealnya minimal 2:1, artinya potensi untung dua kali lipat potensi rugi." },
      { kata: "Portofolio", def: "Kumpulan seluruh aset investasi yang dimiliki seorang investor. Portofolio yang baik terdiversifikasi dengan baik sesuai profil risiko investor." },
    ],
  },
  {
    kategori: "Analisis Teknikal",
    warna: "#DC2626",
    bg: "#fff1f2",
    border: "#DC2626",
    istilah: [
      { kata: "Support", def: "Level harga di mana saham cenderung berhenti turun dan memantul naik karena banyaknya permintaan di level tersebut. Berguna sebagai acuan titik beli." },
      { kata: "Resistance", def: "Level harga di mana saham cenderung berhenti naik dan berbalik turun karena banyaknya penawaran di level tersebut. Berguna sebagai acuan titik jual." },
      { kata: "Trend", def: "Arah pergerakan harga saham secara umum. Uptrend (naik), downtrend (turun), atau sideways (mendatar). Trading mengikuti trend umumnya lebih aman dari melawannya." },
      { kata: "Volume", def: "Jumlah lembar saham yang diperdagangkan dalam suatu periode. Volume tinggi mengkonfirmasi kekuatan pergerakan harga — kenaikan dengan volume tinggi lebih valid dari volume rendah." },
      { kata: "Candlestick", def: "Representasi visual pergerakan harga dalam satu periode, menunjukkan harga pembukaan, penutupan, tertinggi, dan terendah. Pola candlestick digunakan untuk memprediksi arah harga." },
      { kata: "Moving Average (MA)", def: "Rata-rata harga dalam periode tertentu (misal MA 20 = rata-rata 20 hari). Digunakan untuk mengidentifikasi trend dan level support/resistance dinamis." },
    ],
  },
];

export default function KamusPage({ onBack }: KamusPageProps) {
  return (
    <div className="min-h-screen bg-[#f5f5f2]">

      {/* Header */}
      <div className="bg-white border-b-2 border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#1a1a1a] mb-4 transition-colors group"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:-translate-x-0.5 transition-transform">
              <path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Kembali ke beranda
          </button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#1a1a1a] tracking-tight mb-2">
                Kamus Istilah Saham
              </h1>
              <p className="text-sm text-gray-500 max-w-lg leading-relaxed">
                Panduan lengkap istilah-istilah yang sering muncul di pasar saham Indonesia — dari yang dasar sampai yang teknikal.
              </p>
            </div>
            <div className="hidden sm:block">
              <div
                className="border-2 border-[#1a1a1a] rounded-lg px-4 py-2 text-center"
                style={{ boxShadow: "3px 3px 0 #1a1a1a", background: "#f0faf4" }}
              >
                <p className="text-2xl font-bold" style={{ color: "#2D8A4E" }}>
                  {KAMUS_DATA.reduce((a, k) => a + k.istilah.length, 0)}
                </p>
                <p className="text-[10px] text-gray-500 font-medium">istilah tersedia</p>
              </div>
            </div>
          </div>

          {/* Kategori quick jump */}
          <div className="flex flex-wrap gap-2 mt-5">
            {KAMUS_DATA.map((k) => (
              <a
                key={k.kategori}
                href={`#${k.kategori.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "dan")}`}
                className="text-[11px] font-medium px-3 py-1.5 rounded-full border-[1.5px] transition-all hover:opacity-80"
                style={{ background: k.bg, color: k.warna, borderColor: k.border }}
              >
                {k.kategori}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {KAMUS_DATA.map((kategori) => (
          <section
            key={kategori.kategori}
            id={kategori.kategori.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "dan")}
          >
            {/* Kategori header */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-6 w-1.5 rounded-full"
                style={{ background: kategori.warna }}
              />
              <h2 className="text-base font-bold text-[#1a1a1a]">{kategori.kategori}</h2>
              <div className="flex-1 border-t border-dashed border-gray-200" />
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: kategori.bg, color: kategori.warna }}
              >
                {kategori.istilah.length} istilah
              </span>
            </div>

            {/* Grid istilah */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {kategori.istilah.map((item) => (
                <div
                  key={item.kata}
                  className="bg-white border-2 border-[#1a1a1a] rounded-lg p-4 hover:-translate-y-0.5 transition-transform"
                  style={{ boxShadow: "2px 2px 0 #1a1a1a" }}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <div
                      className="w-1 h-full min-h-[16px] rounded-full mt-0.5 flex-shrink-0"
                      style={{ background: kategori.warna }}
                    />
                    <p className="text-sm font-bold text-[#1a1a1a] leading-tight">{item.kata}</p>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed pl-3">{item.def}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Disclaimer */}
        <div
          className="bg-white border-2 border-[#1a1a1a] rounded-lg p-4 flex gap-3"
          style={{ boxShadow: "3px 3px 0 #1a1a1a" }}
        >
          <div className="w-5 h-5 rounded-full border-[1.5px] border-gray-300 flex items-center justify-center text-[10px] text-gray-400 flex-shrink-0 mt-0.5">
            !
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-600 mb-1">Catatan Penting</p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Definisi istilah di atas disajikan untuk tujuan edukasi dan kemudahan pemahaman, bukan sebagai saran investasi resmi.
              Untuk keputusan investasi, selalu lakukan riset mandiri dan konsultasikan dengan profesional keuangan berlisensi.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t-2 border-[#1a1a1a] px-4 py-4 mt-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <p className="text-[10px] text-gray-400">HitungLot © 2025 · Kamus Saham Indonesia</p>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500 hover:text-[#1a1a1a] transition-colors group"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="group-hover:-translate-x-0.5 transition-transform">
              <path d="M8 2L3 6L8 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Kembali ke beranda
          </button>
        </div>
      </footer>
    </div>
  );
}
