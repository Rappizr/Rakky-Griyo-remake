"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { LaporanKendala, ProfilPenghuni } from "./types";

export interface RiwayatKwitansi {
  id: string;
  judul: string;
  kode: string;
  tanggal: string;
  metode: string;
  nominal: number;
  status: string;
  periode: string;
}

interface PenghuniContextValue {
  loading: boolean;
  kodeBooking: string;
  profil: ProfilPenghuni;
  tataTertibList: string[];
  riwayat: RiwayatKwitansi[];
  laporanList: LaporanKendala[];
  tambahLaporan: (
    judul: string,
    keterangan: string,
    fotoUrl?: string
  ) => Promise<void>;
  editLaporan: (
    id: string,
    judul: string,
    keterangan: string,
    fotoUrl?: string | null
  ) => Promise<void>;
  hapusLaporan: (id: string) => Promise<void>;
  refreshRiwayat: () => Promise<void>;
  keluar: () => void;
}

const PROFIL_KOSONG: ProfilPenghuni = {
  nama: "-",
  kamar: "-",
  lantai: "-",
  alamat: "-",
  periodeKontrak: "-",
  deposit: 0,
  pinSmartLock: "",
  wifiNama: "-",
  wifiPassword: "-",
  tagihanBerikutnya: 0,
  jatuhTempo: "-",
  sisaHari: null,
  fotoKamar: "",
  fasilitas: [],
  tataTertib: "",
};

function formatMetodePembayaran(raw?: string | null) {
  if (!raw) return "-";
  const val = raw.toLowerCase();
  if (val === "qris") return "QRIS";
  if (val === "cash") return "Cash (Bayar di Tempat)";
  if (val === "transfer") return "Transfer Bank";
  return raw;
}

function formatTanggal(raw?: string | null) {
  if (!raw) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(raw));
}

const PenghuniContext = createContext<PenghuniContextValue | null>(null);

