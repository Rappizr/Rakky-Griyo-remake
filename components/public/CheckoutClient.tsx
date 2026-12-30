"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  DEPOSIT_DEFAULT,
  KamarCheckout,
  MetodePembayaran,
  PengaturanBayar,
  formatRupiah,
  formatTanggalIndo,
  generateKodeBooking,
  generatePin,
} from "./checkout/types";
import { CheckoutSuccess } from "./checkout/CheckoutSuccess";
import { CheckoutFormDataDiri } from "./checkout/CheckoutFormDataDiri";
import { CheckoutPembayaran } from "./checkout/CheckoutPembayaran";
import { CheckoutSummary } from "./checkout/CheckoutSummary";

export function CheckoutClient() {
  const searchParams = useSearchParams();
  const unitParam = searchParams.get("unit") || "";
  const durasiBulan = Math.max(1, Number(searchParams.get("durasi") || 1));
  const tanggalMulai =
    searchParams.get("mulai") || new Date().toISOString().split("T")[0];

  const [kamar, setKamar] = useState<KamarCheckout | null>(null);
  const [pengaturan, setPengaturan] = useState<PengaturanBayar>({
    namaBank: "",
    noRekening: "",
    atasNama: "",
    catatanTransfer: "",
  });

  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [statusPenghuni, setStatusPenghuni] = useState("Karyawan");

  const [fileKtp, setFileKtp] = useState<File | null>(null);
  const [fileBukti, setFileBukti] = useState<File | null>(null);
  const [metode, setMetode] = useState<MetodePembayaran>("va");

  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [errorSubmit, setErrorSubmit] = useState("");
  const [hasilBooking, setHasilBooking] = useState<{
    kode: string;
    pin: string;
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [{ data: dataKamar }, { data: dataPengaturan }] = await Promise.all([
        unitParam
          ? supabase
              .from("kamar")
              .select("id, nama, info, harga, foto")
              .eq("id", unitParam)
              .maybeSingle()
          : supabase
              .from("kamar")
              .select("id, nama, info, harga, foto")
              .limit(1)
              .maybeSingle(),
        supabase
          .from("pengaturan")
          .select("nama_bank, no_rekening, atas_nama, catatan_transfer")
          .limit(1)
          .maybeSingle(),
      ]);

      if (dataKamar) {
        setKamar({
          id: String(dataKamar.id),
          nama: dataKamar.nama || "-",
          info: dataKamar.info || "-",
          harga: Number(dataKamar.harga) || 0,
          foto: dataKamar.foto || "",
        });
      }

      if (dataPengaturan) {
        setPengaturan({
          namaBank: dataPengaturan.nama_bank || "",
          noRekening: dataPengaturan.no_rekening || "",
          atasNama: dataPengaturan.atas_nama || "",
          catatanTransfer: dataPengaturan.catatan_transfer || "",
        });
      }
    };
    fetchData();
  }, [unitParam]);

  const kalkulasi = useMemo(() => {
    const hargaBulanan = kamar?.harga ?? 0;
    const biayaSewa = hargaBulanan * durasiBulan;
    const total = biayaSewa + DEPOSIT_DEFAULT;
    const d = new Date(`${tanggalMulai}T00:00:00`);
    let checkout = "-";
    if (!Number.isNaN(d.getTime())) {
      d.setMonth(d.getMonth() + durasiBulan);
      checkout = formatTanggalIndo(d.toISOString().split("T")[0]);
    }
    return {
      checkIn: formatTanggalIndo(tanggalMulai),
      checkout,
      biayaSewa,
      total,
    };
  }, [kamar, durasiBulan, tanggalMulai]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorSubmit("");
    setLoadingSubmit(true);

    const kodeBaru = generateKodeBooking();
    const pinBaru = generatePin();
    const periode = `${kalkulasi.checkIn} – ${kalkulasi.checkout}`;

try {
      const { error } = await supabase.from("pesanan").insert({
        kode: kodeBaru,
        penghuni: nama.trim(),
        telepon: whatsapp.trim(),
        kamar_id: kamar?.id || null,
        nama_kamar: kamar?.nama || unitParam || "-",
        periode,
        nominal: kalkulasi.total,
        deposit: DEPOSIT_DEFAULT,
        status: "Perlu Verifikasi",
        pin_login: pinBaru,
      });

      if (error) {
        console.error("Error insert pesanan:", error);
        setErrorSubmit("Gagal menyimpan pesanan. Silakan coba lagi.");
        return;
      }

      setHasilBooking({ kode: kodeBaru, pin: pinBaru });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrorSubmit("Terjadi kesalahan saat mengirim pengajuan sewa.");
    } finally {
      setLoadingSubmit(false);
    }
  }

  if (hasilBooking) {
    return (
      <CheckoutSuccess
        kodeBooking={hasilBooking.kode}
        namaKamar={kamar?.nama || unitParam || "Unit Kamar"}
        namaPenyewa={nama}
        total={kalkulasi.total}
        pin={hasilBooking.pin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-28 md:pb-16">
      {/* Header Stepper Desktop */}
      <div className="hidden border-b border-[#0D1E2B]/8 bg-white/70 backdrop-blur-md md:block">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#0D1E2B]/80 transition hover:text-[#0D1E2B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D1E2B] text-[11px] font-bold text-white">
                1
              </span>
              <span className="font-semibold text-[#0D1E2B]">Data Penyewa</span>
            </div>
            <span className="h-px w-8 bg-[#0D1E2B]/30" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C89B6E] text-[11px] font-bold text-white">
                2
              </span>
              <span className="font-semibold text-[#0D1E2B]">
                Metode Pembayaran
              </span>
            </div>
            <span className="h-px w-8 bg-[#0D1E2B]/15" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAE5DC] text-[11px] font-bold text-[#0D1E2B]/60">
                3
              </span>
              <span className="text-[#0D1E2B]/60">Selesai</span>
            </div>
          </div>

          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Rakky Griyo Asri"
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="font-serif text-sm font-bold text-[#0D1E2B]">
              Rakky Griyo Asri
            </span>
          </Link>
        </div>
      </div>

      {/* Header Mobile */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#0D1E2B]/8 bg-[#F5F2EC]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ajukan Sewa
        </Link>
        <span className="text-xs font-medium text-[#9A6A2C]">
          Langkah 2 dari 3
        </span>
      </div>

      <form
        id="checkout-form"
        onSubmit={handleSubmit}
        className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 md:pt-8"
      >
        {/* Ringkasan Mini Mobile */}
        <div className="mb-4 flex items-center gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-3 md:hidden">
          {kamar?.foto ? (
            <img
              src={kamar.foto}
              alt={kamar.nama}
              className="h-16 w-16 shrink-0 rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#EAE5DC] text-[10px] text-[#0D1E2B]/50">
              No Foto
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#9A6A2C]">
              {kamar?.info || "-"} • {durasiBulan} Bulan
            </p>
            <p className="truncate text-sm font-bold text-[#0D1E2B]">
              {kamar?.nama || "Pilih Kamar"}
            </p>
            <p className="text-[11px] text-[#0D1E2B]/65">
              {kalkulasi.checkIn} – {kalkulasi.checkout}
            </p>
          </div>
        </div>

        {errorSubmit && (
          <div className="mb-4 rounded-2xl bg-[#FBEAE8] px-4 py-3 text-xs font-medium text-[#B33A3A]">
            {errorSubmit}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">
          <div className="space-y-5 lg:col-span-7">
            <CheckoutFormDataDiri
              nama={nama}
              whatsapp={whatsapp}
              email={email}
              statusPenghuni={statusPenghuni}
              fileKtp={fileKtp}
              onChangeNama={setNama}
              onChangeWhatsapp={setWhatsapp}
              onChangeEmail={setEmail}
              onChangeStatusPenghuni={setStatusPenghuni}
              onChangeFileKtp={setFileKtp}
            />

            <CheckoutPembayaran
              metode={metode}
              pengaturan={pengaturan}
              fileBukti={fileBukti}
              onChangeMetode={setMetode}
              onChangeFileBukti={setFileBukti}
            />
          </div>

          <CheckoutSummary
            kamar={kamar}
            durasiBulan={durasiBulan}
            checkIn={kalkulasi.checkIn}
            checkout={kalkulasi.checkout}
            biayaSewa={kalkulasi.biayaSewa}
            total={kalkulasi.total}
            loadingSubmit={loadingSubmit}
          />
        </div>
      </form>

      {/* Sticky Bottom Bar Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-[#0D1E2B]/10 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[10px] text-[#0D1E2B]/60">Total Bayar</p>
          <p className="font-serif text-lg font-bold text-[#0D1E2B]">
            {formatRupiah(kalkulasi.total)}
          </p>
        </div>
        <button
          type="submit"
          form="checkout-form"
          disabled={loadingSubmit}
          className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
        >
          {loadingSubmit ? "Menyimpan..." : "Konfirmasi Sewa"}
        </button>
      </div>
    </div>
  );
}