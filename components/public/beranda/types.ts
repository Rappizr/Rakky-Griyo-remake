export type StatusKamar = "Tersedia" | "Terisi";

export interface KamarBeranda {
  id: string;
  slug: string;
  name: string;
  info: string;
  floor: number;
  areaSqm: number;
  pricePerMonth: number;
  pricePerYear: number;
  deposit?: number;
  diskon_3_bulan?: number;
  diskon_6_bulan?: number;
  diskon_12_bulan?: number;
  status: StatusKamar;
  image: string;
  description: string;
  facilities: string[];
}

export interface PengaturanBeranda {
  namaProperti: string;
  whatsapp: string;
  alamat: string;
  judulHero: string;
  subjudulHero: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const PENGATURAN_KOSONG: PengaturanBeranda = {
  namaProperti: "Rakky Griyo Asri",
  whatsapp: "",
  alamat: "",
  judulHero: "",
  subjudulHero: "",
};

export function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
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