"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { JenisTransaksi, Transaksi } from "./types";

interface ModalFormTransaksiProps {
  mode: "tambah" | "edit";
  transaksiAwal?: Transaksi | null;
  onTutup: () => void;
  onSimpan: (data: Omit<Transaksi, "id">, editId?: string) => void;
}

export function ModalFormTransaksi({
  mode,
  transaksiAwal,
  onTutup,
  onSimpan,
}: ModalFormTransaksiProps) {
  const [formTanggal, setFormTanggal] = useState(
    transaksiAwal?.tanggal ?? ""
  );
  const [formKeterangan, setFormKeterangan] = useState(
    transaksiAwal?.keterangan ?? ""
  );
  const [formJenis, setFormJenis] = useState<JenisTransaksi>(
    transaksiAwal?.jenis ?? "Pemasukan"
  );
  const [formNominal, setFormNominal] = useState(
    transaksiAwal ? String(transaksiAwal.nominal) : ""
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formKeterangan.trim()) return;

    onSimpan(
      {
        tanggal: formTanggal.trim() || "-",
        keterangan: formKeterangan.trim(),
        jenis: formJenis,
        nominal: Number(formNominal) || 0,
      },
      mode === "edit" ? transaksiAwal?.id : undefined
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
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold">
            {mode === "tambah" ? "Catat Transaksi Baru" : "Edit Transaksi"}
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

        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                Tanggal
              </label>
<input
  type="date"
  required
  value={formTanggal}
  onChange={(e) => setFormTanggal(e.target.value)}
  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
/>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                Jenis Transaksi
              </label>
              <select
                value={formJenis}
                onChange={(e) =>
                  setFormJenis(e.target.value as JenisTransaksi)
                }
                className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
              >
                <option value="Pemasukan">Pemasukan</option>
                <option value="Pengeluaran">Pengeluaran</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Keterangan
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Sewa Kamar / Tagihan Listrik"
              value={formKeterangan}
              onChange={(e) => setFormKeterangan(e.target.value)}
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
            {mode === "tambah" ? "Simpan Transaksi" : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}