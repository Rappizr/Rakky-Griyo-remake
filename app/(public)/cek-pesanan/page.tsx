"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  DataPesanan,
  formatMetodeBayar,
  formatNomorWa,
  formatRupiah,
  hitungDurasiSkema,
} from "@/components/public/cek-pesanan/types";
import { CekPesananForm } from "@/components/public/cek-pesanan/CekPesananForm";
import { KartuHasilPesanan } from "@/components/public/cek-pesanan/KartuHasilPesanan";

export default function HalamanCekPesanan() {
  const [inputKode, setInputKode] = useState("");
  const [pesanan, setPesanan] = useState<DataPesanan | null>(null);
  const [errorPencarian, setErrorPencarian] = useState("");
  const [loading, setLoading] = useState(false);

  const [whatsappPemilik, setWhatsappPemilik] = useState("");
  const [alamatProperti, setAlamatProperti] = useState("");

  const cariPesanan = useCallback(
    async (kodeRaw: string, alamatFallback?: string) => {
      const kodeBersih = kodeRaw.trim().toUpperCase();

      if (!kodeBersih) {
        setErrorPencarian("Masukkan kode booking terlebih dahulu.");
        setPesanan(null);
        return;
      }

      setLoading(true);
      setErrorPencarian("");

      try {
        const [{ data, error }, { data: pengaturanData }] = await Promise.all([
          supabase
            .from("pesanan")
            .select(
              "kode, penghuni, nama_kamar, periode, nominal, status, pin_login, metode_pembayaran"
            )
            .eq("kode", kodeBersih)
            .maybeSingle(),
          alamatFallback || alamatProperti
            ? Promise.resolve({ data: null })
            : supabase
                .from("pengaturan")
                .select("alamat")
                .limit(1)
                .maybeSingle(),
        ]);

        if (error) {
          setPesanan(null);
          setErrorPencarian("Gagal terhubung ke server. Silakan coba lagi.");
          return;
        }

        if (!data) {
          setPesanan(null);
          setErrorPencarian(`Kode booking "${kodeBersih}" tidak ditemukan.`);
          return;
        }

        const alamatFinal =
          alamatFallback ||
          alamatProperti ||
          pengaturanData?.alamat ||
          "Belum diatur";

        const sudahAktif = data.status === "Aktif";
        const ditolak = data.status === "Ditolak";
        const periodeStr = data.periode || "-";

        setPesanan({
          kodeBooking: data.kode,
          status: sudahAktif ? "dikonfirmasi" : "menunggu_verifikasi",
          labelStatus: sudahAktif
            ? "Kamar Dikonfirmasi"
            : ditolak
            ? "Pesanan Ditolak"
            : "Menunggu Verifikasi Pemilik",
          waktuDibuat: "Tercatat di sistem",
          estimasiVerifikasi: sudahAktif
            ? "Terverifikasi oleh pemilik"
            : ditolak
            ? "Ditolak oleh pemilik"
            : "Estimasi < 2 jam kerja",
          catatanKunci: sudahAktif
            ? data.pin_login
              ? `PIN Smart Lock aktif: ${data.pin_login}`
              : "Kunci kamar siap diambil"
            : ditolak
            ? "Silakan hubungi pemilik untuk info lebih lanjut"
            : "PIN Smart Lock akan dikirim",
          namaPenyewa: data.penghuni || "-",
          unitKamar: data.nama_kamar || "-",
          periode: periodeStr,
          durasiSkema: hitungDurasiSkema(periodeStr),
          metodePembayaran: formatMetodeBayar(data.metode_pembayaran),
          total: formatRupiah(Number(data.nominal) || 0),
          lokasi: alamatFinal,
        });
      } catch {
        setPesanan(null);
        setErrorPencarian("Terjadi kesalahan saat mencari kode booking.");
      } finally {
        setLoading(false);
      }
    },
    [alamatProperti]
  );

  useEffect(() => {
    const init = async () => {
      let alamat = "";
      const { data } = await supabase
        .from("pengaturan")
        .select("whatsapp, alamat")
        .limit(1)
        .maybeSingle();

      if (data?.whatsapp) {
        setWhatsappPemilik(formatNomorWa(data.whatsapp));
      }
      if (data?.alamat) {
        alamat = data.alamat;
        setAlamatProperti(data.alamat);
      }

      try {
        const params = new URLSearchParams(window.location.search);
        const kodeDariUrl = params.get("kode")?.trim();
        const kodeTerakhir = localStorage
          .getItem("rga-last-booking-code")
          ?.trim();
        const kodeFinal = kodeDariUrl || kodeTerakhir;

        if (kodeFinal) {
          setInputKode(kodeFinal);
          cariPesanan(kodeFinal, alamat);
        }
      } catch {
        // abaikan jika storage diblokir
      }
    };

    init();
  }, [cariPesanan]);

  const handleCari = async (e: React.FormEvent) => {
    e.preventDefault();
    await cariPesanan(inputKode);
  };

  const linkWhatsApp =
    whatsappPemilik && pesanan
      ? `https://wa.me/${whatsappPemilik}?text=${encodeURIComponent(
          `Halo pemilik Rakky Griyo Asri, saya ingin konfirmasi pesanan dengan kode booking ${pesanan.kodeBooking} atas nama ${pesanan.namaPenyewa}.`
        )}`
      : "";

  return (
    <div className="min-h-screen bg-[#F7F3EC] pb-28 text-[#0D1E2B] md:pb-16">
      {/* Header khusus Mobile */}
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-[#F7F3EC] px-4 py-3 md:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Cek Pesanan
        </Link>
        {pesanan && (
          <span className="text-xs font-medium tracking-wide text-[#9C6F3E]">
            {pesanan.kodeBooking}
          </span>
        )}
      </div>

      {/* Container Utama */}
      <div className="mx-auto w-full max-w-4xl px-4 pt-8 sm:px-6 sm:pt-10 md:pt-16">
        {/* Judul Desktop */}
        <div className="mb-8 hidden text-center md:block">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-[#0D1E2B]">
            Lacak Status Pesanan Kost
          </h1>
          <p className="mt-2.5 text-sm text-slate-600">
            Masukkan kode booking Anda untuk melihat progres verifikasi pemilik
            dan mengunduh kuitansi digital.
          </p>
        </div>

        {/* Form Pencarian */}
        <CekPesananForm
          inputKode={inputKode}
          loading={loading}
          onChangeKode={setInputKode}
          onSubmit={handleCari}
        />

        {/* Pesan Error */}
        {errorPencarian && (
          <div className="mx-auto mt-4 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-xs text-rose-700">
            {errorPencarian}
          </div>
        )}

        {/* Hasil Pesanan */}
        {pesanan && (
          <KartuHasilPesanan pesanan={pesanan} linkWhatsApp={linkWhatsApp} />
        )}

        {/* Banner Ajakan Login Penghuni */}
        <div className="mx-auto mt-6 flex w-full max-w-3xl flex-col items-start justify-between gap-3 rounded-3xl border border-[#0D1E2B]/10 bg-[#0D1E2B] p-5 text-white sm:flex-row sm:items-center sm:px-6 print:hidden">
          <div>
            <p className="text-sm font-bold">Sudah jadi penghuni tetap?</p>
            <p className="mt-0.5 text-xs text-slate-300">
              Masuk dengan Nomor WhatsApp / Kode Booking dan 6 digit PIN untuk
              melihat tagihan, perpanjang sewa, dan riwayat pembayaran.
            </p>
          </div>
          <Link
            href="/penghuni/login"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D4A373] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#c69362]"
          >
            Masuk Portal Penghuni
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}