export function PenghuniProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [pesananId, setPesananId] = useState("");
  const [kodeBooking, setKodeBooking] = useState("");
  const [profil, setProfil] = useState<ProfilPenghuni>(PROFIL_KOSONG);
  const [tataTertibList, setTataTertibList] = useState<string[]>([]);
  const [riwayat, setRiwayat] = useState<RiwayatKwitansi[]>([]);
  const [laporanList, setLaporanList] = useState<LaporanKendala[]>([]);

  const loadRiwayat = useCallback(
    async (
      kodeAktif: string,
      pesananFallback: {
        id: string;
        nama_kamar?: string | null;
        metode_pembayaran?: string | null;
        nominal?: number | null;
        status?: string | null;
        periode?: string | null;
      }
    ) => {
      const { data: dataTransaksi } = await supabase
        .from("transaksi_keuangan")
        .select(
          "id, tanggal, keterangan, nominal, kode_booking, periode, metode_pembayaran"
        )
        .eq("kode_booking", kodeAktif)
        .order("id", { ascending: false });

      const listDb: RiwayatKwitansi[] = (dataTransaksi || []).map((row) => ({
        id: String(row.id),
        judul: row.keterangan || "Pembayaran Sewa",
        kode: row.kode_booking || kodeAktif,
        tanggal: row.tanggal || "-",
        metode: formatMetodePembayaran(row.metode_pembayaran),
        nominal: Number(row.nominal) || 0,
        status: "Lunas",
        periode: row.periode || pesananFallback.periode || "-",
      }));

      if (listDb.length === 0) {
        listDb.push({
          id: `awal-${pesananFallback.id}`,
          judul: `Pembayaran Sewa Awal - ${pesananFallback.nama_kamar || "-"}`,
          kode: kodeAktif,
          tanggal: "Tercatat di sistem",
          metode: formatMetodePembayaran(pesananFallback.metode_pembayaran),
          nominal: Number(pesananFallback.nominal) || 0,
          status: pesananFallback.status || "Aktif",
          periode: pesananFallback.periode || "-",
        });
      }

      setRiwayat(listDb);
    },
    []
  );

  useEffect(() => {
    const fetchSekali = async () => {
      const rawSession =
        localStorage.getItem("penghuni_session") ||
        sessionStorage.getItem("penghuni_session");

      if (!rawSession) {
        router.replace("/penghuni/login");
        return;
      }

      try {
        const session = JSON.parse(rawSession) as {
          id: string;
          kode: string;
        };

        const [{ data: dataPesanan }, { data: dataPengaturan }] =
          await Promise.all([
            supabase
              .from("pesanan")
              .select(
                "id, kode, penghuni, telepon, nama_kamar, periode, nominal, pin_login, status, metode_pembayaran"
              )
              .eq("id", session.id)
              .maybeSingle(),
            supabase
              .from("pengaturan")
              .select("alamat, peraturan")
              .limit(1)
              .maybeSingle(),
          ]);

        if (!dataPesanan) {
          localStorage.removeItem("penghuni_session");
          sessionStorage.removeItem("penghuni_session");
          router.replace("/penghuni/login");
          return;
        }

        const kodeAktif = dataPesanan.kode || session.kode || "";
        setPesananId(String(dataPesanan.id));
        setKodeBooking(kodeAktif);

        if (dataPengaturan?.peraturan) {
          setTataTertibList(
            dataPengaturan.peraturan
              .split("\n")
              .map((b: string) => b.trim())
              .filter(Boolean)
          );
        }

        const [{ data: dataKamar }, { data: dataLaporan }] = await Promise.all([
          supabase
            .from("kamar")
            .select("info, harga, foto, fasilitas")
            .eq("nama", dataPesanan.nama_kamar)
            .maybeSingle(),
          supabase
            .from("laporan_kendala")
            .select("id, judul, keterangan, status, created_at, foto_url")
            .eq("pesanan_id", dataPesanan.id)
            .order("created_at", { ascending: false }),
          loadRiwayat(kodeAktif, dataPesanan),
        ]);

        if (dataLaporan) {
          setLaporanList(
            dataLaporan.map((row) => ({
              id: String(row.id),
              judul: String(row.judul || ""),
              keterangan: String(row.keterangan || ""),
              tanggal: formatTanggal(row.created_at),
              status: row.status === "Selesai" ? "Selesai" : "Diproses",
              fotoUrl: row.foto_url ? String(row.foto_url) : undefined,
            }))
          );
        }

        setProfil({
          nama: dataPesanan.penghuni || "-",
          kamar: dataPesanan.nama_kamar || "-",
          lantai: dataKamar?.info || "-",
          alamat: dataPengaturan?.alamat || "-",
          periodeKontrak: dataPesanan.periode || "-",
          deposit: 500000,
          pinSmartLock: dataPesanan.pin_login || "",
          wifiNama: "RakkyAsri_Lt2",
          wifiPassword: "-",
          tagihanBerikutnya:
            Number(dataKamar?.harga) || Number(dataPesanan.nominal) || 0,
          jatuhTempo: dataPesanan.periode || "-",
          sisaHari: null,
          fotoKamar: dataKamar?.foto || "",
          fasilitas: Array.isArray(dataKamar?.fasilitas)
            ? dataKamar.fasilitas.map((item) => String(item))
            : [],
          tataTertib: dataPengaturan?.peraturan || "",
        });
      } catch {
        router.replace("/penghuni/login");
      } finally {
        setLoading(false);
      }
    };

    fetchSekali();
  }, [router, loadRiwayat]);

  const refreshRiwayat = useCallback(async () => {
    if (!kodeBooking) return;
    await loadRiwayat(kodeBooking, {
      id: pesananId || kodeBooking,
      nama_kamar: profil.kamar,
      periode: profil.periodeKontrak,
    });
  }, [kodeBooking, pesananId, profil.kamar, profil.periodeKontrak, loadRiwayat]);

  const tambahLaporan = useCallback(
    async (judul: string, keterangan: string, fotoUrl?: string) => {
      if (!pesananId) return;

      const { data: inserted, error } = await supabase
        .from("laporan_kendala")
        .insert({
          pesanan_id: pesananId,
          judul,
          keterangan,
          status: "Menunggu",
          foto_url: fotoUrl || null,
        })
        .select("id, created_at, foto_url")
        .single();

      if (error) {
        console.error(
          `Gagal kirim laporan: ${error.message || "unknown"} | code: ${error.code || "-"}`
        );
        return;
      }

      setLaporanList((prev) => [
        {
          id: inserted?.id ? String(inserted.id) : String(Date.now()),
          judul,
          keterangan,
          tanggal: inserted?.created_at
            ? formatTanggal(inserted.created_at)
            : "Baru saja",
          status: "Diproses",
          fotoUrl: inserted?.foto_url ? String(inserted.foto_url) : undefined,
        },
        ...prev,
      ]);
    },
    [pesananId]
  );

  const editLaporan = useCallback(
    async (
      id: string,
      judul: string,
      keterangan: string,
      fotoUrl?: string | null
    ) => {
      const payload: {
        judul: string;
        keterangan: string;
        foto_url?: string | null;
      } = {
        judul,
        keterangan,
      };

      if (fotoUrl !== undefined) {
        payload.foto_url = fotoUrl;
      }

      const { error } = await supabase
        .from("laporan_kendala")
        .update(payload)
        .eq("id", id);

      if (error) {
        console.error(
          `Gagal edit laporan: ${error.message || "unknown"} | code: ${error.code || "-"}`
        );
        return;
      }

      setLaporanList((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                judul,
                keterangan,
                fotoUrl:
                  fotoUrl === undefined
                    ? item.fotoUrl
                    : fotoUrl === null
                    ? undefined
                    : fotoUrl,
              }
            : item
        )
      );
    },
    []
  );

  const hapusLaporan = useCallback(async (id: string) => {
    const { error } = await supabase
      .from("laporan_kendala")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(
        `Gagal hapus laporan: ${error.message || "unknown"} | code: ${error.code || "-"}`
      );
      return;
    }

    setLaporanList((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const keluar = useCallback(() => {
    localStorage.removeItem("penghuni_session");
    sessionStorage.removeItem("penghuni_session");
    document.cookie = "rga_penghuni_session=; path=/; max-age=0";
    router.push("/penghuni/login");
  }, [router]);

  return (
    <PenghuniContext.Provider
      value={{
        loading,
        kodeBooking,
        profil,
        tataTertibList,
        riwayat,
        laporanList,
        tambahLaporan,
        editLaporan,
        hapusLaporan,
        refreshRiwayat,
        keluar,
      }}
    >
      {children}
    </PenghuniContext.Provider>
  );
}

export function usePenghuni() {
  const ctx = useContext(PenghuniContext);
  if (!ctx) {
    throw new Error("usePenghuni harus dipakai di dalam PenghuniProvider");
  }
  return ctx;
}