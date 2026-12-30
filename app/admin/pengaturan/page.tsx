"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";
import { supabase } from "@/lib/supabase";
import {
  DATA_KOSONG,
  PengaturanData,
  TabPengaturan,
} from "@/components/admin/pengaturan/types";
import { PengaturanPreview } from "@/components/admin/pengaturan/PengaturanPreview";
import { PengaturanForm } from "@/components/admin/pengaturan/PengaturanForm";

export default function AdminPengaturanPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [activeTab, setActiveTab] = useState<TabPengaturan>("profil");

  const [pengaturanId, setPengaturanId] = useState<string | null>(null);
  const [savedData, setSavedData] = useState<PengaturanData>(DATA_KOSONG);
  const [formData, setFormData] = useState<PengaturanData>(DATA_KOSONG);
  const [loading, setLoading] = useState(true);
  const [pesanNotif, setPesanNotif] = useState("");
  const [pesanError, setPesanError] = useState("");

  const tampilkanNotif = (teks: string) => {
    setPesanError("");
    setPesanNotif(teks);
    setTimeout(() => setPesanNotif(""), 2500);
  };

  const tampilkanError = (teks: string) => {
    setPesanNotif("");
    setPesanError(teks);
    setTimeout(() => setPesanError(""), 3500);
  };

  // Ambil data pengaturan dari Supabase saat halaman dibuka
  useEffect(() => {
    const fetchPengaturan = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("pengaturan")
        .select(
          "id, nama_properti, whatsapp, email, alamat, nama_bank, no_rekening, atas_nama, catatan_transfer, judul_hero, subjudul_hero, jam_malam, peraturan"
        )
        .limit(1)
        .maybeSingle();

      if (error) {
        tampilkanError("Gagal memuat pengaturan dari database.");
      } else if (data) {
        const loaded: PengaturanData = {
          namaProperti: data.nama_properti || "",
          whatsapp: data.whatsapp || "",
          email: data.email || "",
          alamat: data.alamat || "",
          namaBank: data.nama_bank || "",
          noRekening: data.no_rekening || "",
          atasNama: data.atas_nama || "",
          catatanTransfer: data.catatan_transfer || "",
          judulHero: data.judul_hero || "",
          subjudulHero: data.subjudul_hero || "",
          jamMalam: data.jam_malam || "",
          peraturan: data.peraturan || "",
        };
        setPengaturanId(String(data.id));
        setSavedData(loaded);
        setFormData(loaded);
      }
      setLoading(false);
    };

    fetchPengaturan();
  }, []);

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
  };

  const handleSimpan = async () => {
    const payload = {
      nama_properti: formData.namaProperti.trim(),
      whatsapp: formData.whatsapp.trim(),
      email: formData.email.trim(),
      alamat: formData.alamat.trim(),
      nama_bank: formData.namaBank.trim(),
      no_rekening: formData.noRekening.trim(),
      atas_nama: formData.atasNama.trim(),
      catatan_transfer: formData.catatanTransfer.trim(),
      judul_hero: formData.judulHero.trim(),
      subjudul_hero: formData.subjudulHero.trim(),
      jam_malam: formData.jamMalam.trim(),
      peraturan: formData.peraturan,
    };

    if (pengaturanId) {
      const { error } = await supabase
        .from("pengaturan")
        .update(payload)
        .eq("id", pengaturanId);

      if (error) {
        tampilkanError("Gagal menyimpan pengaturan ke database.");
        return;
      }
    } else {
      const { data: inserted, error } = await supabase
        .from("pengaturan")
        .insert(payload)
        .select("id")
        .single();

      if (error || !inserted) {
        tampilkanError("Gagal membuat data pengaturan di database.");
        return;
      }
      setPengaturanId(String(inserted.id));
    }

    setSavedData(formData);
    tampilkanNotif("Pengaturan berhasil disimpan ke database.");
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
  };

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

        {pesanNotif && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
            <Check className="h-4 w-4" />
            {pesanNotif}
          </div>
        )}

        {pesanError && (
          <div className="mt-4 rounded-2xl bg-[#FBEAE8] px-4 py-2.5 text-xs font-semibold text-[#B33A3A]">
            {pesanError}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-4 flex w-fit flex-wrap items-center gap-1 rounded-full bg-[#EFECE6] p-1 lg:mt-6">
          {[
            { id: "profil", label: "Profil & Kontak", mobile: "Profil" },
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
        {loading ? (
          <div className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
            Memuat pengaturan...
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:mt-6 lg:grid-cols-12 lg:gap-6">
            <div className="order-1 lg:order-2 lg:col-span-5">
              <PengaturanPreview activeTab={activeTab} formData={formData} />
            </div>

            <div className="order-2 lg:order-1 lg:col-span-7">
              <PengaturanForm
                activeTab={activeTab}
                formData={formData}
                tabKosong={tabKosong}
                adaPerubahan={adaPerubahan}
                onUpdateField={updateField}
                onKosongkan={handleKosongkanTab}
                onSimpan={handleSimpan}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}