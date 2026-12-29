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
  X,
  Check,
  KeyRound,
  Copy,
  RefreshCw,
  MessageCircle,
} from "lucide-react";
import { AdminSidebar } from "@/app/admin/AdminSidebar";

type StatusPesanan = "Perlu Verifikasi" | "Aktif";
type FilterTab = "semua" | "verifikasi" | "aktif";

interface Pesanan {
  id: string;
  kode: string;
  penghuni: string;
  telepon: string;
  kamar: string;
  periode: string;
  nominal: number;
  status: StatusPesanan;
  pin: string;
}

function generatePin(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

const DATA_AWAL: Pesanan[] = [
  {
    id: "1",
    kode: "RGA-2026-0842",
    penghuni: "Nadia Kusuma",
    telepon: "0813-9876-5432",
    kamar: "VIP Suite A1",
    periode: "01 Des 2026 – 01 Jan 2027",
    nominal: 2900000,
    status: "Perlu Verifikasi",
    pin: "482913",
  },
  {
    id: "2",
    kode: "RGA-2026-0843",
    penghuni: "Bagas Setiawan",
    telepon: "0812-2233-4455",
    kamar: "Deluxe B3",
    periode: "05 Des 2026 – 05 Mar 2027",
    nominal: 5772500,
    status: "Perlu Verifikasi",
    pin: "739104",
  },
  {
    id: "3",
    kode: "RGA-2026-0791",
    penghuni: "Siti Rahma",
    telepon: "0856-7788-9900",
    kamar: "Standar C2",
    periode: "10 Nov 2026 – 10 Mar 2027",
    nominal: 1450000,
    status: "Aktif",
    pin: "518426",
  },
  {
    id: "4",
    kode: "RGA-2026-0754",
    penghuni: "Dimas Pratama",
    telepon: "0819-4455-6677",
    kamar: "Deluxe B2",
    periode: "01 Nov 2026 – 01 Feb 2027",
    nominal: 1850000,
    status: "Aktif",
    pin: "904271",
  },
];

function formatRupiah(nominal: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

function formatNomorWa(telepon: string) {
  const digits = telepon.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export default function AdminPesananPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [data, setData] = useState<Pesanan[]>(DATA_AWAL);
  const [filterTab, setFilterTab] = useState<FilterTab>("semua");
  const [cari, setCari] = useState("");

  // State modal Tambah / Edit
  const [modeForm, setModeForm] = useState<"tambah" | "edit" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [formPenghuni, setFormPenghuni] = useState("");
  const [formTelepon, setFormTelepon] = useState("");
  const [formKamar, setFormKamar] = useState("");
  const [formPeriode, setFormPeriode] = useState("");
  const [formNominal, setFormNominal] = useState("");
  const [formStatus, setFormStatus] =
    useState<StatusPesanan>("Perlu Verifikasi");
  const [formPin, setFormPin] = useState("");

  // State modal PIN Login & Hapus
  const [pesananPin, setPesananPin] = useState<Pesanan | null>(null);
  const [pinTersalin, setPinTersalin] = useState(false);
  const [pesananHapus, setPesananHapus] = useState<Pesanan | null>(null);
  const [pesanNotif, setPesanNotif] = useState("");

  const jumlahVerifikasi = useMemo(
    () => data.filter((d) => d.status === "Perlu Verifikasi").length,
    [data]
  );
  const jumlahAktif = useMemo(
    () => data.filter((d) => d.status === "Aktif").length,
    [data]
  );

  const dataTersaring = useMemo(() => {
    return data.filter((item) => {
      const cocokTab =
        filterTab === "semua" ||
        (filterTab === "verifikasi" && item.status === "Perlu Verifikasi") ||
        (filterTab === "aktif" && item.status === "Aktif");
      const q = cari.toLowerCase().trim();
      const cocokCari =
        !q ||
        item.penghuni.toLowerCase().includes(q) ||
        item.kode.toLowerCase().includes(q) ||
        item.kamar.toLowerCase().includes(q);
      return cocokTab && cocokCari;
    });
  }, [data, filterTab, cari]);

  const tampilkanNotif = (teks: string) => {
    setPesanNotif(teks);
    setTimeout(() => setPesanNotif(""), 2500);
  };

  const bukaFormTambah = () => {
    setModeForm("tambah");
    setEditId(null);
    setFormPenghuni("");
    setFormTelepon("");
    setFormKamar("VIP Suite A1");
    setFormPeriode("01 Jan 2027 – 01 Feb 2027");
    setFormNominal("2400000");
    setFormStatus("Perlu Verifikasi");
    setFormPin(generatePin());
  };

  const bukaFormEdit = (item: Pesanan) => {
    setModeForm("edit");
    setEditId(item.id);
    setFormPenghuni(item.penghuni);
    setFormTelepon(item.telepon);
    setFormKamar(item.kamar);
    setFormPeriode(item.periode);
    setFormNominal(String(item.nominal));
    setFormStatus(item.status);
    setFormPin(item.pin);
  };

  const tutupForm = () => {
    setModeForm(null);
    setEditId(null);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formPenghuni.trim()) return;

    if (modeForm === "tambah") {
      const kodeAcak = `RGA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const pinBaru = formPin.trim() || generatePin();
      const pesananBaru: Pesanan = {
        id: String(Date.now()),
        kode: kodeAcak,
        penghuni: formPenghuni.trim(),
        telepon: formTelepon.trim() || "-",
        kamar: formKamar.trim() || "-",
        periode: formPeriode.trim() || "-",
        nominal: Number(formNominal) || 0,
        status: formStatus,
        pin: pinBaru,
      };
      setData((prev) => [pesananBaru, ...prev]);
      tampilkanNotif(`Pesanan baru ditambahkan. PIN Login: ${pinBaru}`);
    } else if (modeForm === "edit" && editId) {
      setData((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                penghuni: formPenghuni.trim(),
                telepon: formTelepon.trim() || "-",
                kamar: formKamar.trim() || "-",
                periode: formPeriode.trim() || "-",
                nominal: Number(formNominal) || 0,
                status: formStatus,
                pin: formPin.trim() || item.pin,
              }
            : item
        )
      );
      tampilkanNotif("Data pesanan berhasil diperbarui.");
    }

    tutupForm();
  };

  const toggleVerifikasi = (id: string) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Aktif" } : item
      )
    );
    tampilkanNotif("Pesanan berhasil diverifikasi & diaktifkan.");
  };

  const konfirmasiHapus = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
    setPesananHapus(null);
    if (editId === id) tutupForm();
    tampilkanNotif("Pesanan berhasil dihapus.");
  };

  const handleResetPin = (id: string) => {
    const pinBaru = generatePin();
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pin: pinBaru } : item))
    );
    setPesananPin((prev) => (prev && prev.id === id ? { ...prev, pin: pinBaru } : prev));
    tampilkanNotif(`PIN berhasil diacak ulang: ${pinBaru}`);
  };

  const handleSalinPin = (pin: string) => {
    navigator.clipboard?.writeText(pin);
    setPinTersalin(true);
    setTimeout(() => setPinTersalin(false), 1800);
  };

  const buatLinkWaPin = (item: Pesanan) => {
    const pesan = encodeURIComponent(
      `Halo ${item.penghuni}, berikut akses akun cek pesanan Rakky Griyo Asri:\n\nKode Booking: ${item.kode}\nKamar: ${item.kamar}\nPIN Login: ${item.pin}\n\nSimpan PIN ini baik-baik ya.`
    );
    return `https://wa.me/${formatNomorWa(item.telepon)}?text=${pesan}`;
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <AdminSidebar
        terbuka={sidebarTerbuka}
        onTutup={() => setSidebarTerbuka(false)}
        jumlahVerifikasi={jumlahVerifikasi}
      />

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
              batalkan pesanan.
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
                3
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

          <div className="flex w-fit items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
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
          </div>
        </div>

        {/* DAFTAR KARTU MOBILE (< lg) */}
        <div className="mt-4 space-y-3 lg:hidden">
          {dataTersaring.map((item) => (
            <div
              key={item.id}
              className={`rounded-3xl border bg-[#FAF8F4] p-4 shadow-xs ${
                item.status === "Perlu Verifikasi"
                  ? "border-[#D4A373]/40"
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
                        : "bg-[#D9F2E2] text-[#1C6E4B]"
                    }`}
                  >
                    {item.status === "Perlu Verifikasi" ? "Verifikasi" : "Aktif"}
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
                      onClick={() => toggleVerifikasi(item.id)}
                      className="flex-1 rounded-full bg-[#0D1E2B] py-2 text-xs font-semibold text-white"
                    >
                      Cek Bukti
                    </button>
                    <button
                      type="button"
                      onClick={() => setPesananPin(item)}
                      className="rounded-full bg-[#F8EBD8] px-3.5 py-2 text-xs font-semibold text-[#9A6A2C]"
                    >
                      PIN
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
                    <button
                      type="button"
                      onClick={() => setPesananPin(item)}
                      className="flex-1 rounded-full bg-[#F8EBD8] py-2 text-xs font-semibold text-[#9A6A2C]"
                    >
                      PIN Login
                    </button>
                    <button
                      type="button"
                      onClick={() => bukaFormEdit(item)}
                      className="rounded-full border border-[#0D1E2B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D1E2B]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setPesananHapus(item)}
                      className="rounded-full bg-[#FBEAE8] px-4 py-2 text-xs font-semibold text-[#B33A3A]"
                    >
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* TABEL DESKTOP (lg:) */}
        <section className="mt-5 hidden rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs lg:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-175 text-left text-xs">
              <thead>
                <tr className="bg-[#ECE7DF] text-[11px] font-semibold text-[#0D1E2B]/65">
                  <th className="rounded-l-xl px-4 py-3">Kode &amp; Penghuni</th>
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
                        <button
                          type="button"
                          onClick={() => toggleVerifikasi(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EBD8] px-3 py-1 text-[11px] font-semibold text-[#9A6A2C] hover:bg-[#f2dec0]"
                        >
                          <ReceiptText className="h-3.5 w-3.5" />
                          Verifikasi
                        </button>
                      ) : (
                        <span className="inline-block rounded-full bg-[#D9F2E2] px-3 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                          Aktif
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setPesananPin(item)}
                          title="Lihat PIN Login"
                          aria-label="Lihat PIN Login"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C] hover:bg-[#f2dec0]"
                        >
                          <KeyRound className="h-3.5 w-3.5" />
                        </button>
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
        </section>
      </main>

      {/* MODAL TAMBAH / EDIT */}
      {modeForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={tutupForm}
        >
          <form
            onSubmit={handleSubmitForm}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold">
                {modeForm === "tambah"
                  ? "Catat Pesanan Baru"
                  : "Edit Data Pesanan"}
              </h2>
              <button
                type="button"
                onClick={tutupForm}
                className="rounded-full p-1.5 text-[#0D1E2B]/60 hover:bg-[#ECE7DF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Nama Penghuni
                </label>
                <input
                  type="text"
                  required
                  value={formPenghuni}
                  onChange={(e) => setFormPenghuni(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Nomor Telepon / WA
                </label>
                <input
                  type="text"
                  required
                  value={formTelepon}
                  onChange={(e) => setFormTelepon(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Kamar
                </label>
                <input
                  type="text"
                  required
                  value={formKamar}
                  onChange={(e) => setFormKamar(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Nominal (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={formNominal}
                  onChange={(e) => setFormNominal(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Periode Sewa
                </label>
                <input
                  type="text"
                  required
                  value={formPeriode}
                  onChange={(e) => setFormPeriode(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs outline-none focus:border-[#0D1E2B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#0D1E2B]/75">
                  Status Pesanan
                </label>
                <select
                  value={formStatus}
                  onChange={(e) =>
                    setFormStatus(e.target.value as StatusPesanan)
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3 py-2 text-xs font-medium outline-none focus:border-[#0D1E2B] focus:bg-white"
                >
                  <option value="Perlu Verifikasi">Perlu Verifikasi</option>
                  <option value="Aktif">Aktif</option>
                </select>
              </div>
            </div>

            {/* PIN Login Otomatis */}
            <div className="mt-4 rounded-2xl border border-[#D4A373]/40 bg-[#F8EBD8]/50 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold text-[#9A6A2C]">
                    PIN Login Penyewa (Otomatis Acak)
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-bold tracking-[0.25em] text-[#0D1E2B]">
                    {formPin}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFormPin(generatePin())}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0D1E2B] shadow-xs hover:bg-[#ECE7DF]"
                >
                  <RefreshCw className="h-3 w-3" />
                  Acak PIN
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={tutupForm}
                className="rounded-full bg-[#ECE7DF] px-5 py-2.5 text-xs font-semibold text-[#0D1E2B]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white"
              >
                {modeForm === "tambah" ? "Simpan Pesanan" : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL PIN LOGIN PENYEWA */}
      {pesananPin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setPesananPin(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C]">
              <KeyRound className="h-5 w-5" />
            </div>

            <h3 className="mt-4 font-serif text-lg font-bold">
              PIN Login Penyewa
            </h3>
            <p className="mt-1 text-xs text-[#0D1E2B]/65">
              {pesananPin.penghuni} • {pesananPin.kode}
            </p>

            <div className="mt-4 rounded-2xl bg-[#0D1E2B] p-4 text-white">
              <p className="text-[10px] uppercase tracking-widest text-[#D4A373]">
                PIN Akses Akun
              </p>
              <p className="mt-1 font-mono text-3xl font-bold tracking-[0.3em]">
                {pesananPin.pin}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSalinPin(pesananPin.pin)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ECE7DF] py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#DDD5C8]"
              >
                <Copy className="h-3.5 w-3.5" />
                {pinTersalin ? "Tersalin!" : "Salin PIN"}
              </button>
              <button
                type="button"
                onClick={() => handleResetPin(pesananPin.id)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F8EBD8] py-2.5 text-xs font-semibold text-[#9A6A2C] hover:bg-[#f2dec0]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Acak Ulang
              </button>
            </div>

            <a
              href={buatLinkWaPin(pesananPin)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E6F4E] py-2.5 text-xs font-semibold text-white transition hover:bg-[#24593E]"
            >
              <MessageCircle className="h-4 w-4" />
              Kirim PIN via WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setPesananPin(null)}
              className="mt-3 text-xs font-semibold text-[#0D1E2B]/60 hover:text-[#0D1E2B]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS */}
      {pesananHapus && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setPesananHapus(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A]">
              <Trash2 className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-lg font-bold">
              Hapus Pesanan?
            </h3>
            <p className="mt-1.5 text-xs text-[#0D1E2B]/65">
              Yakin ingin menghapus pesanan atas nama{" "}
              <span className="font-semibold text-[#0D1E2B]">
                {pesananHapus.penghuni}
              </span>{" "}
              ({pesananHapus.kode})?
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPesananHapus(null)}
                className="rounded-full bg-[#ECE7DF] py-2.5 text-xs font-semibold text-[#0D1E2B]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => konfirmasiHapus(pesananHapus.id)}
                className="rounded-full bg-[#B33A3A] py-2.5 text-xs font-semibold text-white"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}