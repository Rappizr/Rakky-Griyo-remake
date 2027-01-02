"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QrCode, Snowflake, Package, BellOff } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { PengumumanKost, formatRupiah } from "@/components/penghuni/types";
import { usePenghuni } from "@/components/penghuni/PenghuniContext";
import { ModalBayarSewa } from "@/components/penghuni/ModalBayarSewa";

export default function DashboardPenghuniPage() {
  const router = useRouter();
  const { profil, kodeBooking, refreshRiwayat } = usePenghuni();
  const [lihatPin, setLihatPin] = useState(false);
  const [pengumuman] = useState<PengumumanKost[]>([]);
  const [modalBayar, setModalBayar] = useState(false);

  const handleKonfirmasiBayar = async (
    bulan: number,
    nominal: number,
    metode: string
  ) => {
    const tanggalHariIni = new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());

    const keteranganDb = `Perpanjangan Sewa (${bulan} Bulan) - ${profil.kamar} (${profil.nama})`;

    await supabase.from("transaksi_keuangan").insert({
      tanggal: tanggalHariIni,
      keterangan: keteranganDb,
      jenis: "Pemasukan",
      nominal,
      kode_booking: kodeBooking,
      periode: profil.periodeKontrak,
      metode_pembayaran: metode,
    });

    await refreshRiwayat();
    setModalBayar(false);
    router.push("/penghuni/kwitansi");
  };

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 pt-5 lg:space-y-6 lg:px-8 lg:pt-8">
      {/* Baris 1: Kartu Profil Gelap + Tagihan */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        <section className="rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm sm:p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E]/80 px-3 py-1 text-[10px] font-semibold text-[#D9F2E2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7CE0A8]" />
                  Penghuni Aktif
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-slate-200">
                  Deposit: {formatRupiah(profil.deposit)}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-2xl font-bold sm:text-3xl">
                <span className="hidden sm:inline">Halo, </span>
                {profil.nama}
              </h1>
              <p className="mt-1 text-xs text-slate-300">
                {profil.kamar} • {profil.lantai}
                {profil.alamat !== "-" && (
                  <span className="hidden sm:inline"> • {profil.alamat}</span>
                )}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#D4A373]">
                Periode Kontrak: {profil.periodeKontrak}
              </p>
            </div>

            {profil.fotoKamar ? (
              <img
                src={profil.fotoKamar}
                alt={profil.kamar}
                className="h-16 w-16 shrink-0 rounded-2xl border border-white/15 object-cover sm:h-20 sm:w-20"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[10px] text-slate-300 sm:h-20 sm:w-20">
                No Foto
              </div>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between rounded-2xl bg-white/8 px-3.5 py-3">
              <div>
                <p className="text-[10px] text-slate-300">
                  <span className="sm:hidden">PIN Pintu</span>
                  <span className="hidden sm:inline">PIN Smart Lock</span>
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold tracking-widest">
                  {lihatPin
                    ? profil.pinSmartLock || "-"
                    : profil.pinSmartLock
                    ? "••••••"
                    : "-"}
                </p>
              </div>
              {profil.pinSmartLock && (
                <button
                  type="button"
                  onClick={() => setLihatPin((prev) => !prev)}
                  className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-white/25"
                >
                  {lihatPin ? "Tutup" : "Lihat"}
                </button>
              )}
            </div>

            <div className="rounded-2xl bg-white/8 px-3.5 py-3">
              <p className="text-[10px] text-[#D4A373]">Kode Booking</p>
              <p className="mt-0.5 truncate font-mono text-xs font-bold sm:text-sm">
                {kodeBooking || "-"}
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[#0D1E2B]/65">
                <span className="sm:hidden">Tagihan Berikutnya</span>
                <span className="hidden sm:inline">
                  Tagihan Sewa Berikutnya
                </span>
              </p>
              {profil.sisaHari !== null && (
                <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                  {profil.sisaHari} Hari Lagi
                </span>
              )}
            </div>

            <p className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              {formatRupiah(profil.tagihanBerikutnya)}
            </p>
            <p className="mt-1 text-xs text-[#0D1E2B]/65">
              Periode:{" "}
              <span className="font-semibold text-[#0D1E2B]">
                {profil.jatuhTempo}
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
                Perpanjang &amp; Bayar (QRIS / Transfer)
              </span>
            </button>

            <Link
              href="/penghuni/kwitansi"
              className="inline-flex w-full items-center justify-center rounded-full border border-[#0D1E2B]/15 bg-white py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F3EFE8]"
            >
              <span className="lg:hidden">Lihat Kwitansi</span>
              <span className="hidden lg:inline">Lihat Semua Kwitansi</span>
            </Link>
          </div>
        </section>
      </div>

      {/* Baris 2: Info & Pengumuman Kost (Full Width) */}
      <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-bold sm:text-xl">
              Info &amp; Pengumuman Kost
            </h2>
            <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
              Pemberitahuan terbaru langsung dari pengelola Rakky Griyo Asri.
            </p>
          </div>
          {pengumuman.length > 0 && (
            <span className="shrink-0 rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
              {pengumuman.length} Info Baru
            </span>
          )}
        </div>

        {pengumuman.length === 0 ? (
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-8 text-center">
            <BellOff className="h-6 w-6 text-[#0D1E2B]/35" />
            <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
              Belum Ada Pengumuman
            </p>
            <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
              Info terbaru dari pengelola kost akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
            {pengumuman.map((info) => (
              <div
                key={info.id}
                className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    info.tipe === "paket"
                      ? "bg-[#D9F2E2] text-[#1C6E4B]"
                      : "bg-[#F8EBD8] text-[#9A6A2C]"
                  }`}
                >
                  {info.tipe === "paket" ? (
                    <Package className="h-4 w-4" />
                  ) : (
                    <Snowflake className="h-4 w-4" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    {info.judul}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#0D1E2B]/65">
                    {info.isi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {modalBayar && (
        <ModalBayarSewa
          hargaPerBulan={profil.tagihanBerikutnya}
          kamar={profil.kamar}
          onTutup={() => setModalBayar(false)}
          onKonfirmasi={handleKonfirmasiBayar}
        />
      )}
    </main>
  );
}