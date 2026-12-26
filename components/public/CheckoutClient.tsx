"use client";

import { useMemo, useState, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  IdCard,
  Landmark,
  QrCode,
  Wallet,
  ReceiptText,
  Upload,
} from "lucide-react";

type MetodePembayaran = "va" | "qris" | "transfer";

const FOTO_KAMAR_DEFAULT =
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80";

const HARGA_BULANAN = 2400000;
const DEPOSIT = 500000;
const KODE_VA_BCA = "8801 0813 9876 5432";

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

function formatTanggalIndo(dateStr: string) {
  if (!dateStr) return "01 Des 2026";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "01 Des 2026";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const unitParam = searchParams.get("unit") || "RGA-A1-LT2";
  const durasiBulan = Math.max(1, Number(searchParams.get("durasi") || 1));
  const tanggalMulai = searchParams.get("mulai") || "2026-12-01";

  const [nama, setNama] = useState("Nadia Kusuma");
  const [whatsapp, setWhatsapp] = useState("0813-9876-5432");
  const [email, setEmail] = useState("nadia.kusuma@mail.com");
  const [statusPenghuni, setStatusPenghuni] = useState("Karyawan");

  const [fileKtp, setFileKtp] = useState<File | null>(null);
  const [fileBukti, setFileBukti] = useState<File | null>(null);
  const [metode, setMetode] = useState<MetodePembayaran>("va");
  const [disalin, setDisalin] = useState(false);
  const [selesai, setSelesai] = useState(false);

  const inputKtpRef = useRef<HTMLInputElement | null>(null);
  const inputBuktiRef = useRef<HTMLInputElement | null>(null);

  const kalkulasi = useMemo(() => {
    const biayaSewa = HARGA_BULANAN * durasiBulan;
    const total = biayaSewa + DEPOSIT;
    const d = new Date(`${tanggalMulai}T00:00:00`);
    let checkout = "01 Jan 2027";
    if (!Number.isNaN(d.getTime())) {
      d.setMonth(d.getMonth() + durasiBulan);
      checkout = formatTanggalIndo(d.toISOString().split("T")[0]);
    }
    return {
      checkIn: formatTanggalIndo(tanggalMulai),
      checkout,
      biayaSewa,
      total,
    };
  }, [durasiBulan, tanggalMulai]);

  const handleCopyVa = async () => {
    try {
      await navigator.clipboard.writeText(KODE_VA_BCA.replace(/\s+/g, ""));
      setDisalin(true);
      setTimeout(() => setDisalin(false), 2000);
    } catch {
      setDisalin(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelesai(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (selesai) {
    return (
      <div className="min-h-screen bg-[#F5F2EC] px-4 py-16">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#0D1E2B]/10 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#0D1E2B]">
            Pengajuan Sewa Berhasil!
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#0D1E2B]/70 sm:text-sm">
            Kamar <strong>VIP Suite A1 ({unitParam})</strong> dikunci sementara
            selama <strong>2 jam</strong> untuk verifikasi pemilik atas nama{" "}
            <strong>{nama}</strong>.
          </p>
          <div className="mt-5 rounded-2xl bg-[#F8F6F2] p-4 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#0D1E2B]/60">Kode Pesanan</span>
              <span className="font-mono font-bold text-[#0D1E2B]">
                RGA-2026-0842
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#0D1E2B]/60">Total Pembayaran</span>
              <span className="font-bold text-[#0D1E2B]">
                {formatRupiah(kalkulasi.total)}
              </span>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/cek-pesanan"
              className="flex-1 rounded-full bg-[#0D1E2B] py-3 text-xs font-semibold text-white transition hover:bg-[#193042]"
            >
              Cek Status Pesanan
            </Link>
            <Link
              href="/"
              className="flex-1 rounded-full border border-[#0D1E2B]/20 py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F5F2EC]"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-28 md:pb-16">
      {/* Header Stepper Khusus Desktop */}
      <div className="hidden border-b border-[#0D1E2B]/8 bg-white/70 backdrop-blur-md md:block">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href="/kamar/kamar-vip-suite-a1"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#0D1E2B]/80 transition hover:text-[#0D1E2B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Kamar VIP A1
          </Link>

          {/* Stepper 1 - 2 - 3 */}
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D1E2B] text-[11px] font-bold text-white">
                1
              </span>
              <span className="font-semibold text-[#0D1E2B]">Data Penyewa</span>
            </div>
            <span className="h-px w-8 bg-[#0D1E2B]/30" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C89B6E] text-[11px] font-bold text-white">
                2
              </span>
              <span className="font-semibold text-[#0D1E2B]">
                Metode Pembayaran
              </span>
            </div>
            <span className="h-px w-8 bg-[#0D1E2B]/15" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAE5DC] text-[11px] font-bold text-[#0D1E2B]/60">
                3
              </span>
              <span className="text-[#0D1E2B]/60">Selesai</span>
            </div>
          </div>

          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Rakky Griyo Asri"
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="font-serif text-sm font-bold text-[#0D1E2B]">
              Rakky Griyo Asri
            </span>
          </Link>
        </div>
      </div>

      {/* Header Khusus Mobile */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#0D1E2B]/8 bg-[#F5F2EC]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <Link
          href="/kamar/kamar-vip-suite-a1"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ajukan Sewa
        </Link>
        <span className="text-xs font-medium text-[#9A6A2C]">
          Langkah 2 dari 3
        </span>
      </div>

      <form
        id="checkout-form"
        onSubmit={handleSubmit}
        className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 md:pt-8"
      >
        {/* Ringkasan Mini Khusus Mobile */}
        <div className="mb-4 flex items-center gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-3 md:hidden">
          <img
            src={FOTO_KAMAR_DEFAULT}
            alt="Kamar VIP Suite A1"
            className="h-16 w-16 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#9A6A2C]">
              Lantai 2 • {durasiBulan} Bulan
            </p>
            <p className="truncate text-sm font-bold text-[#0D1E2B]">
              Kamar VIP Suite A1
            </p>
            <p className="text-[11px] text-[#0D1E2B]/65">
              {kalkulasi.checkIn} – {kalkulasi.checkout}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">
          {/* Kolom Kiri: Form */}
          <div className="space-y-5 lg:col-span-7">
            {/* 1. Data Diri Calon Penghuni */}
            <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
              <h2 className="font-serif text-lg font-bold text-[#0D1E2B] sm:text-xl">
                <span className="md:hidden">1. Data Penyewa</span>
                <span className="hidden md:inline">
                  1. Data Diri Calon Penghuni
                </span>
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                    <span className="md:hidden">Nama Lengkap</span>
                    <span className="hidden md:inline">
                      Nama Lengkap (Sesuai KTP)
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama lengkap"
                    className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                    <span className="md:hidden">No. WhatsApp</span>
                    <span className="hidden md:inline">No. WhatsApp Aktif</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="08xx-xxxx-xxxx"
                    className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
                  />
                </div>

                <div className="hidden sm:block">
                  <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                    <span className="md:hidden">Status</span>
                    <span className="hidden md:inline">Status Penghuni</span>
                  </label>
                  <select
                    value={statusPenghuni}
                    onChange={(e) => setStatusPenghuni(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
                  >
                    <option value="Karyawan">Karyawan</option>
                    <option value="Mahasiswa">Mahasiswa</option>
                    <option value="Wiraswasta">Wiraswasta</option>
                  </select>
                </div>
              </div>

              {/* Upload Foto KTP */}
              <div className="mt-5">
                <p className="mb-1.5 hidden text-[11px] font-semibold text-[#0D1E2B] md:block">
                  Unggah Foto KTP
                </p>
                <input
                  ref={inputKtpRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setFileKtp(e.target.files?.[0] ?? null)}
                />
                <button
                  type="button"
                  onClick={() => inputKtpRef.current?.click()}
                  className="flex w-full items-center gap-3 rounded-2xl border border-dashed border-[#0D1E2B]/25 bg-[#F3EFE8]/70 px-4 py-4 text-left transition hover:border-[#0D1E2B]/50 hover:bg-[#F3EFE8] md:flex-col md:justify-center md:py-7 md:text-center"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0D1E2B] shadow-xs">
                    <IdCard className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#0D1E2B] md:text-sm">
                      {fileKtp
                        ? `Terpilih: ${fileKtp.name}`
                        : "Unggah Foto KTP"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60 md:hidden">
                      Tap untuk ambil foto atau pilih galeri
                    </p>
                    <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 md:block">
                      Format JPG/PNG maks. 5MB • Data terenkripsi untuk
                      verifikasi pemilik
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* 2. Pilih Metode Pembayaran */}
            <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
              <h2 className="font-serif text-lg font-bold text-[#0D1E2B] sm:text-xl">
                <span className="md:hidden">2. Pembayaran</span>
                <span className="hidden md:inline">
                  2. Pilih Metode Pembayaran
                </span>
              </h2>

              {/* Pilihan Metode: Mobile (Stack) & Desktop (3 Kolom) */}
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setMetode("va")}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left transition md:flex-col md:items-start md:gap-2 ${
                    metode === "va"
                      ? "border-[#0D1E2B] bg-[#EEF4F8]"
                      : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
                  }`}
                >
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                    <Landmark className="h-5 w-5 text-[#0D1E2B]" />
                    <div>
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        <span className="md:hidden">Virtual Account BCA</span>
                        <span className="hidden md:inline">Virtual Account</span>
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#0D1E2B]/65 md:hidden">
                        {KODE_VA_BCA}
                      </p>
                      <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 md:block">
                        BCA / Mandiri / BRI
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border md:hidden ${
                      metode === "va"
                        ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                        : "border-[#0D1E2B]/25"
                    }`}
                  >
                    {metode === "va" && <Check className="h-3 w-3" />}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMetode("qris")}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left transition md:flex-col md:items-start md:gap-2 ${
                    metode === "qris"
                      ? "border-[#0D1E2B] bg-[#EEF4F8]"
                      : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
                  }`}
                >
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                    <QrCode className="h-5 w-5 text-[#C89B6E]" />
                    <div>
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        Instant QRIS
                      </p>
                      <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 md:block">
                        Scan semua e-wallet
                      </p>
                    </div>
                  </div>
                  {metode === "qris" && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D1E2B] text-white md:hidden">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMetode("transfer")}
                  className={`hidden items-start gap-2 rounded-2xl border p-4 text-left transition md:flex md:flex-col ${
                    metode === "transfer"
                      ? "border-[#0D1E2B] bg-[#EEF4F8]"
                      : "border-[#0D1E2B]/12 bg-white hover:border-[#0D1E2B]/30"
                  }`}
                >
                  <Wallet className="h-5 w-5 text-[#1C6E4B]" />
                  <div>
                    <p className="text-xs font-bold text-[#0D1E2B]">
                      Transfer Manual
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                      Verifikasi struk
                    </p>
                  </div>
                </button>
              </div>

              {/* Detail Nomor VA (Desktop) */}
              {metode === "va" && (
                <div className="mt-4 hidden items-center justify-between rounded-2xl bg-[#F3EFE8] px-4 py-3.5 md:flex">
                  <div>
                    <p className="text-[11px] text-[#0D1E2B]/60">
                      Nomor Virtual Account BCA
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold tracking-wider text-[#0D1E2B]">
                      {KODE_VA_BCA}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyVa}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E6E0D6] px-3.5 py-1.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#DBD3C7]"
                  >
                    {disalin ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1C6E4B]" />
                        Disalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Salin Kode
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Upload Bukti Transfer (Desktop) */}
              <div className="mt-4 hidden md:block">
                <p className="mb-1.5 text-[11px] font-semibold text-[#0D1E2B]">
                  Unggah Bukti Transfer (Opsional jika bayar di tempat)
                </p>
                <input
                  ref={inputBuktiRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setFileBukti(e.target.files?.[0] ?? null)}
                />
                <button
                  type="button"
                  onClick={() => inputBuktiRef.current?.click()}
                  className="flex w-full items-center justify-between rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-3 text-left transition hover:border-[#0D1E2B]/40"
                >
                  <div className="flex items-center gap-3">
                    {fileBukti ? (
                      <ReceiptText className="h-4.5 w-4.5 text-[#C89B6E]" />
                    ) : (
                      <Upload className="h-4.5 w-4.5 text-[#0D1E2B]/50" />
                    )}
                    <span className="text-xs text-[#0D1E2B]/80">
                      {fileBukti
                        ? `${fileBukti.name} (${(fileBukti.size / 1024 / 1024).toFixed(1)} MB)`
                        : "bukti_transfer_nadia.jpg (klik untuk unggah)"}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#D9F2E2] px-3 py-1 text-[10px] font-semibold text-[#1C6E4B]">
                    {fileBukti ? "Siap Dikirim" : "Opsional"}
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* Kolom Kanan: Ringkasan Pesanan (Desktop) */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-sm">
              <h2 className="font-serif text-lg font-bold text-[#0D1E2B]">
                Ringkasan Pesanan
              </h2>

              <div className="mt-4 flex items-center gap-3.5">
                <img
                  src={FOTO_KAMAR_DEFAULT}
                  alt="Kamar VIP Suite A1"
                  className="h-18 w-18 shrink-0 rounded-2xl object-cover"
                />
                <div>
                  <p className="text-[11px] font-medium text-[#9A6A2C]">
                    VIP A1 • Lantai 2
                  </p>
                  <p className="text-sm font-bold text-[#0D1E2B]">
                    Kamar VIP Suite A1
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
                    Durasi {durasiBulan} Bulan
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#0D1E2B]/10 pt-4 text-xs">
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Check-in</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {kalkulasi.checkIn}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Check-out</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {kalkulasi.checkout}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Sewa {durasiBulan} Bulan</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {formatRupiah(kalkulasi.biayaSewa)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0D1E2B]/70">
                  <span>Deposit Keamanan</span>
                  <span className="font-semibold text-[#0D1E2B]">
                    {formatRupiah(DEPOSIT)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#0D1E2B]/10 pt-4">
                <span className="text-sm font-bold text-[#0D1E2B]">
                  Total Pembayaran
                </span>
                <span className="font-serif text-xl font-bold text-[#0D1E2B]">
                  {formatRupiah(kalkulasi.total)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1E2B] py-3 text-sm font-semibold text-white transition hover:bg-[#193042]"
              >
                Konfirmasi &amp; Ajukan Sewa
                <CheckCircle2 className="h-4 w-4" />
              </button>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#0D1E2B]/55">
                Kamar akan dikunci sementara selama 2 jam untuk verifikasi
                pemilik.
              </p>
            </div>
          </aside>
        </div>
      </form>

      {/* Sticky Bottom Bar (Khusus Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-[#0D1E2B]/10 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[10px] text-[#0D1E2B]/60">Total Bayar</p>
          <p className="font-serif text-lg font-bold text-[#0D1E2B]">
            {formatRupiah(kalkulasi.total)}
          </p>
        </div>
        <button
          type="submit"
          form="checkout-form"
          className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
        >
          Konfirmasi Sewa
        </button>
      </div>
    </div>
  );
}