"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Save,
  MessageCircle,
  Check,
  CreditCard,
  Copy,
  Sparkles,
  ShieldCheck,
  Trash2,
  ArrowUpRight,
} from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type TabPengaturan = "profil" | "rekening" | "hero";

interface PengaturanData {
  namaProperti: string;
  whatsapp: string;
  email: string;
  alamat: string;
  namaBank: string;
  noRekening: string;
  atasNama: string;
  catatanTransfer: string;
  judulHero: string;
  subjudulHero: string;
  jamMalam: string;
  peraturan: string;
}

const DATA_KOSONG: PengaturanData = {
  namaProperti: "",
  whatsapp: "",
  email: "",
  alamat: "",
  namaBank: "",
  noRekening: "",
  atasNama: "",
  catatanTransfer: "",
  judulHero: "",
  subjudulHero: "",
  jamMalam: "",
  peraturan: "",
};

const DATA_AWAL: PengaturanData = {
  namaProperti: "Rakky Griyo Asri – Kost & Residence",
  whatsapp: "0812-3456-7890",
  email: "pemilik@rakkygriyoasri.id",
  alamat:
    "Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Prov. Jawa Timur",
  namaBank: "Bank BCA",
  noRekening: "1234 5678 9012",
  atasNama: "Hendra Rakky",
  catatanTransfer:
    "Harap cantumkan kode booking atau nomor kamar pada berita transfer, lalu unggah bukti pembayaran.",
  judulHero: "Hunian Eksklusif, Nyaman & Asri di Mojokerto",
  subjudulHero:
    "Kost modern dengan fasilitas lengkap, keamanan 24 jam, dan lingkungan tenang untuk istirahat maksimal.",
  jamMalam: "22.00 WIB (Akses kunci mandiri)",
  peraturan:
    "1. Wajib menjaga kebersihan area bersama.\n2. Dilarang membawa hewan peliharaan.\n3. Tamu menginap wajib lapor kepada pemilik.\n4. Dilarang merokok di dalam kamar.",
};

