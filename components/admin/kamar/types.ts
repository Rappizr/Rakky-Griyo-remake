export type StatusKamar = "Tersedia" | "Terisi";
export type TipeKamar = "Biasa" | "VIP";

export interface KamarItem {
  id: string;
  nama: string;
  info: string;
  deskripsi?: string;
  harga: number;
  deposit?: number;
  diskon_3_bulan?: number;
  diskon_6_bulan?: number;
  diskon_12_bulan?: number;
  status: StatusKamar;
  tipe: TipeKamar;
  foto: string;
  foto_urls?: string[];
  fasilitas: string[];
}

export const SEMUA_FASILITAS = [
  "AC Inverter",
  "WiFi 100Mbps",
  "KM Dalam",
  "Water Heater",
  "Balkon",
];

export function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}