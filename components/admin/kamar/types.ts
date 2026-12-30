export type StatusKamar = "Tersedia" | "Terisi";

export interface KamarItem {
  id: string;
  nama: string;
  info: string;
  harga: number;
  status: StatusKamar;
  foto: string;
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