"use client";

export function AdminLoginHero() {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden bg-[#0D1E2B] p-10 text-white lg:col-span-5">
      {/* Gambar Background */}
      <img
        src="/images/hero/loginpeng.png"
        alt="Rakky Griyo Asri"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[#0D1E2B]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E2B]/95 via-[#0D1E2B]/40 to-[#0D1E2B]/60" />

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
          Pantau tingkat hunian kamar, verifikasi pembayaran penyewa, dan
          perbarui ketersediaan website publik secara real-time.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-medium backdrop-blur-xs">
            Sinkronisasi Website Otomatis
          </span>
        </div>
      </div>
    </div>
  );
}