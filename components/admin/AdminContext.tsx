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
import { KamarItem } from "./kamar/types";
import { Pesanan, StatusPesanan, MetodeBayarPesanan } from "./pesanan/types";
import { Transaksi } from "./keuangan/types";

export type StatusLaporan = "Menunggu" | "Diproses" | "Selesai";

export interface LaporanAdmin {
  id: string;
  kamar: string;
  penghuni: string;
  judul: string;
  keterangan: string;
  tanggal: string;
  status: StatusLaporan;
  fotoUrl?: string;
}

interface AdminContextValue {
  loading: boolean;
  terautentikasi: boolean;
  kamarList: KamarItem[];
  setKamarList: React.Dispatch<React.SetStateAction<KamarItem[]>>;
  pesananList: Pesanan[];
  setPesananList: React.Dispatch<React.SetStateAction<Pesanan[]>>;
  transaksiList: Transaksi[];
  setTransaksiList: React.Dispatch<React.SetStateAction<Transaksi[]>>;
  laporanList: LaporanAdmin[];
  ubahStatusLaporan: (id: string, status: StatusLaporan) => Promise<void>;
  refreshSemua: () => Promise<void>;
  logout: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

function mapStatusPesanan(raw: unknown): StatusPesanan {
  if (raw === "Aktif") return "Aktif";
  if (raw === "Ditolak") return "Ditolak";
  return "Perlu Verifikasi";
}

function mapMetodeBayar(raw: unknown): MetodeBayarPesanan | undefined {
  if (raw === "qris") return "qris";
  if (raw === "cash") return "cash";
  if (raw === "transfer") return "transfer";
  return undefined;
}

function formatTanggal(raw?: string | null) {
  if (!raw) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(raw));
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [terautentikasi, setTerautentikasi] = useState(false);

  const [kamarList, setKamarList] = useState<KamarItem[]>([]);
  const [pesananList, setPesananList] = useState<Pesanan[]>([]);
  const [transaksiList, setTransaksiList] = useState<Transaksi[]>([]);
  const [laporanList, setLaporanList] = useState<LaporanAdmin[]>([]);

  const fetchSemua = useCallback(async () => {
    const [resKamar, resPesanan, resKeuangan, resLaporan] = await Promise.all([
      supabase
        .from("kamar")
        .select(
          "id, nama, info, deskripsi, harga, deposit, diskon_3_bulan, diskon_6_bulan, diskon_12_bulan, status, tipe, foto, foto_urls, fasilitas"
        )
        .order("nama", { ascending: true }),
      supabase
        .from("pesanan")
        .select(
          "id, kode, penghuni, telepon, kamar_id, nama_kamar, periode, nominal, status, pin_login, metode_pembayaran, bukti_url, created_at"
        )
        .order("created_at", { ascending: false }),
      supabase
        .from("transaksi_keuangan")
        .select("id, tanggal, keterangan, jenis, nominal")
        .order("tanggal", { ascending: false }),
      supabase
        .from("laporan_kendala")
        .select(
          "id, pesanan_id, judul, keterangan, status, created_at, foto_url, pesanan(nama_kamar, penghuni)"
        )
        .order("created_at", { ascending: false }),
    ]);

    if (resKamar.data) {
      setKamarList(
        resKamar.data.map((row) => ({
          id: String(row.id),
          nama: String(row.nama || ""),
          info: String(row.info || ""),
          deskripsi: String(row.deskripsi || ""),
          harga: Number(row.harga) || 0,
          deposit: Number(row.deposit) || 0,
          diskon_3_bulan: Number(row.diskon_3_bulan) || 0,
          diskon_6_bulan: Number(row.diskon_6_bulan) || 0,
          diskon_12_bulan: Number(row.diskon_12_bulan) || 0,
          status: row.status === "Terisi" ? "Terisi" : "Tersedia",
          tipe: row.tipe === "VIP" ? "VIP" : "Biasa",
          foto: String(row.foto || ""),
          foto_urls: Array.isArray(row.foto_urls) ? row.foto_urls : [],
          fasilitas: Array.isArray(row.fasilitas) ? row.fasilitas : [],
        }))
      );
    }

    if (resPesanan.data) {
      setPesananList(
        resPesanan.data.map((row) => ({
          id: String(row.id),
          kode: String(row.kode || "-"),
          penghuni: String(row.penghuni || "-"),
          telepon: String(row.telepon || "-"),
          kamarId: row.kamar_id ? String(row.kamar_id) : null,
          kamar: String(row.nama_kamar || "-"),
          periode: String(row.periode || "-"),
          nominal: Number(row.nominal) || 0,
          status: mapStatusPesanan(row.status),
          pin: String(row.pin_login || ""),
          metodePembayaran: mapMetodeBayar(row.metode_pembayaran),
          buktiPembayaran: row.bukti_url ? String(row.bukti_url) : null,
        }))
      );
    }

    if (resKeuangan.data) {
      setTransaksiList(
        resKeuangan.data.map((row) => ({
          id: String(row.id),
          tanggal: String(row.tanggal || "-"),
          keterangan: String(row.keterangan || ""),
          jenis: row.jenis === "Pengeluaran" ? "Pengeluaran" : "Pemasukan",
          nominal: Number(row.nominal) || 0,
        }))
      );
    }

    if (!resLaporan.error && resLaporan.data) {
      setLaporanList(
        resLaporan.data.map((row) => {
          const relasiPesanan = Array.isArray(row.pesanan)
            ? row.pesanan[0]
            : row.pesanan;

          return {
            id: String(row.id),
            kamar: String(relasiPesanan?.nama_kamar || "-"),
            penghuni: String(relasiPesanan?.penghuni || "-"),
            judul: String(row.judul || ""),
            keterangan: String(row.keterangan || ""),
            tanggal: formatTanggal(row.created_at),
            status:
              row.status === "Selesai"
                ? "Selesai"
                : row.status === "Diproses"
                ? "Diproses"
                : "Menunggu",
            fotoUrl: row.foto_url ? String(row.foto_url) : undefined,
          };
        })
      );
    }
  }, []);

  useEffect(() => {
    let aktif = true;

    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (!aktif) return;

      if (!data.session) {
        setTerautentikasi(false);
        setLoading(false);
        router.replace("/admin/login");
        return;
      }

      setTerautentikasi(true);
      await fetchSemua();
      if (aktif) setLoading(false);
    };

    init();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) {
          setTerautentikasi(false);
          router.replace("/admin/login");
        } else {
          setTerautentikasi(true);
        }
      }
    );

    return () => {
      aktif = false;
      listener.subscription.unsubscribe();
    };
  }, [router, fetchSemua]);

  const ubahStatusLaporan = useCallback(
    async (id: string, statusBaru: StatusLaporan) => {
      setLaporanList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: statusBaru } : item
        )
      );
      await supabase
        .from("laporan_kendala")
        .update({ status: statusBaru })
        .eq("id", id);
    },
    []
  );

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }, [router]);

  return (
    <AdminContext.Provider
      value={{
        loading,
        terautentikasi,
        kamarList,
        setKamarList,
        pesananList,
        setPesananList,
        transaksiList,
        setTransaksiList,
        laporanList,
        ubahStatusLaporan,
        refreshSemua: fetchSemua,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin harus dipakai di dalam AdminProvider");
  }
  return ctx;
}