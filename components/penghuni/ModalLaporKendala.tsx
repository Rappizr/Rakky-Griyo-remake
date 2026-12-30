"use client";

import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

interface ModalLaporKendalaProps {
  onTutup: () => void;
  onKirim: (judul: string, keterangan: string) => void;
}

export function ModalLaporKendala({ onTutup, onKirim }: ModalLaporKendalaProps) {
  const [judul, setJudul] = useState("");
  const [keterangan, setKeterangan] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim()) return;
    onKirim(judul.trim(), keterangan.trim());
    setJudul("");
    setKeterangan("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold">Lapor Kendala Kamar</h3>
          <button
            type="button"
            onClick={onTutup}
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
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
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
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Teknisi bisa masuk antara pukul 10.00 - 15.00 WIB."
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onTutup}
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
  );
}

export function ModalLaporanTerkirim({ onTutup }: { onTutup: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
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
          onClick={onTutup}
          className="mt-6 w-full rounded-full bg-[#3A6B4C] py-3 text-xs font-semibold text-white transition hover:bg-[#2E573D]"
        >
          Selesai
        </button>
      </div>
    </div>
  );
}