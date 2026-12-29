"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Check,
  AlertCircle,
} from "lucide-react";

const WHATSAPP_PEMILIK = "628883199088";

export default function LoginPenghuniPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [pin, setPin] = useState("");
  const [lihatPin, setLihatPin] = useState(false);
  const [ingatSaya, setIngatSaya] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const idTrim = identifier.trim();
    const pinTrim = pin.trim();

    if (!idTrim) {
      setError("Masukkan Nomor WhatsApp atau Kode Booking Anda.");
      return;
    }

    if (pinTrim.length !== 6) {
      setError("PIN Akses harus terdiri dari 6 digit angka.");
      return;
    }

    setLoading(true);

    // Simulasi verifikasi (nanti tinggal ganti query ke Supabase tabel `pesanan`)
    setTimeout(() => {
      setLoading(false);
      router.push("/penghuni");
    }, 600);
  };

  const linkLupaPin = `https://wa.me/${WHATSAPP_PEMILIK}?text=${encodeURIComponent(
    "Halo pemilik Rakky Griyo Asri, saya lupa PIN Login akun penghuni saya. Mohon bantuannya untuk reset PIN."
  )}`;

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* ==================== KOLOM KIRI / BANNER ATAS ==================== */}
        <div className="relative h-60 overflow-hidden bg-[#0D1E2B] lg:col-span-6 lg:h-auto lg:min-h-screen">
          <img
            src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80"
            alt="Kamar Rakky Griyo Asri"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B] via-[#0D1E2B]/55 to-[#0D1E2B]/30" />

          {/* Konten Banner Mobile */}
          <div className="absolute inset-0 flex flex-col justify-between p-4 lg:hidden">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Beranda
              </Link>
              <span className="rounded-full bg-[#D4A373] px-3 py-1 text-[10px] font-bold text-[#0D1E2B]">
                Portal Penghuni
              </span>
            </div>

            <div className="flex items-center gap-3 pb-1">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md">
                <img
                  src="/images/hero/Logo-Utama.png"
                  alt="Logo Rakky Griyo Asri"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight text-white">
                <p className="font-serif text-lg font-bold">Rakky Griyo Asri</p>
                <p className="text-[11px] text-slate-200">
                  Tagihan, Smart Lock, &amp; Layanan Kamar
                </p>
              </div>
            </div>
          </div>

          {/* Konten Banner Desktop */}
          <div className="absolute inset-0 hidden flex-col justify-between p-10 text-white lg:flex">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md">
                <img
                  src="/images/hero/Logo-Utama.png"
                  alt="Logo Rakky Griyo Asri"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="font-serif text-base font-bold">
                  Rakky Griyo Asri
                </p>
                <p className="text-xs text-[#D4A373]">Portal Penghuni Kost</p>
              </div>
            </div>

            <div className="max-w-md">
              <h1 className="font-serif text-4xl font-bold leading-tight">
                Kelola Tagihan, Perpanjangan, &amp; Kenyamanan Kamar Anda
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
                Masuk untuk melihat jatuh tempo sewa, kode akses Smart Lock,
                riwayat kwitansi digital, serta kirim laporan perbaikan kamar
                kapan saja.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-xs">
                  Perpanjang 1 Klik
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-xs">
                  Lapor Kendala 24/7
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== KOLOM KANAN: FORM LOGIN ==================== */}
        <div className="flex flex-1 flex-col justify-between px-5 py-7 sm:px-8 lg:col-span-6 lg:justify-center lg:px-14">
          <div className="mx-auto w-full max-w-md lg:rounded-3xl lg:border lg:border-[#0D1E2B]/8 lg:bg-[#FAF8F4] lg:p-8 lg:shadow-sm">
            {/* Link Kembali Desktop */}
            <Link
              href="/"
              className="hidden items-center gap-1.5 text-xs font-medium text-[#0D1E2B]/65 transition hover:text-[#0D1E2B] lg:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Beranda
            </Link>

            <h2 className="font-serif text-2xl font-bold tracking-tight lg:mt-5 lg:text-3xl">
              Masuk Akun Penghuni
            </h2>
            <p className="mt-1.5 text-xs text-[#0D1E2B]/65">
              Gunakan Nomor WhatsApp atau Kode Booking terdaftar Anda.
            </p>

            {/* Error Alert */}
            {error && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#FBEAE8] px-3.5 py-2.5 text-xs font-medium text-[#B33A3A]">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              {/* Input No. WA / Kode Booking */}
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                  Nomor WhatsApp / Kode Booking
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Contoh: 0812-3344-5566 atau RGA-2026-0842"
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-3 text-sm outline-none transition focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              {/* Input PIN 6 Digit */}
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                  PIN Akses / Kata Sandi
                </label>
                <div className="relative mt-1.5">
                  <input
                    type={lihatPin ? "text" : "password"}
                    inputMode="numeric"
                    maxLength={6}
                    value={pin}
                    onChange={(e) =>
                      setPin(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="Masukkan 6 digit PIN"
                    className="w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] py-3 pl-3.5 pr-11 font-mono text-sm tracking-widest outline-none transition focus:border-[#0D1E2B] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setLihatPin((prev) => !prev)}
                    aria-label={lihatPin ? "Sembunyikan PIN" : "Lihat PIN"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0D1E2B]/55 hover:text-[#0D1E2B]"
                  >
                    {lihatPin ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Checkbox Ingat Saya & Lupa PIN */}
              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => setIngatSaya((prev) => !prev)}
                  className="inline-flex items-center gap-2 font-medium text-[#0D1E2B]/80"
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border transition ${
                      ingatSaya
                        ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                        : "border-[#0D1E2B]/30 bg-white"
                    }`}
                  >
                    {ingatSaya && <Check className="h-2.5 w-2.5" />}
                  </span>
                  <span className="lg:hidden">Ingat saya</span>
                  <span className="hidden lg:inline">Ingat perangkat ini</span>
                </button>

                <a
                  href={linkLupaPin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#9A6A2C] hover:underline"
                >
                  <span className="lg:hidden">Lupa PIN?</span>
                  <span className="hidden lg:inline">
                    Lupa PIN? Chat Pemilik
                  </span>
                </a>
              </div>

              {/* Tombol Submit */}
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-full bg-[#0D1E2B] py-3.5 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
              >
                {loading
                  ? "Memverifikasi..."
                  : "Masuk ke Dashboard Penghuni"}
              </button>
            </form>

            {/* Footer Cek Pesanan (Desktop) */}
            <div className="mt-6 hidden items-center justify-between border-t border-[#0D1E2B]/8 pt-4 text-xs lg:flex">
              <span className="text-[#0D1E2B]/60">
                Hanya ingin cek status booking baru?
              </span>
              <Link
                href="/cek-pesanan"
                className="inline-flex items-center gap-1 font-semibold text-[#0D1E2B] hover:underline"
              >
                Cek Pesanan
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Footer Cek Pesanan (Mobile) */}
          <div className="mt-8 border-t border-[#0D1E2B]/10 pt-5 text-center text-xs lg:hidden">
            <p className="text-[#0D1E2B]/60">
              Belum check-in atau mau cek status booking?
            </p>
            <Link
              href="/cek-pesanan"
              className="mt-1 inline-flex items-center gap-1 font-bold text-[#0D1E2B]"
            >
              Cek Pesanan Tanpa Login
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}