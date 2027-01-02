"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  Hourglass,
  CalendarClock,
  ReceiptText,
  Check,
  KeyRound,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAdmin } from "@/components/admin/AdminContext";
import {
  FilterTab,
  MetodeBayarPesanan,
  Pesanan,
  StatusPesanan,
  formatNomorWa,
  formatRupiah,
  generatePin,
} from "@/components/admin/pesanan/types";
import { ModalFormPesanan } from "@/components/admin/pesanan/ModalFormPesanan";
import { ModalPinPesanan } from "@/components/admin/pesanan/ModalPinPesanan";
import { ModalHapusPesanan } from "@/components/admin/pesanan/ModalHapusPesanan";
import { ModalVerifikasiPesanan } from "@/components/admin/pesanan/ModalVerifikasiPesanan";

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

export default function AdminPesananPage() {
  const { pesananList: data, setPesananList: setData } = useAdmin();
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");
  const [cari, setCari] = useState("");

  const [modeForm, setModeForm] = useState<"tambah" | "edit" | null>(null);
  const [pesananEdit, setPesananEdit] = useState<Pesanan | null>(null);
  const [pesananVerifikasi, setPesananVerifikasi] = useState<Pesanan | null>(
    null
  );
  const [pesananPin, setPesananPin] = useState<Pesanan | null>(null);
  const [pesananHapus, setPesananHapus] = useState<Pesanan | null>(null);
  const [pesanNotif, setPesanNotif] = useState("");
  const [pesanError, setPesanError] = useState("");

  const tampilkanNotif = (teks: string) => {
    setPesanError("");
    setPesanNotif(teks);
    setTimeout(() => setPesanNotif(""), 2500);
  };

  const tampilkanError = (teks: string) => {
    setPesanNotif("");
    setPesanError(teks);
    setTimeout(() => setPesanError(""), 3500);
  };

  const jumlahVerifikasi = useMemo(
    () => data.filter((d) => d.status === "Perlu Verifikasi").length,
    [data]
  );
  const jumlahAktif = useMemo(
    () => data.filter((d) => d.status === "Aktif").length,
    [data]
  );
  const jumlahDitolak = useMemo(
    () => data.filter((d) => d.status === "Ditolak").length,
    [data]
  );

  const dataTersaring = useMemo(() => {
    return data.filter((item) => {
      const cocokTab =
        filterTab === "semua" ||
        (filterTab === "verifikasi" && item.status === "Perlu Verifikasi") ||
        (filterTab === "aktif" && item.status === "Aktif") ||
        (filterTab === "ditolak" && item.status === "Ditolak");
      const q = cari.toLowerCase().trim();
      const cocokCari =
        !q ||
        item.penghuni.toLowerCase().includes(q) ||
        item.kode.toLowerCase().includes(q) ||
        item.kamar.toLowerCase().includes(q);
      return cocokTab && cocokCari;
    });
  }, [data, filterTab, cari]);

  const bukaFormTambah = () => {
    setPesananEdit(null);
    setModeForm("tambah");
  };

  const bukaFormEdit = (item: Pesanan) => {
    setPesananEdit(item);
    setModeForm("edit");
  };

  const tutupForm = () => {
    setModeForm(null);
    setPesananEdit(null);
  };

  const handleSimpanPesanan = async (
    payload: Omit<Pesanan, "id" | "kode">,
    editId?: string
  ) => {
    const pinFinal =
      payload.status === "Aktif" ? payload.pin || generatePin() : null;

    if (editId) {
      const targetLama = data.find((item) => item.id === editId);

      const { error } = await supabase
        .from("pesanan")
        .update({
          penghuni: payload.penghuni,
          telepon: payload.telepon,
          nama_kamar: payload.kamar,
          periode: payload.periode,
          nominal: payload.nominal,
          status: payload.status,
          pin_login: pinFinal,
          metode_pembayaran: payload.metodePembayaran ?? null,
        })
        .eq("id", editId);

      if (error) {
        tampilkanError("Gagal memperbarui pesanan di database.");
        return;
      }

      if (targetLama?.kamarId) {
        if (payload.status === "Aktif") {
          await supabase
            .from("kamar")
            .update({ status: "Terisi" })
            .eq("id", targetLama.kamarId);
        } else if (targetLama.status === "Aktif") {
          await supabase
            .from("kamar")
            .update({ status: "Tersedia" })
            .eq("id", targetLama.kamarId);
        }
      }

      setData((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...item, ...payload, pin: pinFinal ?? "" }
            : item
        )
      );
      tampilkanNotif("Data pesanan berhasil diperbarui.");
    } else {
      const tahun = new Date().getFullYear();
      const kodeAcak = `RGA-${tahun}-${Math.floor(1000 + Math.random() * 9000)}`;

      const { data: inserted, error } = await supabase
        .from("pesanan")
        .insert({
          kode: kodeAcak,
          penghuni: payload.penghuni,
          telepon: payload.telepon,
          nama_kamar: payload.kamar,
          periode: payload.periode,
          nominal: payload.nominal,
          deposit: 500000,
          status: payload.status,
          pin_login: pinFinal,
          metode_pembayaran: payload.metodePembayaran ?? null,
        })
        .select(
          "id, kode, penghuni, telepon, kamar_id, nama_kamar, periode, nominal, status, pin_login, metode_pembayaran, bukti_url"
        )
        .single();

      if (error || !inserted) {
        tampilkanError("Gagal menyimpan pesanan baru ke database.");
        return;
      }

      const pesananBaru: Pesanan = {
        id: String(inserted.id),
        kode: String(inserted.kode || kodeAcak),
        penghuni: String(inserted.penghuni || payload.penghuni),
        telepon: String(inserted.telepon || payload.telepon),
        kamarId: inserted.kamar_id ? String(inserted.kamar_id) : null,
        kamar: String(inserted.nama_kamar || payload.kamar),
        periode: String(inserted.periode || payload.periode),
        nominal: Number(inserted.nominal) || 0,
        status: mapStatusPesanan(inserted.status),
        pin: String(inserted.pin_login || ""),
        metodePembayaran: mapMetodeBayar(inserted.metode_pembayaran),
        buktiPembayaran: inserted.bukti_url ? String(inserted.bukti_url) : null,
      };
      setData((prev) => [pesananBaru, ...prev]);
      tampilkanNotif(
        pesananBaru.pin
          ? `Pesanan baru ditambahkan. PIN Login: ${pesananBaru.pin}`
          : "Pesanan baru ditambahkan."
      );
    }
    tutupForm();
  };

  const toggleVerifikasi = async (id: string) => {
    const target = data.find((item) => item.id === id);
    if (!target) return;

    const pinFinal = target.pin || generatePin();

    const { error } = await supabase
      .from("pesanan")
      .update({ status: "Aktif", pin_login: pinFinal })
      .eq("id", id);

    if (error) {
      tampilkanError("Gagal memverifikasi pesanan di database.");
      return;
    }

    if (target.kamarId) {
      await supabase
        .from("kamar")
        .update({ status: "Terisi" })
        .eq("id", target.kamarId);
    }

    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Aktif", pin: pinFinal } : item
      )
    );
    setPesananVerifikasi(null);
    tampilkanNotif(`Pesanan diterima! PIN dibuat: ${pinFinal}`);

    const pesanWa =
      `Halo *${target.penghuni}*,\n\n` +
      `Selamat! Pengajuan sewa kamar Anda di *Rakky Griyo Asri* telah *DITERIMA & AKTIF*.\n\n` +
      `*Detail Pesanan*\n` +
      `• Kode Booking: ${target.kode}\n` +
      `• Kamar: ${target.kamar}\n` +
      `• Periode: ${target.periode}\n` +
      `• Total: ${formatRupiah(target.nominal)}\n\n` +
      `*Akses Halaman Cek Pesanan*\n` +
      `• Login dengan: *No. WhatsApp / Kode Booking / Email*\n` +
      `• PIN Login: *${pinFinal}*\n\n` +
      `Simpan pesan ini baik-baik ya. Jika ada kendala atau pertanyaan, silakan balas chat ini. Terima kasih!`;

    window.open(
      `https://wa.me/${formatNomorWa(target.telepon)}?text=${encodeURIComponent(pesanWa)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const tolakPesanan = async (id: string) => {
    const target = data.find((item) => item.id === id);
    if (!target) return;

    const { error } = await supabase
      .from("pesanan")
      .update({ status: "Ditolak", pin_login: null })
      .eq("id", id);

    if (error) {
      tampilkanError("Gagal menolak pesanan di database.");
      return;
    }

    if (target.kamarId && target.status === "Aktif") {
      await supabase
        .from("kamar")
        .update({ status: "Tersedia" })
        .eq("id", target.kamarId);
    }

    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Ditolak", pin: "" } : item
      )
    );
    setPesananVerifikasi(null);
    tampilkanNotif("Pesanan telah ditolak.");

    const pesanWa =
      `Halo *${target.penghuni}*,\n\n` +
      `Mohon maaf, pengajuan sewa kamar Anda di *Rakky Griyo Asri* belum dapat kami terima (*DITOLAK*).\n\n` +
      `Kode Booking: ${target.kode}\n` +
      `Kamar: ${target.kamar}\n` +
      `Periode: ${target.periode}\n\n` +
      `Silakan hubungi kami kembali jika ingin konfirmasi ulang atau mengirim bukti pembayaran yang valid. Terima kasih.`;

    window.open(
      `https://wa.me/${formatNomorWa(target.telepon)}?text=${encodeURIComponent(pesanWa)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const konfirmasiHapus = async (id: string) => {
    const target = data.find((item) => item.id === id);
    const { error } = await supabase.from("pesanan").delete().eq("id", id);

    if (error) {
      tampilkanError("Gagal menghapus pesanan dari database.");
      return;
    }

    if (target?.kamarId && target.status === "Aktif") {
      await supabase
        .from("kamar")
        .update({ status: "Tersedia" })
        .eq("id", target.kamarId);
    }

    setData((prev) => prev.filter((item) => item.id !== id));
    setPesananHapus(null);
    if (pesananEdit?.id === id) tutupForm();
    if (pesananVerifikasi?.id === id) setPesananVerifikasi(null);
    tampilkanNotif("Pesanan berhasil dihapus.");
  };

  const handleResetPin = async (id: string) => {
    const pinBaru = generatePin();
    const { error } = await supabase
      .from("pesanan")
      .update({ pin_login: pinBaru })
      .eq("id", id);

    if (error) {
      tampilkanError("Gagal mereset PIN di database.");
      return;
    }

    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pin: pinBaru } : item))
    );
    setPesananPin((prev) =>
      prev && prev.id === id ? { ...prev, pin: pinBaru } : prev
    );
    tampilkanNotif(`PIN berhasil diacak ulang: ${pinBaru}`);
  };

  return (
    <>
      <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-8 lg:py-8">
        {/* Header Mobile */}
        <div className="flex items-center justify-between border-b border-[#0D1E2B]/8 pb-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F4] p-1 shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <h1 className="font-serif text-base font-bold">
              Pesanan &amp; Penyewa
            </h1>
          </div>
          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B] px-3.5 py-2 text-[11px] font-semibold text-white"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Catat
          </button>
        </div>

        {/* Header Desktop */}
        <div className="hidden items-center justify-between gap-4 lg:flex">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight">
              Kelola Pesanan &amp; Data Penyewa
            </h1>
            <p className="mt-1 text-xs text-[#0D1E2B]/65">
              Verifikasi bukti transfer, perpanjang sewa, kelola PIN login, atau
              tolak pesanan.
            </p>
          </div>

          <button
            type="button"
            onClick={bukaFormTambah}
            className="inline-flex items-center gap-2 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042]"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Catat Pesanan Baru
          </button>
        </div>

        {pesanNotif && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#D9F2E2] px-4 py-2.5 text-xs font-semibold text-[#1C6E4B]">
            <Check className="h-4 w-4" />
            {pesanNotif}
          </div>
        )}

        {pesanError && (
          <div className="mt-4 rounded-2xl bg-[#FBEAE8] px-4 py-2.5 text-xs font-semibold text-[#B33A3A]">
            {pesanError}
          </div>
        )}

        {/* 3 Kartu Statistik */}
        <section className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4 lg:mt-6">
          <div className="flex items-center justify-between rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-3 shadow-xs sm:rounded-3xl sm:p-5">
            <div>
              <p className="text-[10px] text-[#0D1E2B]/60 sm:text-xs">
                <span className="sm:hidden">Aktif</span>
                <span className="hidden sm:inline">Penghuni Aktif</span>
              </p>
              <p className="mt-1 font-serif text-xl font-bold sm:mt-2 sm:text-3xl">
                {jumlahAktif}
              </p>
            </div>
            <div className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#D9F2E2] text-[#1C6E4B] sm:flex">
              <Users className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#D4A373]/40 bg-[#FAF8F4] p-3 shadow-xs sm:rounded-3xl sm:p-5">
            <div>
              <p className="text-[10px] text-[#9A6A2C] sm:text-xs">
                <span className="sm:hidden">Verifikasi</span>
                <span className="hidden sm:inline">Perlu Verifikasi</span>
              </p>
              <p className="mt-1 font-serif text-xl font-bold text-[#9A6A2C] sm:mt-2 sm:text-3xl">
                {jumlahVerifikasi}
              </p>
            </div>
            <div className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C] sm:flex">
              <Hourglass className="h-5 w-5" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-3 shadow-xs sm:rounded-3xl sm:p-5">
            <div>
              <p className="text-[10px] text-[#0D1E2B]/60 sm:text-xs">
                <span className="sm:hidden">Tempo</span>
                <span className="hidden sm:inline">Jatuh Tempo 7 Hari</span>
              </p>
              <p className="mt-1 font-serif text-xl font-bold sm:mt-2 sm:text-3xl">
                0
              </p>
            </div>
            <div className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#EAE5DC] text-[#0D1E2B] sm:flex">
              <CalendarClock className="h-5 w-5" />
            </div>
          </div>
        </section>

        {/* Search & Filter Tabs */}
        <div className="mt-4 flex flex-col gap-3 lg:mt-6 lg:flex-row-reverse lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-64">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D1E2B]/45" />
            <input
              type="text"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari nama penyewa atau kamar..."
              className="w-full rounded-full border border-[#0D1E2B]/15 bg-white py-2.5 pl-9 pr-4 text-xs outline-none focus:border-[#0D1E2B]"
            />
          </div>

          <div className="flex w-fit flex-wrap items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setFilterTab("semua")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "semua"
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65"
              }`}
            >
              Semua ({data.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab("verifikasi")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "verifikasi"
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65"
              }`}
            >
              Verifikasi ({jumlahVerifikasi})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab("aktif")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "aktif"
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65"
              }`}
            >
              Aktif ({jumlahAktif})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab("ditolak")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "ditolak"
                  ? "bg-[#B33A3A] text-white"
                  : "text-[#0D1E2B]/65"
              }`}
            >
              Ditolak ({jumlahDitolak})
            </button>
          </div>
        </div>

        {/* DAFTAR KARTU MOBILE (< lg) */}
        <div className="mt-4 space-y-3 lg:hidden">
          {dataTersaring.length === 0 ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 text-center text-xs text-[#0D1E2B]/60">
              {data.length === 0
                ? "Belum ada data pesanan. Klik Catat untuk menambahkan."
                : "Tidak ada pesanan yang cocok dengan pencarian."}
            </div>
          ) : (
            dataTersaring.map((item) => (
              <div
                key={item.id}
                className={`rounded-3xl border bg-[#FAF8F4] p-4 shadow-xs ${
                  item.status === "Perlu Verifikasi"
                    ? "border-[#D4A373]/40"
                    : item.status === "Ditolak"
                    ? "border-[#B33A3A]/25"
                    : "border-[#0D1E2B]/8"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-[#9A6A2C]">
                      {item.kode}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        item.status === "Perlu Verifikasi"
                          ? "bg-[#F8EBD8] text-[#9A6A2C]"
                          : item.status === "Ditolak"
                          ? "bg-[#FBEAE8] text-[#B33A3A]"
                          : "bg-[#D9F2E2] text-[#1C6E4B]"
                      }`}
                    >
                      {item.status === "Perlu Verifikasi"
                        ? "Verifikasi"
                        : item.status}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#0D1E2B]">
                    {formatRupiah(item.nominal)}
                  </p>
                </div>

                <p className="mt-2 text-sm font-bold text-[#0D1E2B]">
                  {item.penghuni}
                </p>
                <p className="text-[11px] text-[#0D1E2B]/60">
                  {item.kamar} • {item.periode}
                </p>

                <div className="mt-3.5 flex items-center gap-2 border-t border-[#0D1E2B]/8 pt-3">
                  {item.status === "Perlu Verifikasi" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPesananVerifikasi(item)}
                        className="flex-1 rounded-full bg-[#0D1E2B] py-2 text-xs font-semibold text-white"
                      >
                        Cek Bukti
                      </button>
                      <button
                        type="button"
                        onClick={() => bukaFormEdit(item)}
                        className="rounded-full bg-[#ECE7DF] px-3.5 py-2 text-xs font-semibold text-[#0D1E2B]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setPesananHapus(item)}
                        className="rounded-full bg-[#FBEAE8] px-3.5 py-2 text-xs font-semibold text-[#B33A3A]"
                      >
                        Hapus
                      </button>
                    </>
                  ) : (
                    <>
                      {item.status === "Aktif" && (
                        <button
                          type="button"
                          onClick={() => setPesananPin(item)}
                          className="flex-1 rounded-full bg-[#F8EBD8] py-2 text-xs font-semibold text-[#9A6A2C]"
                        >
                          PIN Login
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => bukaFormEdit(item)}
                        className={`rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D1E2B] ${
                          item.status === "Ditolak" ? "flex-1" : ""
                        }`}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setPesananHapus(item)}
                        className={`rounded-full bg-[#FBEAE8] px-4 py-2 text-xs font-semibold text-[#B33A3A] ${
                          item.status === "Ditolak" ? "flex-1" : ""
                        }`}
                      >
                        Hapus
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* TABEL DESKTOP (lg:) */}
        <section className="mt-5 hidden rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs lg:block">
          {dataTersaring.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#0D1E2B]/60">
              {data.length === 0
                ? "Belum ada data pesanan. Klik Catat Pesanan Baru untuk menambahkan."
                : "Tidak ada pesanan yang cocok dengan pencarian."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-175 text-left text-xs">
                <thead>
                  <tr className="bg-[#ECE7DF] text-[11px] font-semibold text-[#0D1E2B]/65">
                    <th className="rounded-l-xl px-4 py-3">
                      Kode &amp; Penghuni
                    </th>
                    <th className="px-4 py-3">Kamar</th>
                    <th className="px-4 py-3">Periode</th>
                    <th className="px-4 py-3">Nominal</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0D1E2B]/8">
                  {dataTersaring.map((item) => (
                    <tr key={item.id} className="hover:bg-white/60">
                      <td className="px-4 py-3.5">
                        <p className="font-mono text-[10px] font-semibold text-[#9A6A2C]">
                          {item.kode}
                        </p>
                        <p className="font-semibold text-[#0D1E2B]">
                          {item.penghuni}
                        </p>
                        <p className="text-[11px] text-[#0D1E2B]/55">
                          {item.telepon}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 font-medium">{item.kamar}</td>
                      <td className="px-4 py-3.5 text-[#0D1E2B]/70">
                        {item.periode}
                      </td>
                      <td className="px-4 py-3.5 font-bold">
                        {formatRupiah(item.nominal)}
                      </td>
                      <td className="px-4 py-3.5">
                        {item.status === "Perlu Verifikasi" ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EBD8] px-3 py-1 text-[11px] font-semibold text-[#9A6A2C]">
                            <ReceiptText className="h-3.5 w-3.5" />
                            Verifikasi
                          </span>
                        ) : item.status === "Ditolak" ? (
                          <span className="inline-block rounded-full bg-[#FBEAE8] px-3 py-1 text-[11px] font-semibold text-[#B33A3A]">
                            Ditolak
                          </span>
                        ) : (
                          <span className="inline-block rounded-full bg-[#D9F2E2] px-3 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                            Aktif
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          {item.status === "Perlu Verifikasi" && (
                            <button
                              type="button"
                              onClick={() => setPesananVerifikasi(item)}
                              className="rounded-full bg-[#0D1E2B] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#193042]"
                            >
                              Cek Bukti
                            </button>
                          )}
                          {item.status === "Aktif" && (
                            <button
                              type="button"
                              onClick={() => setPesananPin(item)}
                              title="Lihat PIN Login"
                              aria-label="Lihat PIN Login"
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C] hover:bg-[#f2dec0]"
                            >
                              <KeyRound className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => bukaFormEdit(item)}
                            aria-label="Edit pesanan"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECE7DF] text-[#0D1E2B] hover:bg-[#E0D9CE]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPesananHapus(item)}
                            aria-label="Hapus pesanan"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A] hover:bg-[#F5D6D2]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {modeForm && (
        <ModalFormPesanan
          mode={modeForm}
          pesananAwal={pesananEdit}
          onTutup={tutupForm}
          onSimpan={handleSimpanPesanan}
        />
      )}

      {pesananVerifikasi && (
        <ModalVerifikasiPesanan
          pesanan={pesananVerifikasi}
          onTerima={toggleVerifikasi}
          onTolak={tolakPesanan}
          onTutup={() => setPesananVerifikasi(null)}
        />
      )}

      {pesananPin && (
        <ModalPinPesanan
          pesanan={pesananPin}
          onResetPin={handleResetPin}
          onTutup={() => setPesananPin(null)}
        />
      )}

      {pesananHapus && (
        <ModalHapusPesanan
          pesanan={pesananHapus}
          onBatal={() => setPesananHapus(null)}
          onKonfirmasi={konfirmasiHapus}
        />
      )}
    </>
  );
}