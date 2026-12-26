"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";

const FOTO_BUILDING_DUMMY =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80";

const DUMMY_EMAIL = "pemilik@rakkygriyoasri.id";
const DUMMY_PASSWORD = "password1234";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(DUMMY_EMAIL);
  const [password, setPassword] = useState(DUMMY_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      if (email.trim() === DUMMY_EMAIL && password === DUMMY_PASSWORD) {
        router.push("/admin/dashboard");
      } else {
        setError("Email atau kata sandi salah. Gunakan akun demo pemilik.");
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC]">
      {/* ==================== TAMPILAN DESKTOP ==================== */}
      <div className="hidden min-h-screen lg:grid lg:grid-cols-12">
        {/* Kiri: Visual Properti & Brand */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#0D1E2B] p-10 text-white lg:col-span-5">
          <img
            src={FOTO_BUILDING_DUMMY}
            alt="Rakky Griyo Asri"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Overlay gelap hangat agar persis seperti Stitch */}
          <div className="absolute inset-0 bg-[#0D1E2B]/55" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/40 to-[#0D1E2B]/60" />

          {/* Logo Atas */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-sm">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo Rakky Griyo Asri"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-sm font-bold text-white">
                Rakky Griyo Asri
              </p>
              <p className="text-[11px] text-slate-300">
                Property Management System
              </p>
            </div>
          </div>

          {/* Teks Bawah */}
          <div className="relative z-10 max-w-md pb-2">
            <h1 className="font-serif text-3xl font-bold leading-snug tracking-tight xl:text-4xl">
              Kendali Penuh Hunian &amp; Pendapatan dalam Satu Dasbor
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-slate-200/90">
              Pantau tingkat hunian 16 unit kamar, verifikasi pembayaran penyewa,
              dan perbarui ketersediaan website publik secara real-time.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-medium backdrop-blur-xs">
                16 Unit Terkelola
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-medium backdrop-blur-xs">
                Sinkronisasi Website Otomatis
              </span>
            </div>
          </div>
        </div>

        {/* Kanan: Card Form Login */}
        <div className="flex items-center justify-center bg-[#F5F2EC] p-10 lg:col-span-7">
          <div className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 shadow-sm sm:p-10">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0D1E2B]/65 transition hover:text-[#0D1E2B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Website Publik
            </Link>

            <h2 className="mt-4 font-serif text-2xl font-bold text-[#0D1E2B]">
              Masuk Portal Pemilik
            </h2>
            <p className="mt-1 text-xs text-[#0D1E2B]/60">
              Gunakan akun pengelola Rakky Griyo Asri Anda.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="email-desktop"
                  className="block text-[11px] font-semibold text-[#0D1E2B]"
                >
                  Email atau Username
                </label>
                <input
                  id="email-desktop"
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="password-desktop"
                  className="block text-[11px] font-semibold text-[#0D1E2B]"
                >
                  Kata Sandi
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="password-desktop"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 pr-10 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0D1E2B]/50 hover:text-[#0D1E2B]"
                    aria-label="Tampilkan kata sandi"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <label className="inline-flex cursor-pointer items-center gap-2 text-[#0D1E2B]/75">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-[#0D1E2B]/25 accent-[#0D1E2B]"
                  />
                  Ingat perangkat ini
                </label>
                <button
                  type="button"
                  onClick={() =>
                    alert("Hubungi administrator untuk reset kata sandi.")
                  }
                  className="font-medium text-[#9A6A2C] hover:underline"
                >
                  Lupa kata sandi?
                </button>
              </div>

              {error && (
                <p className="rounded-xl bg-[#FBEAE8] px-3 py-2 text-[11px] font-medium text-[#B33A3A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-full bg-[#0D1E2B] py-3 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
              >
                {loading ? "Memproses..." : "Masuk ke Dashboard"}
              </button>

              {/* Info Akun Demo */}
              <div className="rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 px-3.5 py-2.5 text-[11px] text-[#0D1E2B]/70">
                <p className="font-semibold text-[#0D1E2B]">Akun Demo:</p>
                <p>
                  Email: <span className="font-mono">{DUMMY_EMAIL}</span>
                </p>
                <p>
                  Sandi: <span className="font-mono">{DUMMY_PASSWORD}</span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ==================== TAMPILAN MOBILE ==================== */}
      <div className="flex min-h-screen flex-col justify-between bg-[#F5F2EC] px-5 py-6 lg:hidden">
        {/* Link Atas */}
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[#0D1E2B]/75"
        >
          <ArrowLeft className="h-4 w-4" />
          Website Publik
        </Link>

        {/* Form Tengah */}
        <div className="my-auto w-full py-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo Rakky Griyo Asri"
                className="h-full w-full scale-110 object-cover"
              />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-bold text-[#0D1E2B]">
              Portal Pemilik
            </h1>
            <p className="mt-1 text-xs text-[#0D1E2B]/60">
              Rakky Griyo Asri — Kost &amp; Residence
            </p>
          </div>

          {/* Dibungkus card putih lembut persis seperti Stitch */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-4 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs"
          >
            <div>
              <label
                htmlFor="email-mobile"
                className="block text-[11px] font-semibold text-[#0D1E2B]"
              >
                Email / Username
              </label>
              <input
                id="email-mobile"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="password-mobile"
                className="block text-[11px] font-semibold text-[#0D1E2B]"
              >
                Kata Sandi
              </label>
              <input
                id="password-mobile"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-[#FBEAE8] px-3 py-2 text-[11px] font-medium text-[#B33A3A]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full rounded-full bg-[#0D1E2B] py-3 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Masuk ke Dashboard"}
            </button>

            <div className="rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 px-3 py-2 text-[10px] text-[#0D1E2B]/70">
              <span className="font-semibold text-[#0D1E2B]">Demo:</span>{" "}
              <span className="font-mono">{DUMMY_EMAIL}</span> /{" "}
              <span className="font-mono">{DUMMY_PASSWORD}</span>
            </div>
          </form>
        </div>

        {/* Footer Bawah */}
        <p className="text-center text-[11px] text-[#0D1E2B]/45">
          Sistem Manajemen Properti Tunggal
        </p>
      </div>
    </div>
  );
}