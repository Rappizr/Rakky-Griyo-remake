export type TabKey = "kamar" | "mandi" | "peraturan" | "ulasan";

export interface DurasiOption {
  id: string;
  label: string;
  shortLabel: string;
  bulan: number;
}

export interface KamarDetail {
  id: string;
  nama: string;
  info: string;
  deskripsi?: string;
  harga: number;
  deposit: number;
  diskon_3_bulan: number;
  diskon_6_bulan: number;
  diskon_12_bulan: number;
  status: "Tersedia" | "Terisi";
  tipe: "Biasa" | "VIP";
  foto: string;
  fotoUrls: string[];
  fasilitas: string[];
}

export interface PengaturanKamar {
  whatsapp: string;
  peraturan: string;
  jamMalam: string;
}

export const DURASI_OPTIONS: DurasiOption[] = [
  { id: "1", label: "1 Bulan", shortLabel: "1 Bln", bulan: 1 },
  { id: "3", label: "3 Bulan", shortLabel: "3 Bln", bulan: 3 },
  { id: "6", label: "6 Bulan", shortLabel: "6 Bln", bulan: 6 },
  { id: "12", label: "1 Tahun", shortLabel: "1 Thn", bulan: 12 },
];

export const DEPOSIT_KEAMANAN = 0;

export function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export function formatTanggalIndo(dateStr: string) {
  if (!dateStr) return "-";
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatNomorWa(telepon: string) {
  const digits = telepon.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export function buatSlug(nama: string, id: string) {
  const base = nama
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return base || id;
}