export type MetodePembayaran = "transfer" | "qris" | "cash";

export interface KamarCheckout {
  id: string;
  nama: string;
  info: string;
  harga: number;
  deposit: number;
  status?: string;
  diskon_3_bulan: number;
  diskon_6_bulan: number;
  diskon_12_bulan: number;
  foto: string;
}

export interface PengaturanBayar {
  namaBank: string;
  noRekening: string;
  atasNama: string;
  catatanTransfer: string;
}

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

export function generateKodeBooking(): string {
  const tahun = new Date().getFullYear();
  const acak = Math.floor(1000 + Math.random() * 9000);
  return `RGA-${tahun}-${acak}`;
}

export function generatePin(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}