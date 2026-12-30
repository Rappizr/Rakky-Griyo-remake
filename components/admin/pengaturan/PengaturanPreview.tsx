"use client";

import { useState } from "react";
import {
  MessageCircle,
  CreditCard,
  Copy,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { PengaturanData, TabPengaturan } from "./types";

interface PengaturanPreviewProps {
  activeTab: TabPengaturan;
  formData: PengaturanData;
}

export function PengaturanPreview({
  activeTab,
  formData,
}: PengaturanPreviewProps) {
  const [tersalin, setTersalin] = useState(false);

  const handleSalinRekening = () => {
    if (!formData.noRekening) return;
    navigator.clipboard?.writeText(formData.noRekening.replace(/\s+/g, ""));
    setTersalin(true);
    setTimeout(() => setTersalin(false), 1800);
  };

  return (
    <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6A2C]">
          Pratinjau Kartu Publik
        </p>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#0D1E2B]/65">
          <span className="h-2 w-2 rounded-full bg-[#D4A373]" />
          Live Preview
        </span>
      </div>

      {activeTab === "profil" && (
        <div className="mt-3 rounded-2xl bg-[#0D1E2B] p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-serif text-sm font-bold">
                {formData.namaProperti || "Nama Properti Belum Diisi"}
              </p>
              <p className="truncate text-[11px] text-[#D4A373]">
                {formData.email || "Boutique Kost & Residence"}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            {formData.alamat ||
              "Alamat kost akan tampil di sini setelah diisi."}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E] px-3.5 py-1.5 text-[11px] font-semibold text-white">
              <MessageCircle className="h-3.5 w-3.5" />
              {formData.whatsapp || "No. WhatsApp"}
            </span>
            <span className="text-[11px] text-slate-400">
              {formData.noRekening
                ? `${formData.namaBank || "Bank"} • ${formData.noRekening}`
                : "Belum ada rekening"}
            </span>
          </div>
        </div>
      )}

      {activeTab === "rekening" && (
        <div className="mt-3 rounded-2xl bg-[#0D1E2B] p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4A373]">
              <CreditCard className="h-4 w-4" />
              {formData.namaBank || "Nama Bank Belum Diisi"}
            </span>
            <button
              type="button"
              onClick={handleSalinRekening}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-white hover:bg-white/20"
            >
              <Copy className="h-3 w-3" />
              {tersalin ? "Tersalin!" : "Salin"}
            </button>
          </div>
          <p className="mt-4 font-mono text-xl font-bold tracking-wider">
            {formData.noRekening || "0000 0000 0000"}
          </p>
          <p className="mt-1 text-xs text-slate-300">
            a.n. {formData.atasNama || "Nama Pemilik"}
          </p>
          <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-300">
            {formData.catatanTransfer ||
              "Catatan transfer akan tampil di sini setelah diisi."}
          </p>
        </div>
      )}

      {activeTab === "hero" && (
        <div className="mt-3 rounded-2xl bg-[#0D1E2B] p-5 text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-[#D4A373]">
            <Sparkles className="h-3 w-3" />
            Beranda Publik
          </span>
          <h3 className="mt-3 font-serif text-lg font-bold leading-snug">
            {formData.judulHero || "Judul Hero Belum Diisi"}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            {formData.subjudulHero || "Subjudul beranda akan tampil di sini."}
          </p>
          <div className="mt-4 rounded-xl bg-white/5 p-3">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D4A373]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Jam Malam: {formData.jamMalam || "-"}
            </p>
            <p className="mt-2 whitespace-pre-line text-[11px] leading-relaxed text-slate-300">
              {formData.peraturan || "Daftar peraturan belum diisi."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}