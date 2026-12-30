export type TabPengaturan = "profil" | "rekening" | "hero";

export interface PengaturanData {
  namaProperti: string;
  whatsapp: string;
  email: string;
  alamat: string;
  namaBank: string;
  noRekening: string;
  atasNama: string;
  catatanTransfer: string;
  judulHero: string;
  subjudulHero: string;
  jamMalam: string;
  peraturan: string;
}

export const DATA_KOSONG: PengaturanData = {
  namaProperti: "",
  whatsapp: "",
  email: "",
  alamat: "",
  namaBank: "",
  noRekening: "",
  atasNama: "",
  catatanTransfer: "",
  judulHero: "",
  subjudulHero: "",
  jamMalam: "",
  peraturan: "",
};