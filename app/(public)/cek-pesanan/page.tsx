"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Hourglass,
  KeyRound,
  MapPin,
  MessageCircle,
  Download,
} from "lucide-react";

type StatusPesanan = "menunggu_verifikasi" | "dikonfirmasi";

interface DataPesanan {
  kodeBooking: string;
  status: StatusPesanan;
  labelStatus: string;
  waktuDibuat: string;
  estimasiVerifikasi: string;
  catatanKunci: string;
  namaPenyewa: string;
  unitKamar: string;
  periode: string;
  total: string;
  lokasi: string;
}

const DATA_PESANAN_DUMMY: Record<string, DataPesanan> = {
  "RGA-2026-0842": {
    kodeBooking: "RGA-2026-0842",
    status: "menunggu_verifikasi",
    labelStatus: "Menunggu Verifikasi Pemilik",
    waktuDibuat: "27 Nov 2026 • 14:20 WIB",
    estimasiVerifikasi: "Estimasi < 2 jam kerja",
    catatanKunci: "PIN Smart Lock dikirim",
    namaPenyewa: "Nadia Kusuma",
    unitKamar: "Rumah A1 (Lantai 2)",
    periode: "01 Des 2026 – 01 Jan 2027 (1 Bulan)",
    total: "Rp 2.900.000",
    lokasi:
      "Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Prov. Jawa Timur",
  },
  "RGA-2026-0915": {
    kodeBooking: "RGA-2026-0915",
    status: "dikonfirmasi",
    labelStatus: "Kamar Dikonfirmasi",
    waktuDibuat: "25 Nov 2026 • 09:15 WIB",
    estimasiVerifikasi: "Terverifikasi oleh pemilik",
    catatanKunci: "PIN Smart Lock aktif: 4829#",
    namaPenyewa: "Raka Pratama",
    unitKamar: "Rumah B3 (Lantai 1)",
    periode: "01 Des 2026 – 01 Jan 2027 (1 Bulan)",
    total: "Rp 1.850.000",
    lokasi:
      "Dusun Jiyu, Ds. Jiyu, Kec. Kutorejo, Kab. Mojokerto, Prov. Jawa Timur",
  },
};

