"use client";

import { useState } from "react";
import { X, CheckCircle2, ImagePlus, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface LaporanAwal {
  id: string;
  judul: string;
  keterangan: string;
  fotoUrl?: string;
}

interface ModalLaporKendalaProps {
  laporanAwal?: LaporanAwal | null;
  onTutup: () => void;
  onKirim: (
    judul: string,
    keterangan: string,
    fotoUrl?: string | null
  ) => void | Promise<void>;
}

const MAX_SIZE_MB = 2;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

export function ModalLaporKendala({
  laporanAwal,
  onTutup,
  onKirim,
}: ModalLaporKendalaProps) {
  const modeEdit = Boolean(laporanAwal);
  const [judul, setJudul] = useState(laporanAwal?.judul || "");
  const [keterangan, setKeterangan] = useState(laporanAwal?.keterangan || "");
  const [fotoFile, setFotoFile] = useState<File | null>(null);
  const [fotoPreview, setFotoPreview] = useState(laporanAwal?.fotoUrl || "");
  const [fotoDihapus, setFotoDihapus] = useState(false);
  const [errorFoto, setErrorFoto] = useState("");
  const [uploading, setUploading] = useState(false);

  const handlePilihFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorFoto("File harus berupa gambar (JPG, PNG, WEBP, dll).");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setErrorFoto(`Ukuran foto maksimal ${MAX_SIZE_MB}MB.`);
      e.target.value = "";
      return;
    }

    if (fotoPreview && fotoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(fotoPreview);
    }

    setErrorFoto("");
    setFotoDihapus(false);
    setFotoFile(file);
    setFotoPreview(URL.createObjectURL(file));
    e.target.value = "";
  };

  const handleHapusFoto = () => {
    if (fotoPreview && fotoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(fotoPreview);
    }
    setFotoFile(null);
    setFotoPreview("");
    setFotoDihapus(true);
    setErrorFoto("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || uploading) return;

    setUploading(true);
    setErrorFoto("");

    try {
      let fotoUrlFinal: string | null | undefined = undefined;

      if (fotoFile) {
        const ext = fotoFile.name.split(".").pop() || "jpg";
        const fileName = `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("laporan-foto")
          .upload(fileName, fotoFile);

        if (uploadError) {
          throw uploadError;
        }

        const { data: publicUrlData } = supabase.storage
          .from("laporan-foto")
          .getPublicUrl(fileName);

        fotoUrlFinal = publicUrlData.publicUrl;
      } else if (fotoDihapus) {
        fotoUrlFinal = null;
      }

      await onKirim(judul.trim(), keterangan.trim(), fotoUrlFinal);

      if (fotoPreview && fotoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(fotoPreview);
      }
      setJudul("");
      setKeterangan("");
      setFotoFile(null);
      setFotoPreview("");
    } catch {
      setErrorFoto(
        "Gagal mengupload foto. Pastikan bucket Storage 'laporan-foto' sudah dibuat & diset Public."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold">
            {modeEdit ? "Edit Laporan Kendala" : "Lapor Kendala Kamar"}
          </h3>
          <button
            type="button"
            onClick={onTutup}
            disabled={uploading}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFECE6] text-[#0D1E2B]/70 hover:bg-[#E2DCD2] disabled:opacity-60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Judul Kendala
            </label>
            <input
              type="text"
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="AC kamar kurang dingin sejak kemarin"
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Keterangan Tambahan
            </label>
            <textarea
              rows={3}
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              placeholder="Teknisi bisa masuk antara pukul 10.00 - 15.00 WIB."
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]">
              Foto Kendala{" "}
              <span className="font-normal text-[#0D1E2B]/55">
                (Opsional, maks. {MAX_SIZE_MB}MB)
              </span>
            </label>

            {fotoPreview ? (
              <div className="relative mt-1.5 inline-block overflow-hidden rounded-2xl border border-[#0D1E2B]/15 bg-[#F3EFE8]">
                <img
                  src={fotoPreview}
                  alt="Preview foto kendala"
                  className="h-28 w-28 object-cover"
                />
                <button
                  type="button"
                  onClick={handleHapusFoto}
                  disabled={uploading}
                  className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#0D1E2B]/80 text-xs font-bold text-white transition hover:bg-red-600 disabled:opacity-60"
                  aria-label="Hapus foto"
                >
                  ×
                </button>
              </div>
            ) : (
              <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#0D1E2B]/15 bg-[#F3EFE8]/70 px-4 py-3.5 text-xs font-medium text-[#0D1E2B]/65 transition hover:border-[#0D1E2B]/40 hover:bg-white">
                <ImagePlus className="h-4 w-4 shrink-0" />
                <span>Pilih Foto Bukti Kendala</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePilihFoto}
                  className="hidden"
                />
              </label>
            )}

            {errorFoto && (
              <p className="mt-1.5 text-[11px] font-medium text-[#B33A3A]">
                {errorFoto}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onTutup}
            disabled={uploading}
            className="rounded-full bg-[#EFECE6] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#E2DCD2] disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={uploading}
            className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#193042] disabled:opacity-60"
          >
            {uploading
              ? "Menyimpan..."
              : modeEdit
              ? "Simpan Perubahan"
              : "Kirim Laporan"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function ModalLaporanTerkirim({ onTutup }: { onTutup: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-7 text-center shadow-2xl"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D9F2E2] text-[#2E6F4E]">
          <CheckCircle2 className="h-7 w-7" />
        </div>

        <h3 className="mt-4 font-serif text-xl font-bold text-[#0D1E2B]">
          Laporan Terkirim!
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#0D1E2B]/65">
          Pemilik kost telah menerima laporan Anda dan akan segera
          menindaklanjuti.
        </p>

        <button
          type="button"
          onClick={onTutup}
          className="mt-6 w-full rounded-full bg-[#3A6B4C] py-3 text-xs font-semibold text-white transition hover:bg-[#2E573D]"
        >
          Selesai
        </button>
      </div>
    </div>
  );
}

export function ModalHapusLaporan({
  judul,
  onBatal,
  onKonfirmasi,
}: {
  judul: string;
  onBatal: () => void;
  onKonfirmasi: () => void | Promise<void>;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onBatal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 text-center shadow-2xl"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A]">
          <Trash2 className="h-5 w-5" />
        </div>

        <h3 className="mt-3 font-serif text-lg font-bold text-[#0D1E2B]">
          Hapus Laporan?
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#0D1E2B]/65">
          Laporan{" "}
          <span className="font-semibold text-[#0D1E2B]">
            &quot;{judul}&quot;
          </span>{" "}
          akan dihapus secara permanen.
        </p>

        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBatal}
            className="flex-1 rounded-full bg-[#EFECE6] py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#E2DCD2]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onKonfirmasi}
            className="flex-1 rounded-full bg-[#B33A3A] py-2.5 text-xs font-semibold text-white hover:bg-[#962f2f]"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}