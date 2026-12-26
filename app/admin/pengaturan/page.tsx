"use client";

import { useState } from "react";
import { Save, MessageCircle, Menu } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type TabPengaturan = "profil" | "rekening" | "hero";

export default function AdminPengaturanPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [activeTab, setActiveTab] = useState<TabPengaturan>("profil");
  const [namaProperti, setNamaProperti] = useState(
    "Rakky Griyo Asri – Kost & Residence"
  );
  const [whatsapp, setWhatsapp] = useState("0812-3456-7890");
  const [email, setEmail] = useState("pemilik@rakkygriyoasri.id");
  const [alamat, setAlamat] = useState(
    "Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Prov. Jawa Timur"
  );
  const [tersimpan, setTersimpan] = useState(false);

  const handleSimpan = () => {
    setTersimpan(true);
    setTimeout(() => setTersimpan(false), 2000);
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
            <Save className="h-3.5 w-3.5" />
            {tersimpan ? "Tersimpan!" : "Simpan Perubahan"}
          </button>
        </div>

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
          {/* Kiri: Form */}
          <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs lg:col-span-7">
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
          </div>

          {/* Kanan: Pratinjau Kartu Kontak Publik */}
          <div className="lg:col-span-5">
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
                      Rakky Griyo Asri
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Kost &amp; Residence
                    </p>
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
          </div>
        </div>
      </main>
    </div>
  );
}