export type StatusPesanan = "Perlu Verifikasi" | "Aktif" | "Ditolak";
export type FilterTab = "semua" | "verifikasi" | "aktif" | "ditolak";
export type MetodeBayarPesanan = "transfer" | "qris" | "cash";

export interface Pesanan {
  id: string;
  kode: string;
  penghuni: string;
  telepon: string;
  kamarId?: string | null;
  kamar: string;
  periode: string;
  nominal: number;
  status: StatusPesanan;
  pin: string;
  metodePembayaran?: MetodeBayarPesanan;
  buktiPembayaran?: string | null;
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