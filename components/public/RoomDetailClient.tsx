"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  DURASI_OPTIONS,
  KamarDetail,
  PengaturanKamar,
  buatSlug,
  formatNomorWa,
  formatTanggalIndo,
} from "./kamar/types";
import { RoomGallery } from "./kamar/RoomGallery";
import { RoomInfoTabs } from "./kamar/RoomInfoTabs";
import { RoomBookingCard } from "./kamar/RoomBookingCard";

export function RoomDetailClient() {
  const params = useParams<{ slug?: string }>();
  const slugParam = params?.slug || "";

  const [kamar, setKamar] = useState<KamarDetail | null>(null);
  const [pengaturan, setPengaturan] = useState<PengaturanKamar>({
    whatsapp: "",
    peraturan: "",
    jamMalam: "",
  });
  const [loading, setLoading] = useState(true);

  const [durasiId, setDurasiId] = useState<string>("1");
  const [tanggalMasuk, setTanggalMasuk] = useState<string>(
    () => new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ data: listKamar }, { data: dataPengaturan }] =
          await Promise.all([
            supabase
              .from("kamar")
              .select(
                "id, nama, info, deskripsi, harga, deposit, diskon_3_bulan, diskon_6_bulan, diskon_12_bulan, status, tipe, foto, foto_urls, fasilitas"
              ),
            supabase
              .from("pengaturan")
              .select("whatsapp, peraturan, jam_malam")
              .limit(1)
              .maybeSingle(),
          ]);

        if (listKamar && listKamar.length > 0) {
          const found =
            listKamar.find(
              (row) =>
                String(row.id) === slugParam ||
                buatSlug(String(row.nama || ""), String(row.id)) === slugParam
            ) ?? listKamar[0];

          const fotoUtama = String(found.foto || "");
          const fotoUrls = Array.isArray(found.foto_urls)
            ? found.foto_urls.filter(Boolean)
            : fotoUtama
            ? [fotoUtama]
            : [];

          setKamar({
            id: String(found.id),
            nama: String(found.nama || "Unit Kamar"),
            info: String(found.info || ""),
            deskripsi: String(found.deskripsi || ""),
            harga: Number(found.harga) || 0,
            deposit: Number(found.deposit) || 0,
            diskon_3_bulan: Number(found.diskon_3_bulan) || 0,
            diskon_6_bulan: Number(found.diskon_6_bulan) || 0,
            diskon_12_bulan: Number(found.diskon_12_bulan) || 0,
            status: found.status === "Terisi" ? "Terisi" : "Tersedia",
            tipe: found.tipe === "VIP" ? "VIP" : "Biasa",
            foto: fotoUtama,
            fotoUrls,
            fasilitas: Array.isArray(found.fasilitas) ? found.fasilitas : [],
          });
        }

        if (dataPengaturan) {
          setPengaturan({
            whatsapp: dataPengaturan.whatsapp || "",
            peraturan: dataPengaturan.peraturan || "",
            jamMalam: dataPengaturan.jam_malam || "",
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slugParam]);

  const durasiAktif = useMemo(
    () => DURASI_OPTIONS.find((d) => d.id === durasiId) ?? DURASI_OPTIONS[0],
    [durasiId]
  );

  const kalkulasi = useMemo(() => {
    const hargaBulanan = kamar?.harga ?? 0;
    const depositKamar = kamar?.deposit ?? 0;

    const d3 = kamar?.diskon_3_bulan ?? 0;
    const d6 = kamar?.diskon_6_bulan ?? 0;
    const d12 = kamar?.diskon_12_bulan ?? 0;

    // Logika Diskon Berjenjang (Fallback ke diskon durasi sebelumnya jika 0)
    const efektif3 = d3;
    const efektif6 = d6 > 0 ? d6 : efektif3;
    const efektif12 = d12 > 0 ? d12 : efektif6;

    const diskonPersen =
      durasiAktif.bulan === 3
        ? efektif3
        : durasiAktif.bulan === 6
        ? efektif6
        : durasiAktif.bulan === 12
        ? efektif12
        : 0;

    const diskonMaks = Math.max(efektif3, efektif6, efektif12);

    const subtotalNormal = hargaBulanan * durasiAktif.bulan;
    const potongan = Math.round((subtotalNormal * diskonPersen) / 100);
    const biayaSewa = subtotalNormal - potongan;
    const totalPembayaran = biayaSewa + depositKamar;

    let checkoutLabel = "-";
    if (tanggalMasuk) {
      const d = new Date(`${tanggalMasuk}T00:00:00`);
      if (!Number.isNaN(d.getTime())) {
        d.setMonth(d.getMonth() + durasiAktif.bulan);
        checkoutLabel = formatTanggalIndo(d.toISOString().split("T")[0]);
      }
    }

    return {
      biayaSewa,
      potongan,
      diskonPersen,
      diskonMaks,
      depositKamar,
      totalPembayaran,
      checkoutLabel,
    };
  }, [kamar, durasiAktif, tanggalMasuk]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F2EC] text-xs text-[#0D1E2B]/60">
        Memuat detail kamar...
      </div>
    );
  }

  if (!kamar) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F2EC] px-4 text-center">
        <p className="font-serif text-lg font-bold text-[#0D1E2B]">
          Unit kamar tidak ditemukan
        </p>
        <Link
          href="/#koleksi-kamar"
          className="mt-4 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white"
        >
          Kembali ke Daftar Kamar
        </Link>
      </div>
    );
  }

  const pesanWa = encodeURIComponent(
    `Halo pemilik Rakky Griyo Asri, saya tertarik dengan ${kamar.nama} untuk durasi ${durasiAktif.label} mulai ${formatTanggalIndo(tanggalMasuk)}.`
  );
  const linkWa = pengaturan.whatsapp
    ? `https://wa.me/${formatNomorWa(pengaturan.whatsapp)}?text=${pesanWa}`
    : "";

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-28 md:pb-16">
      {/* Header Khusus Mobile */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#0D1E2B]/8 bg-[#F5F2EC]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <Link
          href="/#koleksi-kamar"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="max-w-44 truncate">{kamar.nama}</span>
        </Link>
        {linkWa && (
          <a
            href={linkWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2E6F4E] bg-white px-3 py-1.5 text-xs font-semibold text-[#2E6F4E]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Tanya
          </a>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 md:pt-6 lg:px-8">
        {/* Bar Atas Khusus Desktop */}
        <div className="mb-5 hidden items-center justify-between text-sm md:flex">
          <Link
            href="/#koleksi-kamar"
            className="inline-flex items-center gap-2 font-medium text-[#0D1E2B]/80 transition hover:text-[#0D1E2B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Daftar Kamar
          </Link>
          <span className="font-mono text-xs tracking-wide text-[#0D1E2B]/60">
            UNIT: <strong className="text-[#0D1E2B]">{kamar.id}</strong>
          </span>
        </div>

        <RoomGallery
          namaKamar={kamar.nama}
          fotoUtama={kamar.foto}
          fotoUrls={kamar.fotoUrls}
        />

        <div className="mt-5 grid grid-cols-1 gap-6 md:mt-8 lg:grid-cols-12 lg:gap-8">
          <RoomInfoTabs
            kamar={kamar}
            pengaturan={pengaturan}
            durasiId={durasiId}
            tanggalMasuk={tanggalMasuk}
            checkoutLabel={kalkulasi.checkoutLabel}
            diskonPersen={kalkulasi.diskonPersen}
            diskonMaks={kalkulasi.diskonMaks}
            onChangeDurasi={setDurasiId}
            onChangeTanggal={setTanggalMasuk}
          />

          <RoomBookingCard
            kamar={kamar}
            durasiAktif={durasiAktif}
            durasiId={durasiId}
            tanggalMasuk={tanggalMasuk}
            biayaSewa={kalkulasi.biayaSewa}
            potongan={kalkulasi.potongan}
            diskonPersen={kalkulasi.diskonPersen}
            diskonMaks={kalkulasi.diskonMaks}
            depositKamar={kalkulasi.depositKamar}
            totalPembayaran={kalkulasi.totalPembayaran}
            checkoutLabel={kalkulasi.checkoutLabel}
            linkWa={linkWa}
            whatsappLabel={pengaturan.whatsapp}
            onChangeDurasi={setDurasiId}
            onChangeTanggal={setTanggalMasuk}
          />
        </div>
      </div>
    </div>
  );
}