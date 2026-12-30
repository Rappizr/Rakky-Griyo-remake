export type StatusPesanan = "Perlu Verifikasi" | "Aktif" | "Ditolak";
export type FilterTab = "semua" | "verifikasi" | "aktif";

export interface Pesanan {
  id: string;
  penghuni: string;
  telepon: string;
  kamar: string;
  periode: string;
  periodeSingkat: string;
  nominal: number;
  bukti: boolean;
  status: StatusPesanan;
}

export interface StatistikDashboard {
  totalKamar: number;
  kamarTerisi: number;
  kamarKosong: number;
  pendapatanBulanIni: number;
}

export function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}