export interface LaporanKendala {
  id: string;
  judul: string;
  keterangan: string;
  tanggal: string;
  status: "Diproses" | "Selesai";
  fotoUrl?: string;
}

export interface RiwayatPembayaran {
  id: string;
  judul: string;
  kode: string;
  tanggal: string;
  metode: string;
  nominal: number;
  status: "Lunas" | "Terpotong";
}

export interface PengumumanKost {
  id: string;
  judul: string;
  isi: string;
  tipe: "ac" | "paket" | "umum";
  waktu?: string;
}

export interface ProfilPenghuni {
  nama: string;
  kamar: string;
  lantai: string;
  alamat: string;
  periodeKontrak: string;
  deposit: number;
  pinSmartLock: string;
  wifiNama: string;
  wifiPassword: string;
  tagihanBerikutnya: number;
  jatuhTempo: string;
  sisaHari: number | null;
  fotoKamar: string;
  fasilitas: string[];
  tataTertib: string;
}

export const DURASI_OPSI = [
  { bulan: 1, label: "1 Bulan", pengali: 1 },
  { bulan: 3, label: "3 Bulan", pengali: 3 },
  { bulan: 6, label: "6 Bulan", pengali: 6 },
];

export function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}