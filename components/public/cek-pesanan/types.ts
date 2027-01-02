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
  durasiSkema: string;
  metodePembayaran: string;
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

export function formatMetodeBayar(raw?: string | null) {
  if (!raw) return "-";
  const val = raw.toLowerCase();
  if (val === "qris") return "QRIS";
  if (val === "cash") return "Cash (Bayar di Tempat)";
  if (val === "transfer") return "Transfer Bank";
  return raw;
}

export function hitungDurasiSkema(periode: string): string {
  const mapBulan: Record<string, number> = {
    jan: 0,
    feb: 1,
    mar: 2,
    apr: 3,
    mei: 4,
    jun: 5,
    jul: 6,
    agu: 7,
    ags: 7,
    sep: 8,
    okt: 9,
    nov: 10,
    des: 11,
  };

  const parts = periode.split(/[–-]/).map((s) => s.trim());
  if (parts.length !== 2) return "";

  const parseTgl = (str: string) => {
    const match = str.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
    if (!match) return null;
    const tgl = Number(match[1]);
    const blnKey = match[2].toLowerCase().slice(0, 3);
    const thn = Number(match[3]);
    const bln = mapBulan[blnKey];
    if (bln === undefined) return null;
    return new Date(thn, bln, tgl);
  };

  const mulai = parseTgl(parts[0]);
  const selesai = parseTgl(parts[1]);
  if (!mulai || !selesai) return "";

  let bulan =
    (selesai.getFullYear() - mulai.getFullYear()) * 12 +
    (selesai.getMonth() - mulai.getMonth());
  if (selesai.getDate() - mulai.getDate() >= 25) {
    bulan += 1;
  }
  if (bulan <= 0) bulan = 1;

  const skema = bulan >= 12 ? "Kontrak" : "Kost";
  return `${bulan} Bulan • ${skema}`;
}