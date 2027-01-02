"use client";

import { useState } from "react";
import {
  X,
  Snowflake,
  ShowerHead,
  Tv,
  Wifi,
  Armchair,
  Trees,
  CheckCircle2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { KamarItem, SEMUA_FASILITAS, StatusKamar, TipeKamar } from "./types";

interface ModalFormKamarProps {
  mode: "tambah" | "edit";
  kamarAwal?: KamarItem | null;
  onTutup: () => void;
  onSimpan: (data: Omit<KamarItem, "id">, editId?: string) => void;
}

const MAX_FOTO = 10;
const MAX_SIZE_MB = 2;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024; // 2MB

function formatAngkaTitik(val: string) {
  const digits = val.replace(/\D/g, "");
  if (!digits) return "";
  return Number(digits).toLocaleString("id-ID");
}

function getIkonFasilitas(nama: string) {
  const teks = nama.toLowerCase();
  if (teks.includes("ac")) return Snowflake;
  if (
    teks.includes("water heater") ||
    teks.includes("air hangat") ||
    teks.includes("km") ||
    teks.includes("kamar mandi") ||
    teks.includes("shower")
  ) {
    return ShowerHead;
  }
  if (teks.includes("tv")) return Tv;
  if (teks.includes("wifi") || teks.includes("internet")) return Wifi;
  if (
    teks.includes("meja") ||
    teks.includes("lemari") ||
    teks.includes("kasur") ||
    teks.includes("kursi") ||
    teks.includes("bed")
  ) {
    return Armchair;
  }
  if (teks.includes("balkon") || teks.includes("taman") || teks.includes("view")) {
    return Trees;
  }
  return CheckCircle2;
}

export function ModalFormKamar({
  mode,
  kamarAwal,
  onTutup,
  onSimpan,
}: ModalFormKamarProps) {
  const [formNama, setFormNama] = useState(kamarAwal?.nama ?? "");
  const [formInfo, setFormInfo] = useState(kamarAwal?.info ?? "");
  const [formDeskripsi, setFormDeskripsi] = useState(
    kamarAwal?.deskripsi ?? ""
  );
  const [formHarga, setFormHarga] = useState(
    kamarAwal ? formatAngkaTitik(String(kamarAwal.harga)) : ""
  );
  const [formDeposit, setFormDeposit] = useState(
    kamarAwal?.deposit ? formatAngkaTitik(String(kamarAwal.deposit)) : ""
  );
  const [formDiskon3, setFormDiskon3] = useState(
    String(kamarAwal?.diskon_3_bulan ?? 0)
  );
  const [formDiskon6, setFormDiskon6] = useState(
    String(kamarAwal?.diskon_6_bulan ?? 0)
  );
  const [formDiskon12, setFormDiskon12] = useState(
    String(kamarAwal?.diskon_12_bulan ?? 0)
  );
  const [formStatus, setFormStatus] = useState<StatusKamar>(
    kamarAwal?.status ?? "Tersedia"
  );
  const [formTipe, setFormTipe] = useState<TipeKamar>(
    kamarAwal?.tipe ?? "Biasa"
  );
  const [formFasilitas, setFormFasilitas] = useState<string[]>(
    kamarAwal?.fasilitas ?? []
  );
  const [daftarOpsiFasilitas, setDaftarOpsiFasilitas] = useState<string[]>(
    () => {
      const gabungan = [...SEMUA_FASILITAS, ...(kamarAwal?.fasilitas ?? [])];
      return Array.from(new Set(gabungan));
    }
  );
  const [fasilitasBaru, setFasilitasBaru] = useState("");

  // Foto lama yang sudah tersimpan di database (untuk mode edit)
  const [fotoLama, setFotoLama] = useState<string[]>(
    kamarAwal?.foto_urls && kamarAwal.foto_urls.length > 0
      ? kamarAwal.foto_urls
      : kamarAwal?.foto
      ? [kamarAwal.foto]
      : []
  );

  // Foto baru yang dipilih dari perangkat
  const [fotoFiles, setFotoFiles] = useState<File[]>([]);
  const [fotoPreviews, setFotoPreviews] = useState<string[]>([]);
  const [modeFit, setModeFit] = useState<"cover" | "contain">("cover");
  const [errorFoto, setErrorFoto] = useState("");
  const [uploading, setUploading] = useState(false);

  const totalFoto = fotoLama.length + fotoFiles.length;

  const toggleFasilitasForm = (fas: string) => {
    setFormFasilitas((prev) =>
      prev.includes(fas) ? prev.filter((f) => f !== fas) : [...prev, fas]
    );
  };

  const handleTambahFasilitas = () => {
    const nama = fasilitasBaru.trim();
    if (!nama) return;

    const sudahAda = daftarOpsiFasilitas.some(
      (f) => f.toLowerCase() === nama.toLowerCase()
    );

    if (!sudahAda) {
      setDaftarOpsiFasilitas((prev) => [...prev, nama]);
    }

    setFormFasilitas((prev) =>
      prev.some((f) => f.toLowerCase() === nama.toLowerCase())
        ? prev
        : [...prev, nama]
    );

    setFasilitasBaru("");
  };

  const handleHapusFasilitas = (fas: string) => {
    setDaftarOpsiFasilitas((prev) => prev.filter((f) => f !== fas));
    setFormFasilitas((prev) => prev.filter((f) => f !== fas));
  };

  const handlePilihFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const sisaSlot = MAX_FOTO - totalFoto;
    if (sisaSlot <= 0) {
      setErrorFoto(`Maksimal ${MAX_FOTO} foto.`);
      e.target.value = "";
      return;
    }

    const fileValid: File[] = [];
    const fileDitolak: string[] = [];

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        fileDitolak.push(`${file.name} (bukan gambar)`);
        continue;
      }
      if (file.size > MAX_SIZE_BYTES) {
        fileDitolak.push(`${file.name} (> ${MAX_SIZE_MB}MB)`);
        continue;
      }
      if (fileValid.length < sisaSlot) {
        fileValid.push(file);
      }
    }

    if (fileDitolak.length > 0) {
      setErrorFoto(
        `Beberapa file dilewati (harus gambar & maks. ${MAX_SIZE_MB}MB): ${fileDitolak.join(
          ", "
        )}`
      );
    } else if (files.length > sisaSlot) {
      setErrorFoto(
        `Maksimal ${MAX_FOTO} foto. Sisa slot kamu tinggal ${sisaSlot}.`
      );
    } else {
      setErrorFoto("");
    }

    if (fileValid.length > 0) {
      const previewBaru = fileValid.map((file) => URL.createObjectURL(file));
      setFotoFiles((prev) => [...prev, ...fileValid]);
      setFotoPreviews((prev) => [...prev, ...previewBaru]);
    }

    e.target.value = "";
  };

  const handleHapusFotoLama = (index: number) => {
    setFotoLama((prev) => prev.filter((_, i) => i !== index));
    setErrorFoto("");
  };

  const handleHapusFotoBaru = (index: number) => {
    URL.revokeObjectURL(fotoPreviews[index]);
    setFotoFiles((prev) => prev.filter((_, i) => i !== index));
    setFotoPreviews((prev) => prev.filter((_, i) => i !== index));
    setErrorFoto("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim()) return;

    setUploading(true);
    setErrorFoto("");

    try {
      const uploadedUrls: string[] = [];

      for (const file of fotoFiles) {
        const ext = file.name.split(".").pop() || "jpg";
        const fileName = `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("kamar-foto")
          .upload(fileName, file);

        if (uploadError) {
          throw uploadError;
        }

        const { data: publicUrlData } = supabase.storage
          .from("kamar-foto")
          .getPublicUrl(fileName);

        uploadedUrls.push(publicUrlData.publicUrl);
      }

      const semuaFotoUrls = [...fotoLama, ...uploadedUrls];

      onSimpan(
        {
          nama: formNama.trim(),
          info: formInfo.trim() || "-",
          deskripsi: formDeskripsi.trim(),
          harga: Number(formHarga.replace(/\D/g, "")) || 0,
          deposit: Number(formDeposit.replace(/\D/g, "")) || 0,
          diskon_3_bulan: Math.min(100, Math.max(0, Number(formDiskon3) || 0)),
          diskon_6_bulan: Math.min(100, Math.max(0, Number(formDiskon6) || 0)),
          diskon_12_bulan: Math.min(
            100,
            Math.max(0, Number(formDiskon12) || 0)
          ),
          status: formStatus,
          tipe: formTipe,
          foto: semuaFotoUrls[0] || "",
          foto_urls: semuaFotoUrls,
          fasilitas: formFasilitas,
        },
        mode === "edit" ? kamarAwal?.id : undefined
      );
    } catch {
      setErrorFoto(
        "Gagal mengupload foto. Pastikan bucket Storage 'kamar-foto' sudah dibuat & diset Public."
      );
    } finally {
      setUploading(false);
    }
  };

  const imgFitClass = modeFit === "cover" ? "object-cover" : "object-contain";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs sm:p-4"
      onClick={onTutup}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-4 shadow-2xl sm:p-6"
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

        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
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
              type="text"
              inputMode="numeric"
              required
              placeholder="1.500.000"
              value={formHarga}
              onChange={(e) => setFormHarga(formatAngkaTitik(e.target.value))}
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

        {/* Deskripsi Kamar */}
        <div className="mt-4">
          <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
            Deskripsi Kamar
          </label>
          <textarea
            rows={2}
            placeholder='Contoh: Kamar tipe tertinggi dengan pencahayaan alami menghadap taman, ranjang Queen Size, Smart TV 43", dan kamar mandi dalam.'
            value={formDeskripsi}
            onChange={(e) => setFormDeskripsi(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
          />
        </div>

        {/* Deposit & Diskon Dinamis */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Deposit (Rp)
            </label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="0"
              value={formDeposit}
              onChange={(e) => setFormDeposit(formatAngkaTitik(e.target.value))}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Diskon 3 Bln (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={formDiskon3}
              onChange={(e) => setFormDiskon3(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Diskon 6 Bln (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={formDiskon6}
              onChange={(e) => setFormDiskon6(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
              Diskon 1 Thn (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={formDiskon12}
              onChange={(e) => setFormDiskon12(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
          </div>
        </div>

        {/* Pilihan Tipe Kamar (Biasa / VIP) */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold text-[#0D1E2B]/75">
            Tipe Kamar
          </p>
          <div className="mt-2 flex gap-2">
            {(["Biasa", "VIP"] as TipeKamar[]).map((tipe) => {
              const aktif = formTipe === tipe;
              return (
                <button
                  key={tipe}
                  type="button"
                  onClick={() => setFormTipe(tipe)}
                  className={`rounded-full px-4 py-1.5 text-[11px] font-semibold transition ${
                    aktif
                      ? tipe === "VIP"
                        ? "bg-[#9A6A2C] text-white"
                        : "bg-[#0D1E2B] text-white"
                      : "bg-[#EAE5DC] text-[#0D1E2B]/70 hover:bg-[#DDD5C8]"
                  }`}
                >
                  {tipe}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Upload Foto Kamar */}
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-[11px] font-semibold text-[#0D1E2B]/75">
              Foto Kamar{" "}
              <span className="font-normal text-[#0D1E2B]/55">
                (Maks. {MAX_FOTO} foto, {MAX_SIZE_MB}MB/foto)
              </span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setModeFit((prev) =>
                    prev === "cover" ? "contain" : "cover"
                  )
                }
                className="rounded-full bg-[#EAE5DC] px-2.5 py-0.5 text-[10px] font-semibold text-[#0D1E2B]/75 hover:bg-[#DDD5C8]"
              >
                {modeFit === "cover" ? "Mode: Penuh" : "Mode: Utuh"}
              </button>
              <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#0D1E2B]/60">
                {totalFoto}/{MAX_FOTO} foto
              </span>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-2.5">
            {fotoLama.map((src, idx) => (
              <div
                key={`lama-${src}-${idx}`}
                className="relative aspect-square overflow-hidden rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8]"
              >
                <img
                  src={src}
                  alt={`Foto kamar ${idx + 1}`}
                  className={`h-full w-full ${imgFitClass}`}
                />
                <button
                  type="button"
                  onClick={() => handleHapusFotoLama(idx)}
                  className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0D1E2B]/80 text-[10px] font-bold text-white transition hover:bg-red-600"
                  aria-label="Hapus foto"
                >
                  ×
                </button>
                {idx === 0 && (
                  <span className="absolute bottom-1 left-1 rounded bg-[#0D1E2B]/80 px-1.5 py-0.5 text-[9px] font-medium text-white">
                    Utama
                  </span>
                )}
              </div>
            ))}

            {fotoPreviews.map((src, idx) => (
              <div
                key={`baru-${src}`}
                className="relative aspect-square overflow-hidden rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8]"
              >
                <img
                  src={src}
                  alt={`Preview kamar ${idx + 1}`}
                  className={`h-full w-full ${imgFitClass}`}
                />
                <button
                  type="button"
                  onClick={() => handleHapusFotoBaru(idx)}
                  className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0D1E2B]/80 text-[10px] font-bold text-white transition hover:bg-red-600"
                  aria-label="Hapus foto"
                >
                  ×
                </button>
                {fotoLama.length === 0 && idx === 0 && (
                  <span className="absolute bottom-1 left-1 rounded bg-[#0D1E2B]/80 px-1.5 py-0.5 text-[9px] font-medium text-white">
                    Utama
                  </span>
                )}
              </div>
            ))}

            {totalFoto < MAX_FOTO && (
              <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8] text-[#0D1E2B]/60 transition hover:border-[#0D1E2B]/50 hover:bg-white">
                <span className="text-xl leading-none">+</span>
                <span className="mt-1 text-[10px] font-medium">Pilih Foto</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePilihFoto}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {errorFoto && (
            <p className="mt-1.5 text-[11px] font-medium text-[#B33A3A]">
              {errorFoto}
            </p>
          )}
        </div>

        {/* Fasilitas Termasuk */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold text-[#0D1E2B]/75">
            Fasilitas Termasuk
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {daftarOpsiFasilitas.map((fas) => {
              const aktif = formFasilitas.includes(fas);
              const IconFas = getIkonFasilitas(fas);
              return (
                <div
                  key={fas}
                  className={`inline-flex items-center gap-1.5 rounded-full py-1 pl-3 pr-1.5 text-[11px] font-semibold transition ${
                    aktif
                      ? "bg-[#0D1E2B] text-white"
                      : "bg-[#EAE5DC] text-[#0D1E2B]/70 hover:bg-[#DDD5C8]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFasilitasForm(fas)}
                    className="inline-flex cursor-pointer items-center gap-1.5"
                  >
                    <IconFas className="h-3.5 w-3.5 shrink-0" />
                    {fas}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleHapusFasilitas(fas)}
                    aria-label={`Hapus fasilitas ${fas}`}
                    className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] transition ${
                      aktif
                        ? "text-white/75 hover:bg-white/20 hover:text-white"
                        : "text-[#0D1E2B]/50 hover:bg-[#0D1E2B]/10 hover:text-[#B33A3A]"
                    }`}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="text"
              placeholder="Tambah fasilitas lain (misal: Kulkas, TV)..."
              value={fasilitasBaru}
              onChange={(e) => setFasilitasBaru(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleTambahFasilitas();
                }
              }}
              className="min-w-0 flex-1 rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
            />
            <button
              type="button"
              onClick={handleTambahFasilitas}
              className="shrink-0 whitespace-nowrap rounded-xl bg-[#EAE5DC] px-3.5 py-2 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#DDD5C8]"
            >
              + Tambah
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onTutup}
            disabled={uploading}
            className="rounded-full bg-[#ECE7DF] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B] disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={uploading}
            className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-60"
          >
            {uploading
              ? "Mengupload Foto..."
              : mode === "tambah"
              ? "Simpan Kamar"
              : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}