"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  KamarBeranda,
  PENGATURAN_KOSONG,
  PengaturanBeranda,
  buatSlug,
  formatNomorWa,
} from "@/components/public/beranda/types";
import { HeroSection } from "@/components/public/beranda/HeroSection";
import { KoleksiKamar } from "@/components/public/beranda/KoleksiKamar";
import { DenahInteraktif } from "@/components/public/beranda/DenahInteraktif";
import { LokasiSection } from "@/components/public/beranda/LokasiSection";
import { FaqSection } from "@/components/public/beranda/FaqSection";

export default function HalamanBeranda() {
  const [durasiSewa, setDurasiSewa] = useState("1 Bln");
  const [skemaSewa, setSkemaSewa] = useState<"Kost" | "Kontrak">("Kost");
  const [filterStatus, setFilterStatus] = useState<"Semua" | "Tersedia">(
    "Semua"
  );

  const [rooms, setRooms] = useState<KamarBeranda[]>([]);
  const [pengaturan, setPengaturan] =
    useState<PengaturanBeranda>(PENGATURAN_KOSONG);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ data: dataKamar }, { data: dataPengaturan }] =
          await Promise.all([
            supabase
              .from("kamar")
              .select("id, nama, info, harga, status, foto, fasilitas")
              .order("nama", { ascending: true }),
            supabase
              .from("pengaturan")
              .select(
                "nama_properti, whatsapp, alamat, judul_hero, subjudul_hero"
              )
              .limit(1)
              .maybeSingle(),
          ]);

        if (dataKamar) {
          const mapped: KamarBeranda[] = dataKamar.map((row) => {
            const hargaBulan = Number(row.harga) || 0;
            const infoText = String(row.info || "");
            const matchLantai = infoText.match(/lantai\s*(\d+)/i);
            const floor = matchLantai ? Number(matchLantai[1]) : 1;
            const facilities = Array.isArray(row.fasilitas)
              ? row.fasilitas
              : [];

            return {
              id: String(row.id),
              slug: buatSlug(String(row.nama || ""), String(row.id)),
              name: String(row.nama || "Unit Kamar"),
              info: infoText,
              floor,
              areaSqm: 0,
              pricePerMonth: hargaBulan,
              pricePerYear: hargaBulan * 12,
              status: row.status === "Terisi" ? "Terisi" : "Tersedia",
              image: String(row.foto || ""),
              description: facilities.join(" • "),
              facilities,
            };
          });
          setRooms(mapped);
        }

        if (dataPengaturan) {
          setPengaturan({
            namaProperti: dataPengaturan.nama_properti || "Rakky Griyo Asri",
            whatsapp: dataPengaturan.whatsapp || "",
            alamat: dataPengaturan.alamat || "",
            judulHero: dataPengaturan.judul_hero || "",
            subjudulHero: dataPengaturan.subjudul_hero || "",
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const jumlahTersedia = rooms.filter((r) => r.status === "Tersedia").length;
  const linkWa = pengaturan.whatsapp
    ? `https://wa.me/${formatNomorWa(pengaturan.whatsapp)}`
    : "";

  return (
    <div className="pb-24 md:pb-16">
      <HeroSection
        pengaturan={pengaturan}
        jumlahTersedia={jumlahTersedia}
        durasiSewa={durasiSewa}
        skemaSewa={skemaSewa}
        onChangeDurasi={setDurasiSewa}
        onChangeSkema={setSkemaSewa}
      />

      <KoleksiKamar
        rooms={rooms}
        loading={loading}
        skemaSewa={skemaSewa}
        filterStatus={filterStatus}
        onChangeSkema={setSkemaSewa}
        onChangeFilterStatus={setFilterStatus}
      />

      <DenahInteraktif rooms={rooms} />

      <LokasiSection pengaturan={pengaturan} linkWa={linkWa} />

      <FaqSection faqs={[]} linkWa={linkWa} />

      {linkWa && (
        <a
          href={linkWa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#1C6E4B] px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-[#175B3E] md:inline-flex"
        >
          <MessageCircle className="h-4 w-4" />
          Chat Pemilik
        </a>
      )}
    </div>
  );
}