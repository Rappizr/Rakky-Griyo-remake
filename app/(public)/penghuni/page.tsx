"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  MessageCircle,
  QrCode,
  ReceiptText,
  Snowflake,
  Package,
  ShieldCheck,
  Wrench,
  X,
  CheckCircle2,
  Landmark,
  Copy,
  Home,
  Compass,
  Gavel,
} from "lucide-react";

interface LaporanKendala {
  id: string;
  judul: string;
  keterangan: string;
  tanggal: string;
  status: "Diproses" | "Selesai";
}

interface RiwayatPembayaran {
  id: string;
  judul: string;
  kode: string;
  tanggal: string;
  metode: string;
  nominal: number;
  status: "Lunas" | "Terpotong";
}

const DURASI_OPSI = [
  { bulan: 1, label: "1 Bulan — Rp 2.400.000", nominal: 2400000 },
  { bulan: 3, label: "3 Bulan — Rp 7.000.000 (Hemat Rp 200rb)", nominal: 7000000 },
  { bulan: 6, label: "6 Bulan — Rp 13.800.000 (Hemat Rp 600rb)", nominal: 13800000 },
];

const DATA_RIWAYAT_AWAL: RiwayatPembayaran[] = [
  {
    id: "1",
    judul: "Sewa Des 2026 + Deposit",
    kode: "RGA-2026-889",
    tanggal: "01 Des 2026",
    metode: "QRIS",
    nominal: 2900000,
    status: "Lunas",
  },
  {
    id: "2",
    judul: "Booking Fee VIP Suite A1",
    kode: "RGA-2026-888",
    tanggal: "28 Nov 2026",
    metode: "VA BCA",
    nominal: 300000,
    status: "Terpotong",
  },
];

