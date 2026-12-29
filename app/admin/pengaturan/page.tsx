"use client";

import { useState } from "react";
import {
  Save,
  MessageCircle,
  Menu,
  Check,
  CreditCard,
  Copy,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type TabPengaturan = "profil" | "rekening" | "hero";

export default function AdminPengaturanPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [activeTab, setActiveTab] = useState<TabPengaturan>("profil");

  // State Tab 1: Profil & Kontak Pemilik
  const [namaProperti, setNamaProperti] = useState(
    "Rakky Griyo Asri – Kost & Residence"
  );
  const [whatsapp, setWhatsapp] = useState("0812-3456-7890");
  const [email, setEmail] = useState("pemilik@rakkygriyoasri.id");
  const [alamat, setAlamat] = useState(
    "Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Prov. Jawa Timur"
  );

  // State Tab 2: Rekening Pembayaran
  const [namaBank, setNamaBank] = useState("Bank BCA");
  const [noRekening, setNoRekening] = useState("1234 5678 9012");
  const [atasNama, setAtasNama] = useState("Hendra Rakky");
  const [catatanTransfer, setCatatanTransfer] = useState(
    "Harap cantumkan kode booking atau nomor kamar pada berita transfer, lalu unggah bukti pembayaran."
  );

  // State Tab 3: Tampilan Hero & Peraturan
  const [judulHero, setJudulHero] = useState(
    "Hunian Eksklusif, Nyaman & Asri di Mojokerto"
  );
  const [subjudulHero, setSubjudulHero] = useState(
    "Kost modern dengan fasilitas lengkap, keamanan 24 jam, dan lingkungan tenang untuk istirahat maksimal."
  );
  const [jamMalam, setJamMalam] = useState("22.00 WIB (Akses kunci mandiri)");
  const [peraturan, setPeraturan] = useState(
    "1. Wajib menjaga kebersihan area bersama.\n2. Dilarang membawa hewan peliharaan.\n3. Tamu menginap wajib lapor kepada pemilik.\n4. Dilarang merokok di dalam kamar."
  );

  // Notifikasi tersimpan & salin rekening
  const [tersimpan, setTersimpan] = useState(false);
  const [tersalin, setTersalin] = useState(false);

  const handleSimpan = () => {
    setTersimpan(true);
    setTimeout(() => setTersimpan(false), 2500);
  };

  const handleSalinRekening = () => {
    navigator.clipboard?.writeText(noRekening.replace(/\s+/g, ""));
    setTersalin(true);
    setTimeout(() => setTersalin(false), 1800);
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
      />

      {/* KONTEN UTAMA */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => setSidebarTerbuka(true)}
              className="mt-1 rounded-xl border border-[#0D1E2B]/15 bg-white p-2 lg:hidden"
              aria-label="Buka menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
                Pengaturan Properti &amp; Website
              </h1>
              <p className="mt-1 text-xs text-[#0D1E2B]/65">
                Kelola kontak pemilik, rekening pembayaran, dan tampilan beranda
                publik.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSimpan}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            {tersimpan ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#7CE0A8]" />
                Tersimpan!
              </>
            ) : (
              <>
                <Save className="h-3.5 w-3.5" />
                Simpan Perubahan
              </>
            )}
          </button>
        </div>

        {/* Notifikasi Inline */}
        {tersimpan && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
            <Check className="h-4 w-4" />
            Semua perubahan pengaturan berhasil disimpan.
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex w-fit flex-wrap items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-xs font-semibold">
          {[
            { id: "profil", label: "Profil & Kontak Pemilik" },
            { id: "rekening", label: "Rekening Pembayaran" },
            { id: "hero", label: "Tampilan Hero & Peraturan" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as TabPengaturan)}
              className={`rounded-full px-4 py-2 transition ${
                activeTab === tab.id
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Konten Form & Pratinjau */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Kiri: Form Dinamis Sesuai Tab */}
          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs lg:col-span-7">
            {activeTab === "profil" && (
              <>
                <h2 className="font-serif text-lg font-bold">
                  Identitas &amp; Kontak Resmi Kost
                </h2>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                      Nama Properti
                    </label>
                    <input
                      type="text"
                      value={namaProperti}
                      onChange={(e) => setNamaProperti(e.target.value)}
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
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                        Email Notifikasi
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                      value={alamat}
                      onChange={(e) => setAlamat(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === "rekening" && (
              <>
                <h2 className="font-serif text-lg font-bold">
                  Rekening Tujuan Pembayaran Sewa
                </h2>

                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                        Nama Bank / E-Wallet
                      </label>
                      <input
                        type="text"
                        value={namaBank}
                        onChange={(e) => setNamaBank(e.target.value)}
                        placeholder="Contoh: Bank BCA / Mandiri"
                        className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                        Atas Nama Pemilik Rekening
                      </label>
                      <input
                        type="text"
                        value={atasNama}
                        onChange={(e) => setAtasNama(e.target.value)}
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
                      value={noRekening}
                      onChange={(e) => setNoRekening(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 font-mono text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                      Catatan / Instruksi Transfer
                    </label>
                    <textarea
                      rows={3}
                      value={catatanTransfer}
                      onChange={(e) => setCatatanTransfer(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === "hero" && (
              <>
                <h2 className="font-serif text-lg font-bold">
                  Teks Hero Website &amp; Peraturan Kost
                </h2>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                      Judul Utama Hero
                    </label>
                    <input
                      type="text"
                      value={judulHero}
                      onChange={(e) => setJudulHero(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                      Subjudul / Deskripsi Singkat
                    </label>
                    <textarea
                      rows={2}
                      value={subjudulHero}
                      onChange={(e) => setSubjudulHero(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                      Ketentuan Jam Malam
                    </label>
                    <input
                      type="text"
                      value={jamMalam}
                      onChange={(e) => setJamMalam(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0D1E2B]">
                      Daftar Peraturan Kost
                    </label>
                    <textarea
                      rows={4}
                      value={peraturan}
                      onChange={(e) => setPeraturan(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm outline-none focus:border-[#0D1E2B] focus:bg-white"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Kanan: Pratinjau Dinamis Sesuai Tab */}
          <div className="lg:col-span-5">
            {activeTab === "profil" && (
              <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
                <p className="text-[11px] font-semibold text-[#9A6A2C]">
                  Pratinjau Kartu Kontak Publik
                </p>

                <div className="mt-3 rounded-2xl bg-[#0D1E2B] p-5 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1">
                      <img
                        src="/images/hero/Logo-Utama.png"
                        alt="Logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="leading-tight">
                      <p className="font-serif text-sm font-bold">
                        {namaProperti}
                      </p>
                      <p className="text-[11px] text-slate-300">{email}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {alamat}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E] px-3.5 py-1.5 text-[11px] font-semibold text-white">
                    <MessageCircle className="h-3.5 w-3.5" />
                    {whatsapp}
                  </span>
                </div>
              </div>
            )}

            {activeTab === "rekening" && (
              <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
                <p className="text-[11px] font-semibold text-[#9A6A2C]">
                  Pratinjau Kartu Transfer Pembayaran
                </p>

                <div className="mt-3 rounded-2xl bg-[#0D1E2B] p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4A373]">
                      <CreditCard className="h-4 w-4" />
                      {namaBank}
                    </span>
                    <button
                      type="button"
                      onClick={handleSalinRekening}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-white/20"
                    >
                      <Copy className="h-3 w-3" />
                      {tersalin ? "Tersalin!" : "Salin"}
                    </button>
                  </div>

                  <p className="mt-4 font-mono text-xl font-bold tracking-wider">
                    {noRekening}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">a.n. {atasNama}</p>

                  <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-300">
                    {catatanTransfer}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "hero" && (
              <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs">
                <p className="text-[11px] font-semibold text-[#9A6A2C]">
                  Pratinjau Hero &amp; Peraturan Kost
                </p>

                <div className="mt-3 rounded-2xl bg-[#0D1E2B] p-5 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-[#D4A373]">
                    <Sparkles className="h-3 w-3" />
                    Beranda Publik
                  </span>

                  <h3 className="mt-3 font-serif text-lg font-bold leading-snug">
                    {judulHero}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {subjudulHero}
                  </p>

                  <div className="mt-4 rounded-xl bg-white/5 p-3">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#D4A373]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Jam Malam: {jamMalam}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[11px] leading-relaxed text-slate-300">
                      {peraturan}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}