"use client";

import { useState } from "react";
import { ShieldCheck, Wrench, Plus, Pencil, Trash2, X } from "lucide-react";
import { usePenghuni } from "@/components/penghuni/PenghuniContext";
import { LaporanKendala } from "@/components/penghuni/types";
import {
  ModalLaporKendala,
  ModalLaporanTerkirim,
  ModalHapusLaporan,
} from "@/components/penghuni/ModalLaporKendala";

export default function HalamanLaporanPenghuni() {
  const { profil, laporanList, tambahLaporan, editLaporan, hapusLaporan } =
    usePenghuni();
  const [modalLapor, setModalLapor] = useState(false);
  const [laporanEdit, setLaporanEdit] = useState<LaporanKendala | null>(null);
  const [laporanHapus, setLaporanHapus] = useState<LaporanKendala | null>(null);
  const [modalSukses, setModalSukses] = useState(false);
  const [fotoZoom, setFotoZoom] = useState<{
    url: string;
    judul: string;
  } | null>(null);

  const bukaTambah = () => {
    setLaporanEdit(null);
    setModalLapor(true);
  };

  const bukaEdit = (lap: LaporanKendala) => {
    setLaporanEdit(lap);
    setModalLapor(true);
  };

  const tutupModalForm = () => {
    setModalLapor(false);
    setLaporanEdit(null);
  };

  const handleSimpanLaporan = async (
    judul: string,
    keterangan: string,
    fotoUrl?: string | null
  ) => {
    if (laporanEdit) {
      await editLaporan(laporanEdit.id, judul, keterangan, fotoUrl);
      tutupModalForm();
    } else {
      await tambahLaporan(judul, keterangan, fotoUrl || undefined);
      tutupModalForm();
      setModalSukses(true);
    }
  };

  const konfirmasiHapus = async () => {
    if (!laporanHapus) return;
    await hapusLaporan(laporanHapus.id);
    setLaporanHapus(null);
  };

  return (
    <main className="mx-auto max-w-6xl space-y-4 px-4 pt-4 sm:space-y-6 sm:pt-5 lg:px-8 lg:pt-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6A2C] sm:text-[11px]">
            {profil.kamar} • Layanan Perbaikan
          </p>
          <h1 className="mt-0.5 font-serif text-xl font-bold leading-snug sm:mt-1 sm:text-3xl">
            Laporan Kendala &amp; Perbaikan
          </h1>
          <p className="mt-1 text-[11px] leading-relaxed text-[#0D1E2B]/65 sm:text-xs">
            Laporkan masalah AC, air, listrik, atau WiFi kamar langsung ke
            pengelola kost.
          </p>
        </div>

        <button
          type="button"
          onClick={bukaTambah}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042] sm:w-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Buat Laporan Baru</span>
        </button>
      </div>

      {/* Daftar Laporan */}
      <section className="sm:rounded-3xl sm:border sm:border-[#0D1E2B]/8 sm:bg-[#FAF8F4] sm:p-6 sm:shadow-xs">
        {laporanList.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#0D1E2B]/20 bg-[#FAF8F4] px-5 py-12 text-center sm:rounded-2xl sm:bg-[#F3EFE8]/60 sm:px-6 sm:py-14">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-bold text-[#0D1E2B]">
              Belum Ada Laporan Kendala
            </p>
            <p className="mt-1 max-w-sm text-xs text-[#0D1E2B]/60">
              Semua fasilitas kamar Anda dalam kondisi baik. Klik &quot;Buat
              Laporan Baru&quot; jika ada yang perlu diperbaiki teknisi.
            </p>
            <button
              type="button"
              onClick={bukaTambah}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
            >
              <Wrench className="h-3.5 w-3.5" />
              Lapor Kendala
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {laporanList.map((lap) => (
              <div
                key={lap.id}
                className="rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-4 shadow-2xs sm:flex sm:items-start sm:justify-between sm:gap-4 sm:p-5 sm:shadow-none"
              >
                {/* Isi Laporan */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2 sm:block">
                    <p className="text-sm font-bold leading-snug text-[#0D1E2B]">
                      {lap.judul}
                    </p>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold sm:hidden ${
                        lap.status === "Selesai"
                          ? "bg-[#D9F2E2] text-[#1C6E4B]"
                          : "bg-[#F8EBD8] text-[#9A6A2C]"
                      }`}
                    >
                      {lap.status}
                    </span>
                  </div>

                  {lap.keterangan && (
                    <p className="mt-1 text-xs leading-relaxed text-[#0D1E2B]/70">
                      {lap.keterangan}
                    </p>
                  )}

                  {lap.fotoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setFotoZoom({
                          url: lap.fotoUrl!,
                          judul: lap.judul,
                        })
                      }
                      className="mt-2.5 block w-full overflow-hidden rounded-xl border border-[#0D1E2B]/10 sm:inline-block sm:w-auto"
                    >
                      <img
                        src={lap.fotoUrl}
                        alt={lap.judul}
                        className="h-36 w-full object-cover transition hover:opacity-90 sm:h-20 sm:w-28"
                      />
                    </button>
                  )}

                  {/* Footer Mobile */}
                  <div className="mt-3 flex items-center justify-between border-t border-[#D4A373]/25 pt-2.5 sm:mt-2 sm:border-none sm:pt-0">
                    <p className="text-[11px] text-[#9A6A2C]">
                      Dikirim {lap.tanggal}
                    </p>

                    {lap.status !== "Selesai" && (
                      <div className="flex items-center gap-1.5 sm:hidden">
                        <button
                          type="button"
                          onClick={() => bukaEdit(lap)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#ECE7DF] px-2.5 py-1 text-[11px] font-semibold text-[#0D1E2B] transition hover:bg-[#E0D9CE]"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setLaporanHapus(lap)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#FBEAE8] px-2.5 py-1 text-[11px] font-semibold text-[#B33A3A] transition hover:bg-[#F5D6D2]"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Kolom Kanan Desktop */}
                <div className="hidden shrink-0 sm:flex sm:flex-col sm:items-end sm:gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      lap.status === "Selesai"
                        ? "bg-[#D9F2E2] text-[#1C6E4B]"
                        : "bg-[#F8EBD8] text-[#9A6A2C]"
                    }`}
                  >
                    {lap.status}
                  </span>

                  {lap.status !== "Selesai" && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => bukaEdit(lap)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] text-[#0D1E2B] transition hover:bg-[#E0D9CE]"
                        aria-label="Edit laporan"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLaporanHapus(lap)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] transition hover:bg-[#F5D6D2]"
                        aria-label="Hapus laporan"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {modalLapor && (
        <ModalLaporKendala
          laporanAwal={laporanEdit}
          onTutup={tutupModalForm}
          onKirim={handleSimpanLaporan}
        />
      )}

      {modalSukses && (
        <ModalLaporanTerkirim onTutup={() => setModalSukses(false)} />
      )}

      {laporanHapus && (
        <ModalHapusLaporan
          judul={laporanHapus.judul}
          onBatal={() => setLaporanHapus(null)}
          onKonfirmasi={konfirmasiHapus}
        />
      )}

      {fotoZoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setFotoZoom(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-[#0D1E2B] p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setFotoZoom(null)}
              aria-label="Tutup foto"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={fotoZoom.url}
              alt={fotoZoom.judul}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />

            {fotoZoom.judul && (
              <p className="px-3 pb-2 pt-3 text-center text-xs font-medium text-white/90">
                {fotoZoom.judul}
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}