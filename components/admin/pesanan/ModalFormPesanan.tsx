"use client";

import { useState } from "react";
import { X, RefreshCw } from "lucide-react";
import {
  MetodeBayarPesanan,
  Pesanan,
  StatusPesanan,
  generatePin,
} from "./types";

interface ModalFormPesananProps {
  mode: "tambah" | "edit";
  pesananAwal?: Pesanan | null;
  onTutup: () => void;
  onSimpan: (data: Omit<Pesanan, "id" | "kode">, editId?: string) => void;
}

export function ModalFormPesanan({
  mode,
  pesananAwal,
  onTutup,
  onSimpan,
}: ModalFormPesananProps) {
  const [formPenghuni, setFormPenghuni] = useState(
    pesananAwal?.penghuni ?? ""
  );
  const [formTelepon, setFormTelepon] = useState(pesananAwal?.telepon ?? "");
  const [formKamar, setFormKamar] = useState(pesananAwal?.kamar ?? "");
  const [formPeriode, setFormPeriode] = useState(pesananAwal?.periode ?? "");
  const [formNominal, setFormNominal] = useState(
    pesananAwal ? String(pesananAwal.nominal) : ""
  );
  const [formStatus, setFormStatus] = useState<StatusPesanan>(
    pesananAwal?.status ?? "Perlu Verifikasi"
  );
  const [formMetode, setFormMetode] = useState<MetodeBayarPesanan | "">(
    pesananAwal?.metodePembayaran ?? ""
  );
  const [formPin, setFormPin] = useState(
    () => pesananAwal?.pin ?? generatePin()
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formPenghuni.trim()) return;

    onSimpan(
      {
        penghuni: formPenghuni.trim(),
        telepon: formTelepon.trim() || "-",
        kamar: formKamar.trim() || "-",
        periode: formPeriode.trim() || "-",
        nominal: Number(formNominal) || 0,
        status: formStatus,
        pin: formPin.trim() || generatePin(),
        metodePembayaran: formMetode || undefined,
      },
      mode === "edit" ? pesananAwal?.id : undefined
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold">
            {mode === "tambah" ? "Catat Pesanan Baru" : "Edit Data Pesanan"}
          </h2>
          <button
            type="button"
            onClick={onTutup}
            className="rounded-full p-1.5 text-[#0D1E2B]/60 hover:bg-[#ECE7DF]"
            aria-label="Tutup form"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Nama Penghuni
            </label>
            <input
              type="text"
              required
              placeholder="Nama lengkap penyewa"
              value={formPenghuni}
              onChange={(e) => setFormPenghuni(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Nomor Telepon / WA
            </label>
            <input
              type="text"
              required
              placeholder="08xx-xxxx-xxxx"
              value={formTelepon}
              onChange={(e) => setFormTelepon(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Kamar
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: VIP Suite A1"
              value={formKamar}
              onChange={(e) => setFormKamar(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Nominal (Rp)
            </label>
            <input
              type="number"
              required
              min={0}
              placeholder="0"
              value={formNominal}
              onChange={(e) => setFormNominal(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Periode Sewa
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: 01 Jan 2027 – 01 Feb 2027"
              value={formPeriode}
              onChange={(e) => setFormPeriode(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Status Pesanan
            </label>
            <select
              value={formStatus}
              onChange={(e) => setFormStatus(e.target.value as StatusPesanan)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
            >
              <option value="Perlu Verifikasi">Perlu Verifikasi</option>
              <option value="Aktif">Aktif</option>
              <option value="Ditolak">Ditolak</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Metode Pembayaran
            </label>
            <select
              value={formMetode}
              onChange={(e) =>
                setFormMetode(e.target.value as MetodeBayarPesanan | "")
              }
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
            >
              <option value="">-- Pilih Metode (Opsional) --</option>
              <option value="transfer">Transfer Bank</option>
              <option value="qris">QRIS</option>
              <option value="cash">Cash (Bayar di Tempat)</option>
            </select>
          </div>
        </div>

        {/* PIN Login Otomatis */}
        <div className="mt-4 rounded-2xl border border-[#D4A373]/40 bg-[#F8EBD8]/50 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold text-[#9A6A2C]">
                PIN Login Penyewa (Otomatis Acak)
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold tracking-[0.25em] text-[#0D1E2B]">
                {formPin}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFormPin(generatePin())}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0D1E2B] shadow-xs hover:bg-[#ECE7DF]"
            >
              <RefreshCw className="h-3 w-3" />
              Acak PIN
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onTutup}
            className="rounded-full bg-[#ECE7DF] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B]"
          >
            Batal
          </button>
          <button
            type="submit"
            className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white"
          >
            {mode === "tambah" ? "Simpan Pesanan" : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}