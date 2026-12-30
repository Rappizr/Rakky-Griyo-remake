export type StatusPesanan = "menunggu_verifikasi" | "dikonfirmasi";

export interface DataPesanan {
  kodeBooking: string;
  status: StatusPesanan;
  labelStatus: string;
  waktuDibuat: string;
  estimasiVerifikasi: string;
  catatanKunci: string;
  namaPenyewa: string;
  unitKamar: string;
  periode: string;
  total: string;
  lokasi: string;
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