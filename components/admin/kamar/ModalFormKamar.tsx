"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { KamarItem, SEMUA_FASILITAS, StatusKamar } from "./types";

interface ModalFormKamarProps {
  mode: "tambah" | "edit";
  kamarAwal?: KamarItem | null;
  onTutup: () => void;
  onSimpan: (data: Omit<KamarItem, "id">, editId?: string) => void;
}

export function ModalFormKamar({
  mode,
  kamarAwal,
  onTutup,
  onSimpan,
}: ModalFormKamarProps) {
  const [formNama, setFormNama] = useState(kamarAwal?.nama ?? "");
  const [formInfo, setFormInfo] = useState(kamarAwal?.info ?? "");
  const [formHarga, setFormHarga] = useState(
    kamarAwal ? String(kamarAwal.harga) : ""
  );
  const [formStatus, setFormStatus] = useState<StatusKamar>(
    kamarAwal?.status ?? "Tersedia"
  );
  const [formFoto, setFormFoto] = useState(kamarAwal?.foto ?? "");
  const [formFasilitas, setFormFasilitas] = useState<string[]>(
    kamarAwal?.fasilitas ?? []
  );

  const toggleFasilitasForm = (fas: string) => {
    setFormFasilitas((prev) =>
      prev.includes(fas) ? prev.filter((f) => f !== fas) : [...prev, fas]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim()) return;

    onSimpan(
      {
        nama: formNama.trim(),
        info: formInfo.trim() || "-",
        harga: Number(formHarga) || 0,
        status: formStatus,
        foto: formFoto.trim(),
        fasilitas: formFasilitas,
      },
      mode === "edit" ? kamarAwal?.id : undefined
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
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold">
            {mode === "tambah" ? "Tambah Kamar Baru" : "Edit Data Kamar"}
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
              Nama / Nomor Kamar
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Kamar VIP Suite A1"
              value={formNama}
              onChange={(e) => setFormNama(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Lantai &amp; Ukuran
            </label>
            <input
              type="text"
              placeholder="Contoh: Lantai 1 • 3m x 4m"
              value={formInfo}
              onChange={(e) => setFormInfo(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Harga / Bulan (Rp)
            </label>
            <input
              type="number"
              required
              min={0}
              placeholder="1500000"
              value={formHarga}
              onChange={(e) => setFormHarga(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Status Kamar
            </label>
            <select
              value={formStatus}
              onChange={(e) => setFormStatus(e.target.value as StatusKamar)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
            >
              <option value="Tersedia">Tersedia</option>
              <option value="Terisi">Terisi</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
            URL Foto Kamar
          </label>
          <input
            type="text"
            placeholder="https://..."
            value={formFoto}
            onChange={(e) => setFormFoto(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
          />
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-semibold text-[#0D1E2B]/75">
            Fasilitas Termasuk
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SEMUA_FASILITAS.map((fas) => {
              const aktif = formFasilitas.includes(fas);
              return (
                <button
                  key={fas}
                  type="button"
                  onClick={() => toggleFasilitasForm(fas)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                    aktif
                      ? "bg-[#0D1E2B] text-white"
                      : "bg-[#EAE5DC] text-[#0D1E2B]/70 hover:bg-[#DDD5C8]"
                  }`}
                >
                  {fas}
                </button>
              );
            })}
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
            {mode === "tambah" ? "Simpan Kamar" : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}