"use client";

import { useRef } from "react";
import { IdCard } from "lucide-react";

interface CheckoutFormDataDiriProps {
  nama: string;
  whatsapp: string;
  email: string;
  statusPenghuni: string;
  fileKtp: File | null;
  onChangeNama: (v: string) => void;
  onChangeWhatsapp: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onChangeStatusPenghuni: (v: string) => void;
  onChangeFileKtp: (file: File | null) => void;
}

export function CheckoutFormDataDiri({
  nama,
  whatsapp,
  email,
  statusPenghuni,
  fileKtp,
  onChangeNama,
  onChangeWhatsapp,
  onChangeEmail,
  onChangeStatusPenghuni,
  onChangeFileKtp,
}: CheckoutFormDataDiriProps) {
  const inputKtpRef = useRef<HTMLInputElement | null>(null);

  return (
    <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
      <h2 className="font-serif text-lg font-bold text-[#0D1E2B] sm:text-xl">
        <span className="md:hidden">1. Data Penyewa</span>
        <span className="hidden md:inline">1. Data Diri Calon Penghuni</span>
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold text-[#0D1E2B]">
            <span className="md:hidden">Nama Lengkap</span>
            <span className="hidden md:inline">Nama Lengkap (Sesuai KTP)</span>
          </label>
          <input
            type="text"
            required
            value={nama}
            onChange={(e) => onChangeNama(e.target.value)}
            placeholder="Masukkan nama lengkap"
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
            onChange={(e) => onChangeWhatsapp(e.target.value)}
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
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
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
            onChange={(e) => onChangeStatusPenghuni(e.target.value)}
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
          onChange={(e) => onChangeFileKtp(e.target.files?.[0] ?? null)}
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
              {fileKtp ? `Terpilih: ${fileKtp.name}` : "Unggah Foto KTP"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60 md:hidden">
              Tap untuk ambil foto atau pilih galeri
            </p>
            <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 md:block">
              Format JPG/PNG maks. 5MB • Untuk verifikasi pemilik
            </p>
          </div>
        </button>
      </div>
    </section>
  );
}