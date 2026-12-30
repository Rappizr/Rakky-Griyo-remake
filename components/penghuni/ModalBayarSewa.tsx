"use client";

import { useMemo, useState } from "react";
import { QrCode, Landmark, Copy, X } from "lucide-react";
import { DURASI_OPSI, formatRupiah } from "./types";

interface ModalBayarSewaProps {
  hargaPerBulan: number;
  kamar?: string;
  onTutup: () => void;
  onKonfirmasi: (bulan: number, nominal: number, metode: string) => void;
}

export function ModalBayarSewa({
  hargaPerBulan,
  kamar = "-",
  onTutup,
  onKonfirmasi,
}: ModalBayarSewaProps) {
  const [durasiBulan, setDurasiBulan] = useState(1);
  const [metodeBayar, setMetodeBayar] = useState<"qris" | "transfer">("qris");
  const [rekeningTersalin, setRekeningTersalin] = useState(false);

  const durasiTerpilih = useMemo(
    () => DURASI_OPSI.find((d) => d.bulan === durasiBulan) ?? DURASI_OPSI[0],
    [durasiBulan]
  );

  const totalNominal = hargaPerBulan * durasiTerpilih.pengali;

  const handleSalinRekening = () => {
    navigator.clipboard?.writeText("123456789012");
    setRekeningTersalin(true);
    setTimeout(() => setRekeningTersalin(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold">
            Bayar &amp; Perpanjang Sewa
          </h3>
          <button
            type="button"
            onClick={onTutup}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFECE6] text-[#0D1E2B]/70 hover:bg-[#E2DCD2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8] px-4 py-3">
          <div>
            <p className="text-[10px] text-[#0D1E2B]/60">Kamar Aktif</p>
            <p className="text-xs font-bold">{kamar}</p>
          </div>
          <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
            {formatRupiah(hargaPerBulan)} / bln
          </span>
        </div>

        <div className="mt-4">
          <label className="block text-[11px] font-semibold text-[#0D1E2B]">
            Durasi Perpanjangan
          </label>
          <select
            value={durasiBulan}
            onChange={(e) => setDurasiBulan(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
          >
            {DURASI_OPSI.map((opsi) => (
              <option key={opsi.bulan} value={opsi.bulan}>
                {opsi.label} — {formatRupiah(hargaPerBulan * opsi.pengali)}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-semibold text-[#0D1E2B]">
            Pilih Metode Pembayaran
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMetodeBayar("qris")}
              className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                metodeBayar === "qris"
                  ? "border-[#0D1E2B] bg-[#EEF4F8]"
                  : "border-[#0D1E2B]/15 bg-[#F3EFE8]"
              }`}
            >
              <QrCode className="h-4.5 w-4.5 shrink-0 text-[#0D1E2B]" />
              <div>
                <p className="text-xs font-bold">QRIS</p>
                <p className="text-[10px] text-[#0D1E2B]/60">Scan Instan</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMetodeBayar("transfer")}
              className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                metodeBayar === "transfer"
                  ? "border-[#0D1E2B] bg-[#EEF4F8]"
                  : "border-[#0D1E2B]/15 bg-[#F3EFE8]"
              }`}
            >
              <Landmark className="h-4.5 w-4.5 shrink-0 text-[#9A6A2C]" />
              <div>
                <p className="text-xs font-bold">Transfer Bank</p>
                <p className="text-[10px] text-[#0D1E2B]/60">BCA / Mandiri</p>
              </div>
            </button>
          </div>
        </div>

        {metodeBayar === "qris" ? (
          <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-3.5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
              <QrCode className="h-full w-full text-[#0D1E2B]" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-[#F8EBD8] px-2.5 py-0.5 text-[10px] font-semibold text-[#9A6A2C]">
                QRIS Resmi
              </span>
              <p className="mt-1 text-xs font-bold text-[#0D1E2B]">
                RAKKY GRIYO ASRI KOST
              </p>
              <p className="text-[10px] text-[#0D1E2B]/60">
                Total: {formatRupiah(totalNominal)}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-4">
            <div>
              <p className="text-[10px] font-semibold text-[#9A6A2C]">
                Total: {formatRupiah(totalNominal)}
              </p>
              <p className="mt-0.5 font-mono text-base font-bold tracking-wider">
                1234 5678 9012
              </p>
            </div>
            <button
              type="button"
              onClick={handleSalinRekening}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-[#0D1E2B] shadow-xs"
            >
              <Copy className="h-3 w-3" />
              {rekeningTersalin ? "Tersalin!" : "Salin"}
            </button>
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onTutup}
            className="rounded-full bg-[#EFECE6] py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#E2DCD2]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() =>
              onKonfirmasi(
                durasiTerpilih.bulan,
                totalNominal,
                metodeBayar === "qris" ? "QRIS" : "Transfer BCA"
              )
            }
            className="rounded-full bg-[#0D1E2B] py-2.5 text-xs font-semibold text-white hover:bg-[#193042]"
          >
            Konfirmasi Bayar
          </button>
        </div>
      </div>
    </div>
  );
}