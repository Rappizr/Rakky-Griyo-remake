export type StatusPesanan = "Perlu Verifikasi" | "Aktif";
export type FilterTab = "semua" | "verifikasi" | "aktif";

export interface Pesanan {
  id: string;
  kode: string;
  penghuni: string;
  telepon: string;
  kamar: string;
  periode: string;
  nominal: number;
  status: StatusPesanan;
  pin: string;
}

export function generatePin(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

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