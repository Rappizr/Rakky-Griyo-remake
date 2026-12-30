"use client";

export function DashboardChart() {
  return (
    <section className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#9A6A2C]">
            Analitik Properti
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold">
            Tren Pendapatan &amp; Okupansi (6 Bulan)
          </h2>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-medium text-[#0D1E2B]/70">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D4A373]" />
            Pendapatan (Jt)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2E6F4E]" />
            Okupansi (%)
          </span>
        </div>
      </div>

      <div className="mt-5 flex h-44 items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/15 bg-[#F3EFE8]/60 text-xs text-[#0D1E2B]/55">
        Grafik akan tampil otomatis setelah data transaksi tersedia.
      </div>
    </section>
  );
}