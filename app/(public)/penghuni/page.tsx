"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  QrCode,
  Snowflake,
  Package,
  ShieldCheck,
  Wrench,
  Gavel,
  ReceiptText,
  BellOff,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  LaporanKendala,
  PengumumanKost,
  ProfilPenghuni,
  RiwayatPembayaran,
  formatRupiah,
} from "@/components/penghuni/types";
import {
  PenghuniHeader,
  PenghuniBottomNav,
} from "@/components/penghuni/PenghuniNav";
import { ModalBayarSewa } from "@/components/penghuni/ModalBayarSewa";
import {
  ModalLaporKendala,
  ModalLaporanTerkirim,
} from "@/components/penghuni/ModalLaporKendala";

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

export default function DashboardPenghuniPage() {
  const router = useRouter();
  const [lihatPin, setLihatPin] = useState(false);
  const [loading, setLoading] = useState(true);

  const [profil, setProfil] = useState<ProfilPenghuni>(PROFIL_KOSONG);
  const [kodeBooking, setKodeBooking] = useState<string>("");
  const [pengumuman] = useState<PengumumanKost[]>([]);
  const [riwayat, setRiwayat] = useState<RiwayatPembayaran[]>([]);
  const [laporanList, setLaporanList] = useState<LaporanKendala[]>([]);

  const [modalBayar, setModalBayar] = useState(false);
  const [modalLapor, setModalLapor] = useState(false);
  const [modalSukses, setModalSukses] = useState(false);

  useEffect(() => {
    const fetchDataPenghuni = async () => {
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
          penghuni: string;
        };

        setKodeBooking(session.kode || "");

        const [{ data: dataPesanan }, { data: dataPengaturan }] =
          await Promise.all([
            supabase
              .from("pesanan")
              .select("id, kode, penghuni, telepon, nama_kamar, periode, nominal, pin_login")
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

        // Ambil detail kamar berdasarkan nama kamar di pesanan
        const { data: dataKamar } = await supabase
          .from("kamar")
          .select("info, harga, foto, fasilitas")
          .eq("nama", dataPesanan.nama_kamar)
          .maybeSingle();

        setProfil({
          nama: dataPesanan.penghuni || "-",
          kamar: dataPesanan.nama_kamar || "-",
          lantai: dataKamar?.info || "-",
          alamat: dataPengaturan?.alamat || "-",
          periodeKontrak: dataPesanan.periode || "-",
          deposit: 500000,
          pinSmartLock: dataPesanan.pin_login || "",
          wifiNama: "-",
          wifiPassword: "-",
          tagihanBerikutnya:
            Number(dataKamar?.harga) || Number(dataPesanan.nominal) || 0,
          jatuhTempo: dataPesanan.periode || "-",
          sisaHari: null,
          fotoKamar: dataKamar?.foto || "",
          fasilitas: Array.isArray(dataKamar?.fasilitas)
            ? dataKamar.fasilitas
            : [],
          tataTertib: dataPengaturan?.peraturan || "",
        });
      } catch {
        router.replace("/penghuni/login");
      } finally {
        setLoading(false);
      }
    };

    fetchDataPenghuni();
  }, [router]);

  const handleKeluar = () => {
    localStorage.removeItem("penghuni_session");
    sessionStorage.removeItem("penghuni_session");
    router.push("/penghuni/login");
  };

  const handleKonfirmasiBayar = async (
    bulan: number,
    nominal: number,
    metode: string
  ) => {
    const tanggalHariIni = new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());

    const judul = `Perpanjangan Sewa ${profil.kamar} (${bulan} Bulan) - ${profil.nama}`;

    await supabase.from("transaksi_keuangan").insert({
      tanggal: tanggalHariIni,
      keterangan: judul,
      jenis: "Pemasukan",
      nominal,
    });

    const baru: RiwayatPembayaran = {
      id: String(Date.now()),
      judul: `Perpanjangan Sewa (${bulan} Bulan)`,
      kode: kodeBooking || `RGA-${new Date().getFullYear()}`,
      tanggal: tanggalHariIni,
      metode,
      nominal,
      status: "Lunas",
    };
    setRiwayat((prev) => [baru, ...prev]);
    setModalBayar(false);
  };

  const handleKirimLaporan = (judul: string, keterangan: string) => {
    const baru: LaporanKendala = {
      id: String(Date.now()),
      judul,
      keterangan,
      tanggal: "Baru saja",
      status: "Diproses",
    };
    setLaporanList((prev) => [baru, ...prev]);
    setModalLapor(false);
    setModalSukses(true);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F2EC] text-xs text-[#0D1E2B]/60">
        Memuat dashboard penghuni...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-24 text-[#0D1E2B] lg:pb-12">
      <PenghuniHeader onKeluar={handleKeluar} />

      <main className="mx-auto max-w-6xl space-y-5 px-4 pt-5 lg:space-y-6 lg:px-8 lg:pt-8">
        {/* Baris 1: Kartu Profil Gelap + Tagihan */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <section className="rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm sm:p-6 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E6F4E]/80 px-3 py-1 text-[10px] font-semibold text-[#D9F2E2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7CE0A8]" />
                    Penghuni Aktif
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-slate-200">
                    Deposit: {formatRupiah(profil.deposit)}
                  </span>
                </div>

                <h1 className="mt-4 font-serif text-2xl font-bold sm:text-3xl">
                  <span className="hidden sm:inline">Halo, </span>
                  {profil.nama}
                </h1>
                <p className="mt-1 text-xs text-slate-300">
                  {profil.kamar} • {profil.lantai}
                  {profil.alamat !== "-" && (
                    <span className="hidden sm:inline"> • {profil.alamat}</span>
                  )}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#D4A373]">
                  Periode Kontrak: {profil.periodeKontrak}
                </p>
              </div>

              {profil.fotoKamar ? (
                <img
                  src={profil.fotoKamar}
                  alt={profil.kamar}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-white/15 object-cover sm:h-20 sm:w-20"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[10px] text-slate-300 sm:h-20 sm:w-20">
                  No Foto
                </div>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between rounded-2xl bg-white/8 px-3.5 py-3">
                <div>
                  <p className="text-[10px] text-slate-300">PIN Smart Lock</p>
                  <p className="mt-0.5 font-mono text-sm font-bold tracking-widest">
                    {lihatPin
                      ? profil.pinSmartLock || "-"
                      : profil.pinSmartLock
                        ? "••••••"
                        : "-"}
                  </p>
                </div>
                {profil.pinSmartLock && (
                  <button
                    type="button"
                    onClick={() => setLihatPin((prev) => !prev)}
                    className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white transition hover:bg-white/25"
                  >
                    {lihatPin ? "Tutup" : "Lihat"}
                  </button>
                )}
              </div>

              <div className="rounded-2xl bg-white/8 px-3.5 py-3">
                <p className="text-[10px] text-[#D4A373]">Kode Booking</p>
                <p className="mt-0.5 truncate font-mono text-xs font-bold sm:text-sm">
                  {kodeBooking || "-"}
                </p>
              </div>
            </div>
          </section>

          <section className="flex flex-col justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#0D1E2B]/65">
                  Tagihan Sewa Berikutnya
                </p>
                {profil.sisaHari !== null && (
                  <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                    {profil.sisaHari} Hari Lagi
                  </span>
                )}
              </div>

              <p className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                {formatRupiah(profil.tagihanBerikutnya)}
              </p>
              <p className="mt-1 text-xs text-[#0D1E2B]/65">
                Periode:{" "}
                <span className="font-semibold text-[#0D1E2B]">
                  {profil.jatuhTempo}
                </span>
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-1">
              <button
                type="button"
                onClick={() => setModalBayar(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A373] py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#c69362]"
              >
                <QrCode className="h-4 w-4" />
                <span className="lg:hidden">Bayar QRIS</span>
                <span className="hidden lg:inline">
                  Perpanjang &amp; Bayar (QRIS / VA)
                </span>
              </button>

              <Link
                href="/cek-pesanan"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#0D1E2B]/15 bg-white py-3 text-xs font-semibold text-[#0D1E2B] transition hover:bg-[#F3EFE8]"
              >
                <span className="lg:hidden">Lihat Kwitansi</span>
                <span className="hidden lg:inline">
                  Lihat Kwitansi Terakhir
                </span>
              </Link>
            </div>
          </section>
        </div>

        {/* Baris 2: Info Pengumuman + Fasilitas */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold sm:text-xl">
                Info &amp; Pengumuman Kost
              </h2>
              {pengumuman.length > 0 && (
                <span className="rounded-full bg-[#F8EBD8] px-3 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                  {pengumuman.length} Info Baru
                </span>
              )}
            </div>

            {pengumuman.length === 0 ? (
              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-8 text-center">
                <BellOff className="h-6 w-6 text-[#0D1E2B]/35" />
                <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
                  Belum Ada Pengumuman
                </p>
                <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                  Info terbaru dari pengelola kost akan muncul di sini.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {pengumuman.map((info) => (
                  <div
                    key={info.id}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        info.tipe === "paket"
                          ? "bg-[#D9F2E2] text-[#1C6E4B]"
                          : "bg-[#F8EBD8] text-[#9A6A2C]"
                      }`}
                    >
                      {info.tipe === "paket" ? (
                        <Package className="h-4 w-4" />
                      ) : (
                        <Snowflake className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        {info.judul}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-[#0D1E2B]/65">
                        {info.isi}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="flex flex-col justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6">
            <div>
              <h2 className="font-serif text-lg font-bold sm:text-xl">
                Fasilitas Kamar &amp; Tata Tertib
              </h2>

              {profil.fasilitas.length === 0 ? (
                <p className="mt-4 text-xs text-[#0D1E2B]/55">
                  Belum ada data fasilitas kamar.
                </p>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  {profil.fasilitas.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#0D1E2B]/10 bg-[#F3EFE8] px-3.5 py-1.5 text-[11px] font-medium text-[#0D1E2B]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4 text-[11px] leading-relaxed text-[#0D1E2B]/70">
              <Gavel className="mt-0.5 h-4 w-4 shrink-0 text-[#0D1E2B]/60" />
              <p className="whitespace-pre-line">
                {profil.tataTertib || "Belum ada catatan tata tertib."}
              </p>
            </div>
          </section>
        </div>

        {/* Baris 3: Laporan Kendala + Riwayat Pembayaran */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-lg font-bold sm:text-xl">
                  Laporan Kendala &amp; Perbaikan
                </h2>
                <p className="mt-0.5 hidden text-[11px] text-[#0D1E2B]/60 sm:block">
                  Laporkan masalah AC, air, listrik, atau WiFi langsung ke
                  pengelola.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalLapor(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0D1E2B] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#193042]"
              >
                <Wrench className="h-3.5 w-3.5" />
                Lapor Kendala
              </button>
            </div>

            {laporanList.length === 0 ? (
              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-8 text-center">
                <ShieldCheck className="h-6 w-6 text-[#0D1E2B]/35" />
                <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
                  Tidak Ada Kendala Aktif
                </p>
                <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                  Klik &quot;Lapor Kendala&quot; jika ada fasilitas kamar yang
                  perlu diperbaiki.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {laporanList.map((lap) => (
                  <div
                    key={lap.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#D4A373]/40 bg-[#FDF6EE] p-4"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        {lap.judul}
                      </p>
                      {lap.keterangan && (
                        <p className="mt-0.5 text-[11px] text-[#0D1E2B]/65">
                          {lap.keterangan}
                        </p>
                      )}
                      <p className="mt-1 text-[10px] text-[#9A6A2C]">
                        Dikirim {lap.tanggal}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F8EBD8] px-2.5 py-1 text-[10px] font-semibold text-[#9A6A2C]">
                      {lap.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs sm:p-6 lg:col-span-5">
            <h2 className="font-serif text-lg font-bold sm:text-xl">
              Riwayat Pembayaran
            </h2>

            {riwayat.length === 0 ? (
              <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0D1E2B]/20 bg-[#F3EFE8]/60 px-4 py-8 text-center">
                <ReceiptText className="h-6 w-6 text-[#0D1E2B]/35" />
                <p className="mt-2 text-xs font-bold text-[#0D1E2B]">
                  Belum Ada Transaksi
                </p>
                <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                  Riwayat pembayaran sewa Anda akan tercatat di sini.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {riwayat.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#0D1E2B]/8 bg-[#F3EFE8]/70 p-4"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        {item.judul}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#0D1E2B]/55">
                        {item.kode} • {item.tanggal} • {item.metode}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-[#0D1E2B]">
                        {formatRupiah(item.nominal)}
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          item.status === "Lunas"
                            ? "bg-[#D9F2E2] text-[#1C6E4B]"
                            : "bg-[#E2EFE8] text-[#2E6F4E]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <PenghuniBottomNav />

      {modalBayar && (
        <ModalBayarSewa
          hargaPerBulan={profil.tagihanBerikutnya}
          kamar={profil.kamar}
          onTutup={() => setModalBayar(false)}
          onKonfirmasi={handleKonfirmasiBayar}
        />
      )}

      {modalLapor && (
        <ModalLaporKendala
          onTutup={() => setModalLapor(false)}
          onKirim={handleKirimLaporan}
        />
      )}

      {modalSukses && (
        <ModalLaporanTerkirim onTutup={() => setModalSukses(false)} />
      )}
    </div>
  );
}