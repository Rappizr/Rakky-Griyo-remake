export type JenisTransaksi = "Pemasukan" | "Pengeluaran";
export type FilterTab = "semua" | "Pemasukan" | "Pengeluaran";

export interface Transaksi {
  id: string;
  tanggal: string;
  keterangan: string;
  jenis: JenisTransaksi;
  nominal: number;
}

export function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}