export default function AdminPengaturanPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [activeTab, setActiveTab] = useState<TabPengaturan>("profil");

  // Ganti DATA_AWAL ke DATA_KOSONG jika ingin tampilan awalnya benar-benar kosong
  const [savedData, setSavedData] = useState<PengaturanData>(DATA_AWAL);
  const [formData, setFormData] = useState<PengaturanData>(DATA_AWAL);

  const [tersimpan, setTersimpan] = useState(false);
  const [tersalin, setTersalin] = useState(false);

  const adaPerubahan = useMemo(
    () => JSON.stringify(formData) !== JSON.stringify(savedData),
    [formData, savedData]
  );

  const tabKosong = useMemo(() => {
    if (activeTab === "profil") {
      return !formData.namaProperti && !formData.whatsapp && !formData.alamat;
    }
    if (activeTab === "rekening") {
      return !formData.namaBank && !formData.noRekening && !formData.atasNama;
    }
    return !formData.judulHero && !formData.subjudulHero && !formData.peraturan;
  }, [activeTab, formData]);

  const updateField = <K extends keyof PengaturanData>(
    key: K,
    value: PengaturanData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (tersimpan) setTersimpan(false);
  };

  const handleSimpan = () => {
    setSavedData(formData);
    setTersimpan(true);
    setTimeout(() => setTersimpan(false), 2500);
  };

  const handleKosongkanTab = () => {
    if (activeTab === "profil") {
      setFormData((prev) => ({
        ...prev,
        namaProperti: DATA_KOSONG.namaProperti,
        whatsapp: DATA_KOSONG.whatsapp,
        email: DATA_KOSONG.email,
        alamat: DATA_KOSONG.alamat,
      }));
    } else if (activeTab === "rekening") {
      setFormData((prev) => ({
        ...prev,
        namaBank: DATA_KOSONG.namaBank,
        noRekening: DATA_KOSONG.noRekening,
        atasNama: DATA_KOSONG.atasNama,
        catatanTransfer: DATA_KOSONG.catatanTransfer,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        judulHero: DATA_KOSONG.judulHero,
        subjudulHero: DATA_KOSONG.subjudulHero,
        jamMalam: DATA_KOSONG.jamMalam,
        peraturan: DATA_KOSONG.peraturan,
      }));
    }
    setTersimpan(false);
  };

  const handleSalinRekening = () => {
    if (!formData.noRekening) return;
    navigator.clipboard?.writeText(formData.noRekening.replace(/\s+/g, ""));
    setTersalin(true);
    setTimeout(() => setTersalin(false), 1800);
  };

  const labelTombolSimpan =
    activeTab === "profil"
      ? "Simpan Profil"
      : activeTab === "rekening"
      ? "Simpan Rekening"
      : "Simpan Hero & Aturan";

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:py-8">
        {/* Header Mobile */}
        <div className="flex items-center justify-between border-b border-[#0D1E2B]/8 pb-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="font-serif text-base font-bold">Pengaturan Kost</h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full bg-[#EFECE6] px-3 py-1.5 text-[11px] font-semibold text-[#0D1E2B]"
          >
            Website
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        {/* Header Desktop */}
        <div className="hidden lg:block">
          <h1 className="font-serif text-3xl font-bold tracking-tight">
            Pengaturan Properti &amp; Website
          </h1>
          <p className="mt-1 text-xs text-[#0D1E2B]/65">
            Tambahkan dan kelola profil kost, rekening pembayaran, serta
            peraturan beranda publik.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-4 flex w-fit flex-wrap items-center gap-1 rounded-full bg-[#EFECE6] p-1 lg:mt-6">
          {[
            {
              id: "profil",
              label: "Profil & Kontak",
              mobile: "Profil",
            },
            {
              id: "rekening",
              label: "Rekening Pembayaran",
              mobile: "Rekening",
            },
            {
              id: "hero",
              label: "Hero & Peraturan Kost",
              mobile: "Hero & Aturan",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as TabPengaturan)}
              className={`rounded-full px-3.5 py-2 text-[11px] font-semibold transition lg:px-4 lg:text-xs ${
                activeTab === tab.id
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
              }`}
            >
              <span className="lg:hidden">{tab.mobile}</span>
              <span className="hidden lg:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Grid Form & Live Preview */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          {/* Live Preview (di atas pada Mobile, di kanan pada Desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-5">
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
                    {formData.subjudulHero ||
                      "Subjudul beranda akan tampil di sini."}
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
          </div>

          {/* Form Input (di bawah pada Mobile, di kiri pada Desktop) */}
          <div className="order-2 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:order-1 lg:col-span-7">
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
                    onChange={(e) =>
                      updateField("namaProperti", e.target.value)
                    }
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
                      onChange={(e) => updateField("whatsapp", e.target.value)}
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
                      onChange={(e) => updateField("email", e.target.value)}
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
                    onChange={(e) => updateField("alamat", e.target.value)}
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
                      onChange={(e) => updateField("namaBank", e.target.value)}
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
                      onChange={(e) => updateField("atasNama", e.target.value)}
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
                    onChange={(e) => updateField("noRekening", e.target.value)}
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
                    onChange={(e) =>
                      updateField("catatanTransfer", e.target.value)
                    }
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
                    onChange={(e) => updateField("judulHero", e.target.value)}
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
                    onChange={(e) =>
                      updateField("subjudulHero", e.target.value)
                    }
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
                    onChange={(e) => updateField("jamMalam", e.target.value)}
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
                    onChange={(e) => updateField("peraturan", e.target.value)}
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
                onClick={handleKosongkanTab}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0D1E2B]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F3EFE8]"
              >
                <Trash2 className="h-3.5 w-3.5 text-[#B33A3A]" />
                Kosongkan
              </button>
              <button
                type="button"
                onClick={handleSimpan}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
              >
                <Save className="h-3.5 w-3.5" />
                <span className="sm:hidden">Simpan</span>
                <span className="hidden sm:inline">{labelTombolSimpan}</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}