const FASILITAS = [
  "AC 1 PK",
  "KM Dalam + Water Heater",
  'Smart TV 32"',
  "Meja Kerja & Lemari",
  "Parkir Gratis",
  "Dapur Bersama",
];

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export default function DashboardPenghuniPage() {
  const router = useRouter();

  // Toggle PIN Smart Lock
  const [lihatPin, setLihatPin] = useState(false);

  // State Data
  const [riwayat, setRiwayat] = useState<RiwayatPembayaran[]>(DATA_RIWAYAT_AWAL);
  const [laporanList, setLaporanList] = useState<LaporanKendala[]>([]);

  // State Pop-up Perpanjang & Bayar
  const [modalBayar, setModalBayar] = useState(false);
  const [durasiBulan, setDurasiBulan] = useState(1);
  const [metodeBayar, setMetodeBayar] = useState<"qris" | "transfer">("qris");
  const [rekeningTersalin, setRekeningTersalin] = useState(false);

  // State Pop-up Lapor Kendala & Sukses
  const [modalLapor, setModalLapor] = useState(false);
  const [modalSukses, setModalSukses] = useState(false);
  const [judulKendala, setJudulKendala] = useState("");
  const [keteranganKendala, setKeteranganKendala] = useState("");

  const durasiTerpilih = useMemo(
    () => DURASI_OPSI.find((d) => d.bulan === durasiBulan) ?? DURASI_OPSI[0],
    [durasiBulan]
  );

  const handleKonfirmasiBayar = () => {
    const kodeBaru = `RGA-2026-${Math.floor(900 + Math.random() * 99)}`;
    const baru: RiwayatPembayaran = {
      id: String(Date.now()),
      judul: `Perpanjangan Sewa (${durasiTerpilih.bulan} Bulan)`,
      kode: kodeBaru,
      tanggal: "Hari ini",
      metode: metodeBayar === "qris" ? "QRIS" : "Transfer BCA",
      nominal: durasiTerpilih.nominal,
      status: "Lunas",
    };
    setRiwayat((prev) => [baru, ...prev]);
    setModalBayar(false);
  };

  const handleKirimLaporan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judulKendala.trim()) return;

    const baru: LaporanKendala = {
      id: String(Date.now()),
      judul: judulKendala.trim(),
      keterangan: keteranganKendala.trim(),
      tanggal: "Baru saja",
      status: "Diproses",
    };
    setLaporanList((prev) => [baru, ...prev]);
    setJudulKendala("");
    setKeteranganKendala("");
    setModalLapor(false);
    setModalSukses(true);
  };

  const handleSalinRekening = () => {
    navigator.clipboard?.writeText("123456789012");
    setRekeningTersalin(true);
    setTimeout(() => setRekeningTersalin(false), 1800);
  };

  const handleKeluar = () => {
    router.push("/penghuni/login");
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-24 text-[#0D1E2B] lg:pb-12">
      {/* ==================== HEADER ATAS ==================== */}
      <header className="sticky top-0 z-30 border-b border-[#0D1E2B]/8 bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-xs lg:px-8 lg:py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo Rakky Griyo Asri"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-sm font-bold lg:text-base">
                Portal Penghuni
              </p>
              <p className="hidden text-[11px] text-[#9A6A2C] lg:block">
                Rakky Griyo Asri • Kutorejo
              </p>
            </div>
          </div>

          {/* Aksi Header Desktop */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/"
              className="rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#EFECE6]"
            >
              Beranda Kost
            </Link>
            <a
              href="https://wa.me/628883199088"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#24593E]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Hubungi Pemilik
            </a>
            <button
              type="button"
              onClick={handleKeluar}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE6] px-4 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#E2DCD2]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>

          {/* Aksi Header Mobile */}
          <button
            type="button"
            onClick={handleKeluar}
            className="rounded-full bg-[#EFECE6] px-3.5 py-1.5 text-[11px] font-semibold text-[#0D1E2B] lg:hidden"
          >
            Keluar
          </button>
        </div>
      </header>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="mx-auto max-w-6xl space-y-5 px-4 pt-5 lg:space-y-6 lg:px-8 lg:pt-8">
        {/* Baris 1: Kartu Profil Gelap + Tagihan Berikutnya */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Kartu Profil Penghuni (Kiri) */}
          <section className="rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm sm:p-6 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E]/80 px-3 py-1 text-[10px] font-semibold text-[#D9F2E2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7CE0A8]" />
                    Penghuni Aktif
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-slate-200">
                    Deposit: Rp 500.000
                  </span>
                </div>

                <h1 className="mt-4 font-serif text-2xl font-bold sm:text-3xl">
                  <span className="hidden sm:inline">Halo, </span>Nadia Kusuma
                </h1>
                <p className="mt-1 text-xs text-slate-300">
                  Kamar VIP Suite A1 • Lantai 2
                  <span className="hidden sm:inline">
                    {" "}
                    • Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Mojokerto
                  </span>
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#D4A373]">
                  Periode Kontrak: 01 Des 2026 – 01 Jan 2027
                </p>
              </div>

              <img
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=300&q=80"
                alt="Kamar VIP Suite A1"
                className="h-16 w-16 shrink-0 rounded-2xl border border-white/15 object-cover sm:h-20 sm:w-20"
              />
            </div>

            {/* PIN Smart Lock & WiFi */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between rounded-2xl bg-white/8 px-3.5 py-3">
                <div>
                  <p className="text-[10px] text-slate-300">PIN Smart Lock</p>
                  <p className="mt-0.5 font-mono text-sm font-bold tracking-widest">
                    {lihatPin ? "482913" : "••••••"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLihatPin((prev) => !prev)}
                  className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-white/25"
                >
                  {lihatPin ? "Tutup" : "Lihat"}
                </button>
              </div>

              <div className="rounded-2xl bg-white/8 px-3.5 py-3">
                <p className="text-[10px] text-[#D4A373]">
                  WiFi Kamar (100Mbps)
                </p>
                <p className="mt-0.5 truncate font-mono text-xs font-bold sm:text-sm">
                  <span className="sm:hidden">Jiyu2026</span>
                  <span className="hidden sm:inline">
                    RakkyAsri_Lt2 / Jiyu2026
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* Kartu Tagihan Sewa Berikutnya (Kanan) */}
          <section className="flex flex-col justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#0D1E2B]/65">
                  Tagihan Sewa Berikutnya
                </p>
                <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                  14 Hari Lagi
                </span>
              </div>

              <p className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                Rp 2.400.000
              </p>
              <p className="mt-1 text-xs text-[#0D1E2B]/65">
                Jatuh tempo:{" "}
                <span className="font-semibold text-[#0D1E2B]">
                  01 Januari 2027
                </span>
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-1">
              <button
                type="button"
                onClick={() => setModalBayar(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A373] py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#c69362]"
              >
                <QrCode className="h-4 w-4" />
                <span className="lg:hidden">Bayar QRIS</span>
                <span className="hidden lg:inline">
                  Perpanjang &amp; Bayar (QRIS / VA)
                </span>
              </button>

              <Link
                href="/cek-pesanan"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#0D1E2B]/15 bg-white py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F3EFE8]"
              >
                <span className="lg:hidden">Lihat Kwitansi</span>
                <span className="hidden lg:inline">
                  Lihat Kwitansi Terakhir
                </span>
              </Link>
            </div>
          </section>
        </div>

        {/* Baris 2: Info Pengumuman + Fasilitas & Tata Tertib */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Info & Pengumuman Kost */}
          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold sm:text-xl">
                Info &amp; Pengumuman Kost
              </h2>
              <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                2 Info Baru
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C]">
                  <Snowflake className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    Jadwal Cuci AC Rutin Lantai 2
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#0D1E2B]/65">
                    Minggu, 05 Jan 2027 pukul 10.00 WIB. Mohon konfirmasi jika
                    kamar boleh dimasuki teknisi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B]">
                  <Package className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    Titipan Paket di Meja Resepsionis
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#0D1E2B]/65">
                    1 paket atas nama Nadia Kusuma sudah diterima penjaga kost
                    pagi ini.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Fasilitas Kamar & Tata Tertib */}
          <section className="flex flex-col justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
            <div>
              <h2 className="font-serif text-lg font-bold sm:text-xl">
                Fasilitas Kamar &amp; Tata Tertib
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {FASILITAS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#0D1E2B]/10 bg-[#F3EFE8] px-3.5 py-1.5 text-[11px] font-medium text-[#0D1E2B]/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4 text-[11px] leading-relaxed text-[#0D1E2B]/70">
              <Gavel className="mt-0.5 h-4 w-4 shrink-0 text-[#0D1E2B]/60" />
              <p>
                Jam bertamu maks. 22.00 WIB • Dilarang merokok di dalam kamar •
                Gerbang otomatis 24 jam.
              </p>
            </div>
          </section>
        </div>

        {/* Baris 3: Laporan Kendala & Riwayat Pembayaran */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Laporan Kendala & Perbaikan */}
          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-lg font-bold sm:text-xl">
                  Laporan Kendala &amp; Perbaikan
                </h2>
                <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 sm:block">
                  Laporkan masalah AC, air, listrik, atau WiFi langsung ke
                  pengelola.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalLapor(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0D1E2B] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#193042]"
              >
                <Wrench className="h-3.5 w-3.5" />
                Lapor Kendala
              </button>
            </div>

            {laporanList.length === 0 ? (
              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-8 text-center">
                <ShieldCheck className="h-6 w-6 text-[#0D1E2B]/35" />
                <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
                  Tidak Ada Kendala Aktif
                </p>
                <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                  Klik &quot;Lapor Kendala&quot; jika ada fasilitas kamar yang
                  perlu diperbaiki.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {laporanList.map((lap) => (
                  <div
                    key={lap.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-4"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        {lap.judul}
                      </p>
                      {lap.keterangan && (
                        <p className="mt-0.5 text-[11px] text-[#0D1E2B]/65">
                          {lap.keterangan}
                        </p>
                      )}
                      <p className="mt-1 text-[10px] text-[#9A6A2C]">
                        Dikirim {lap.tanggal}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F8EBD8] px-2.5 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                      {lap.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Riwayat Pembayaran */}
          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-5">
            <h2 className="font-serif text-lg font-bold sm:text-xl">
              Riwayat Pembayaran
            </h2>

            <div className="mt-4 space-y-3">
              {riwayat.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4"
                >
                  <div>
                    <p className="text-xs font-bold text-[#0D1E2B]">
                      {item.judul}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#0D1E2B]/55">
                      {item.kode} • {item.tanggal} • {item.metode}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-[#0D1E2B]">
                      {formatRupiah(item.nominal)}
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        item.status === "Lunas"
                          ? "bg-[#D9F2E2] text-[#1C6E4B]"
                          : "bg-[#E2EFE8] text-[#2E6F4E]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* ==================== BOTTOM NAV MOBILE ==================== */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#0D1E2B]/10 bg-[#FAF8F4]/95 px-2 py-2.5 backdrop-blur-xs lg:hidden">
        <Link
          href="/penghuni"
          className="flex flex-col items-center gap-1 text-[10px] font-bold text-[#0D1E2B]"
        >
          <Home className="h-4.5 w-4.5" />
          Kamarku
        </Link>
        <Link
          href="/cek-pesanan"
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-[#0D1E2B]/55"
        >
          <ReceiptText className="h-4.5 w-4.5" />
          Kwitansi
        </Link>
        <Link
          href="/"
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-[#0D1E2B]/55"
        >
          <Compass className="h-4.5 w-4.5" />
          Beranda
        </Link>
        <a
          href="https://wa.me/628883199088"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-[10px] font-medium text-[#2E6F4E]"
        >
          <MessageCircle className="h-4.5 w-4.5" />
          Pemilik
        </a>
      </nav>

      {/* ==================== POP-UP 1: BAYAR & PERPANJANG SEWA ==================== */}
      {modalBayar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setModalBayar(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold">
                Bayar &amp; Perpanjang Sewa
              </h3>
              <button
                type="button"
                onClick={() => setModalBayar(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFECE6] text-[#0D1E2B]/70 hover:bg-[#E2DCD2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Info Kamar Aktif */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8] px-4 py-3">
              <div>
                <p className="text-[10px] text-[#0D1E2B]/60">Kamar Aktif</p>
                <p className="text-xs font-bold">VIP Suite A1 • Lt. 2</p>
              </div>
              <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                Rp 2.400.000 / bln
              </span>
            </div>

            {/* Durasi Perpanjangan */}
            <div className="mt-4">
              <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                Durasi Perpanjangan
              </label>
              <select
                value={durasiBulan}
                onChange={(e) => setDurasiBulan(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
              >
                {DURASI_OPSI.map((opsi) => (
                  <option key={opsi.bulan} value={opsi.bulan}>
                    {opsi.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Pilih Metode Pembayaran */}
            <div className="mt-4">
              <p className="text-[11px] font-semibold text-[#0D1E2B]">
                Pilih Metode Pembayaran
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setMetodeBayar("qris")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                    metodeBayar === "qris"
                      ? "border-[#0D1E2B] bg-[#EEF4F8]"
                      : "border-[#0D1E2B]/15 bg-[#F3EFE8]"
                  }`}
                >
                  <QrCode className="h-4.5 w-4.5 shrink-0 text-[#0D1E2B]" />
                  <div>
                    <p className="text-xs font-bold">QRIS</p>
                    <p className="text-[10px] text-[#0D1E2B]/60">Scan Instan</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setMetodeBayar("transfer")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                    metodeBayar === "transfer"
                      ? "border-[#0D1E2B] bg-[#EEF4F8]"
                      : "border-[#0D1E2B]/15 bg-[#F3EFE8]"
                  }`}
                >
                  <Landmark className="h-4.5 w-4.5 shrink-0 text-[#9A6A2C]" />
                  <div>
                    <p className="text-xs font-bold">Transfer Bank</p>
                    <p className="text-[10px] text-[#0D1E2B]/60">
                      BCA / Mandiri
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Box Detail Pembayaran */}
            {metodeBayar === "qris" ? (
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-3.5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                  <QrCode className="h-full w-full text-[#0D1E2B]" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
                    QRIS Resmi
                  </span>
                  <p className="mt-1 text-xs font-bold text-[#0D1E2B]">
                    RAKKY GRIYO ASRI KOST
                  </p>
                  <p className="text-[10px] text-[#0D1E2B]/60">
                    GoPay, OVO, DANA, ShopeePay, M-Banking.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-4">
                <div>
                  <p className="text-[10px] font-semibold text-[#9A6A2C]">
                    Bank BCA • a.n. Hendra Rakky
                  </p>
                  <p className="mt-0.5 font-mono text-base font-bold tracking-wider">
                    1234 5678 9012
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSalinRekening}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-[#0D1E2B] shadow-xs"
                >
                  <Copy className="h-3 w-3" />
                  {rekeningTersalin ? "Tersalin!" : "Salin"}
                </button>
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setModalBayar(false)}
                className="rounded-full bg-[#EFECE6] py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#E2DCD2]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleKonfirmasiBayar}
                className="rounded-full bg-[#0D1E2B] py-2.5 text-xs font-semibold text-white hover:bg-[#193042]"
              >
                Konfirmasi Bayar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== POP-UP 2: LAPOR KENDALA KAMAR ==================== */}
      {modalLapor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setModalLapor(false)}
        >
          <form
            onSubmit={handleKirimLaporan}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold">
                Lapor Kendala Kamar
              </h3>
              <button
                type="button"
                onClick={() => setModalLapor(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFECE6] text-[#0D1E2B]/70 hover:bg-[#E2DCD2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                  Judul Kendala
                </label>
                <input
                  type="text"
                  required
                  value={judulKendala}
                  onChange={(e) => setJudulKendala(e.target.value)}
                  placeholder="AC kamar kurang dingin sejak kemarin"
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                  Keterangan Tambahan
                </label>
                <textarea
                  rows={3}
                  value={keteranganKendala}
                  onChange={(e) => setKeteranganKendala(e.target.value)}
                  placeholder="Teknisi bisa masuk antara pukul 10.00 - 15.00 WIB."
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalLapor(false)}
                className="rounded-full bg-[#EFECE6] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#E2DCD2]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#193042]"
              >
                Kirim Laporan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== POP-UP 3: LAPORAN TERKIRIM ==================== */}
      {modalSukses && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setModalSukses(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-7 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D9F2E2] text-[#2E6F4E]">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <h3 className="mt-4 font-serif text-xl font-bold text-[#0D1E2B]">
              Laporan Terkirim!
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#0D1E2B]/65">
              Pemilik kost telah menerima laporan Anda dan akan segera
              menindaklanjuti.
            </p>

            <button
              type="button"
              onClick={() => setModalSukses(false)}
              className="mt-6 w-full rounded-full bg-[#3A6B4C] py-3 text-xs font-semibold text-white transition hover:bg-[#2E573D]"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
}