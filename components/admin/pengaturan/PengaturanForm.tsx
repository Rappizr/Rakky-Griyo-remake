"use client";

import { Save, Check, Trash2 } from "lucide-react";
import { PengaturanData, TabPengaturan } from "./types";

interface PengaturanFormProps {
  activeTab: TabPengaturan;
  formData: PengaturanData;
  tabKosong: boolean;
  adaPerubahan: boolean;
  onUpdateField: <K extends keyof PengaturanData>(
    key: K,
    value: PengaturanData[K]
  ) => void;
  onKosongkan: () => void;
  onSimpan: () => void;
}

export function PengaturanForm({
  activeTab,
  formData,
  tabKosong,
  adaPerubahan,
  onUpdateField,
  onKosongkan,
  onSimpan,
}: PengaturanFormProps) {
  const labelTombolSimpan =
    activeTab === "profil"
      ? "Simpan Profil"
      : activeTab === "rekening"
        ? "Simpan Rekening"
        : "Simpan Hero & Aturan";

  return (
    <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
      {/* Header Kartu Form + Status Badge */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-lg font-bold">
            {activeTab === "profil"
              ? "Tambah / Atur Profil Kost"
              : activeTab === "rekening"
                ? "Tambah / Atur Rekening"
                : "Tambah / Atur Hero & Peraturan"}
          </h2>
          <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
            Isi data properti terlebih dahulu lalu klik Simpan.
          </p>
        </div>

        {tabKosong ? (
          <span className="shrink-0 rounded-full bg-[#ECE7DF] px-3 py-1 text-[10px] font-semibold text-[#0D1E2B]/65">
            Belum Diisi
          </span>
        ) : adaPerubahan ? (
          <span className="shrink-0 rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
            Belum Disimpan
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#D9F2E2] px-3 py-1 text-[10px] font-semibold text-[#1C6E4B]">
            <Check className="h-3 w-3" />
            Tersimpan
          </span>
        )}
      </div>

      {/* Isi Input Berdasarkan Tab */}
      {activeTab === "profil" && (
        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Nama Properti
            </label>
            <input
              type="text"
              value={formData.namaProperti}
              onChange={(e) => onUpdateField("namaProperti", e.target.value)}
              placeholder="Contoh: Rakky Griyo Asri – Kost & Residence"
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                Nomor WhatsApp Pemilik
              </label>
              <input
                type="text"
                value={formData.whatsapp}
                onChange={(e) => onUpdateField("whatsapp", e.target.value)}
                placeholder="Contoh: 0812-3456-7890"
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                Email Notifikasi
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => onUpdateField("email", e.target.value)}
                placeholder="Contoh: pemilik@rakkygriyoasri.id"
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Alamat Lengkap
            </label>
            <textarea
              rows={3}
              value={formData.alamat}
              onChange={(e) => onUpdateField("alamat", e.target.value)}
              placeholder="Contoh: Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Prov. Jawa Timur"
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
        </div>
      )}

      {activeTab === "rekening" && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                Nama Bank / E-Wallet
              </label>
              <input
                type="text"
                value={formData.namaBank}
                onChange={(e) => onUpdateField("namaBank", e.target.value)}
                placeholder="Contoh: Bank BCA"
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                Atas Nama Pemilik Rekening
              </label>
              <input
                type="text"
                value={formData.atasNama}
                onChange={(e) => onUpdateField("atasNama", e.target.value)}
                placeholder="Contoh: Hendra Rakky"
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Nomor Rekening
            </label>
            <input
              type="text"
              value={formData.noRekening}
              onChange={(e) => onUpdateField("noRekening", e.target.value)}
              placeholder="Contoh: 1234 5678 9012"
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 font-mono text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Catatan / Instruksi Transfer
            </label>
            <textarea
              rows={3}
              value={formData.catatanTransfer}
              onChange={(e) => onUpdateField("catatanTransfer", e.target.value)}
              placeholder="Contoh: Cantumkan kode booking pada berita transfer..."
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
        </div>
      )}

      {activeTab === "hero" && (
        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Judul Utama Hero
            </label>
            <input
              type="text"
              value={formData.judulHero}
              onChange={(e) => onUpdateField("judulHero", e.target.value)}
              placeholder="Contoh: Hunian Eksklusif, Nyaman & Asri"
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Subjudul / Deskripsi Singkat
            </label>
            <textarea
              rows={2}
              value={formData.subjudulHero}
              onChange={(e) => onUpdateField("subjudulHero", e.target.value)}
              placeholder="Deskripsi singkat properti..."
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Ketentuan Jam Malam
            </label>
            <input
              type="text"
              value={formData.jamMalam}
              onChange={(e) => onUpdateField("jamMalam", e.target.value)}
              placeholder="Contoh: 22.00 WIB (Akses kunci mandiri)"
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Daftar Peraturan Kost
            </label>
            <textarea
              rows={4}
              value={formData.peraturan}
              onChange={(e) => onUpdateField("peraturan", e.target.value)}
              placeholder="Tulis peraturan kost..."
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
        </div>
      )}

      {/* Tombol Aksi di Bawah Form */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[#0D1E2B]/8 pt-4 sm:flex sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={onKosongkan}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0D1E2B]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F3EFE8]"
        >
          <Trash2 className="h-3.5 w-3.5 text-[#B33A3A]" />
          Kosongkan
        </button>
        <button
          type="button"
          onClick={onSimpan}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
        >
          <Save className="h-3.5 w-3.5" />
          <span className="sm:hidden">Simpan</span>
          <span className="hidden sm:inline">{labelTombolSimpan}</span>
        </button>
      </div>
    </div>
  );
}