export default function HalamanCekPesanan() {
  const [inputKode, setInputKode] = useState("RGA-2026-0842");
  const [pesanan, setPesanan] = useState<DataPesanan | null>(
    DATA_PESANAN_DUMMY["RGA-2026-0842"]
  );
  const [errorPencarian, setErrorPencarian] = useState("");

  const handleCari = (e: React.FormEvent) => {
    e.preventDefault();
    const kodeBersih = inputKode.trim().toUpperCase();
    if (!kodeBersih) {
      setErrorPencarian("Masukkan kode booking terlebih dahulu.");
      setPesanan(null);
      return;
    }

    const hasil = DATA_PESANAN_DUMMY[kodeBersih];
    if (hasil) {
      setPesanan(hasil);
      setErrorPencarian("");
    } else {
      setPesanan(null);
      setErrorPencarian(
        `Kode booking "${kodeBersih}" tidak ditemukan. Coba gunakan RGA-2026-0842.`
      );
    }
  };

  const handleSimpanBukti = () => {
    window.print();
  };

  const linkWhatsApp = pesanan
    ? `https://wa.me/628883199088?text=${encodeURIComponent(
        `Halo pemilik Rakky Griyo Asri, saya ingin konfirmasi pesanan dengan kode booking ${pesanan.kodeBooking} atas nama ${pesanan.namaPenyewa}.`
      )}`
    : "https://wa.me/628883199088";

  const sudahDikonfirmasi = pesanan?.status === "dikonfirmasi";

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
        <form
          onSubmit={handleCari}
          className="mx-auto flex w-full max-w-xl items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 shadow-xs"
        >
          <Search className="ml-3 hidden h-4 w-4 shrink-0 text-slate-400 md:block" />
          <input
            type="text"
            value={inputKode}
            onChange={(e) => setInputKode(e.target.value)}
            placeholder="Contoh: RGA-2026-0842"
            className="w-full min-w-0 bg-transparent px-3 py-2 text-sm font-medium text-[#0D1E2B] outline-none placeholder:font-normal placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="shrink-0 whitespace-nowrap rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1a3346]"
          >
            Cek Status
          </button>
        </form>

        {/* Pesan Error */}
        {errorPencarian && (
          <div className="mx-auto mt-4 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-xs text-rose-700">
            {errorPencarian}
          </div>
        )}

        {/* Hasil Pesanan */}
        {pesanan && (
          <div className="mx-auto mt-6 w-full max-w-3xl space-y-5 rounded-3xl border border-slate-200 bg-[#FCF9F4] p-5 shadow-xs sm:p-8">
            {/* Baris Atas: Kode Booking + Badge Status */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-slate-500">
                  Kode Booking
                </p>
                <p className="mt-0.5 text-xl font-bold tracking-wide text-[#0D1E2B] sm:text-2xl">
                  {pesanan.kodeBooking}
                </p>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  sudahDikonfirmasi
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-[#F5E6D3] text-[#9C6F3E]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    sudahDikonfirmasi ? "bg-emerald-600" : "bg-[#9C6F3E]"
                  }`}
                />
                {pesanan.labelStatus}
              </span>
            </div>

            {/* 3 Langkah Progres */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
              {/* Langkah 1 */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold">
                    1. Pesanan Dibuat
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">
                  {pesanan.waktuDibuat}
                </p>
              </div>

              {/* Langkah 2 */}
              <div
                className={`rounded-2xl border p-4 ${
                  sudahDikonfirmasi
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-[#E5C39C] bg-[#FDF6EE]"
                }`}
              >
                <div
                  className={`flex items-center gap-2 ${
                    sudahDikonfirmasi ? "text-emerald-700" : "text-[#9C6F3E]"
                  }`}
                >
                  <Hourglass className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold">
                    2. Verifikasi Pemilik
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">
                  {pesanan.estimasiVerifikasi}
                </p>
              </div>

              {/* Langkah 3 */}
              <div
                className={`rounded-2xl border p-4 ${
                  sudahDikonfirmasi
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-slate-200 bg-white/80"
                }`}
              >
                <div
                  className={`flex items-center gap-2 ${
                    sudahDikonfirmasi ? "text-emerald-700" : "text-slate-500"
                  }`}
                >
                  <KeyRound className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-semibold">
                    3. Kamar Dikonfirmasi
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">
                  {pesanan.catatanKunci}
                </p>
              </div>
            </div>

            {/* Kuitansi Digital Sementara */}
            <div className="rounded-2xl border border-slate-200 bg-[#F5EFE6]/70 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-lg font-bold text-[#0D1E2B]">
                  Kuitansi Digital Sementara
                </h2>
                <span className="text-xs font-medium text-[#9C6F3E]">
                  Rakky Griyo Asri Residence
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] text-slate-500">Nama Penyewa</p>
                  <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                    {pesanan.namaPenyewa}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Unit Rumah</p>
                  <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                    {pesanan.unitKamar}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Periode Sewa</p>
                  <p className="mt-0.5 text-sm font-bold text-[#0D1E2B]">
                    {pesanan.periode}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Total Dibayarkan</p>
                  <p className="mt-0.5 font-serif text-xl font-bold text-[#0D1E2B]">
                    {pesanan.total}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-slate-200/80 pt-4 text-xs">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C6F3E]" />
                <div>
                  <p className="text-[11px] text-slate-500">Lokasi Properti</p>
                  <p className="mt-0.5 font-semibold text-[#0D1E2B]">
                    {pesanan.lokasi}
                  </p>
                </div>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
              <a
                href={linkWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#3A6B4C] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#2f583e] sm:w-auto sm:py-2.5"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Konfirmasi ke WhatsApp Pemilik
              </a>

              <button
                type="button"
                onClick={handleSimpanBukti}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-slate-50 sm:w-auto sm:py-2.5"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                Simpan Bukti Pesanan
              </button>
            </div>
          </div>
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