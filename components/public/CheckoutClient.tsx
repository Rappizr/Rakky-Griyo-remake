"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  KamarCheckout,
  MetodePembayaran,
  PengaturanBayar,
  formatRupiah,
  formatTanggalIndo,
  generateKodeBooking,
} from "./checkout/types";
import { CheckoutSuccess } from "./checkout/CheckoutSuccess";
import { CheckoutFormDataDiri } from "./checkout/CheckoutFormDataDiri";
import { CheckoutPembayaran } from "./checkout/CheckoutPembayaran";
import { CheckoutSummary } from "./checkout/CheckoutSummary";

export function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const unitParam = searchParams.get("unit") || "";
  const durasiBulan = Math.max(1, Number(searchParams.get("durasi") || 1));
  const tanggalMulai =
    searchParams.get("mulai") || new Date().toISOString().split("T")[0];

  // Key unik per kamar agar draft tidak tertukar jika ganti unit
  const draftKey = `rga-checkout-draft-${unitParam || "default"}`;

  const [kamar, setKamar] = useState<KamarCheckout | null>(null);
  const [pengaturan, setPengaturan] = useState<PengaturanBayar>({
    namaBank: "",
    noRekening: "",
    atasNama: "",
    catatanTransfer: "",
  });

  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [statusPenghuni, setStatusPenghuni] = useState("Karyawan");

  const [fileKtp, setFileKtp] = useState<File | null>(null);
  const [fileBukti, setFileBukti] = useState<File | null>(null);
  const [metode, setMetode] = useState<MetodePembayaran>("transfer");

  const [draftLoaded, setDraftLoaded] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [errorSubmit, setErrorSubmit] = useState("");
  const [hasilBooking, setHasilBooking] = useState<{
    kode: string;
    pin: string;
  } | null>(null);

  // 1. Pulihkan draft dari sessionStorage saat halaman pertama kali dibuka/refresh
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(draftKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.nama) setNama(String(parsed.nama));
        if (parsed.whatsapp) setWhatsapp(String(parsed.whatsapp));
        if (parsed.email) setEmail(String(parsed.email));
        if (parsed.statusPenghuni)
          setStatusPenghuni(String(parsed.statusPenghuni));
        if (
          parsed.metode === "transfer" ||
          parsed.metode === "qris" ||
          parsed.metode === "cash"
        ) {
          setMetode(parsed.metode);
        }
      }
    } catch {
      // Abaikan jika JSON rusak atau storage diblokir
    } finally {
      setDraftLoaded(true);
    }
  }, [draftKey]);

  // 2. Simpan otomatis ke sessionStorage setiap kali input berubah
  useEffect(() => {
    if (!draftLoaded || hasilBooking) return;
    try {
      sessionStorage.setItem(
        draftKey,
        JSON.stringify({
          nama,
          whatsapp,
          email,
          statusPenghuni,
          metode,
        })
      );
    } catch {
      // Abaikan jika storage penuh atau diblokir
    }
  }, [
    draftLoaded,
    draftKey,
    hasilBooking,
    nama,
    whatsapp,
    email,
    statusPenghuni,
    metode,
  ]);

  useEffect(() => {
    const fetchData = async () => {
      const selectKamar =
        "id, nama, info, harga, deposit, status, diskon_3_bulan, diskon_6_bulan, diskon_12_bulan, foto";

      const [{ data: dataKamar }, { data: dataPengaturan }] = await Promise.all([
        unitParam
          ? supabase
              .from("kamar")
              .select(selectKamar)
              .eq("id", unitParam)
              .maybeSingle()
          : supabase.from("kamar").select(selectKamar).limit(1).maybeSingle(),
        supabase
          .from("pengaturan")
          .select("nama_bank, no_rekening, atas_nama, catatan_transfer")
          .limit(1)
          .maybeSingle(),
      ]);

      if (dataKamar) {
        setKamar({
          id: String(dataKamar.id),
          nama: dataKamar.nama || "-",
          info: dataKamar.info || "-",
          harga: Number(dataKamar.harga) || 0,
          deposit: Number(dataKamar.deposit) || 0,
          status: dataKamar.status || "Tersedia",
          diskon_3_bulan: Number(dataKamar.diskon_3_bulan) || 0,
          diskon_6_bulan: Number(dataKamar.diskon_6_bulan) || 0,
          diskon_12_bulan: Number(dataKamar.diskon_12_bulan) || 0,
          foto: dataKamar.foto || "",
        });
      }

      if (dataPengaturan) {
        setPengaturan({
          namaBank: dataPengaturan.nama_bank || "",
          noRekening: dataPengaturan.no_rekening || "",
          atasNama: dataPengaturan.atas_nama || "",
          catatanTransfer: dataPengaturan.catatan_transfer || "",
        });
      }
    };
    fetchData();
  }, [unitParam]);

  const kamarSudahTerisi =
    Boolean(kamar?.status) && kamar?.status?.toLowerCase() !== "tersedia";

  const kalkulasi = useMemo(() => {
    const hargaBulanan = kamar?.harga ?? 0;
    const depositKamar = kamar?.deposit ?? 0;

    const d3 = kamar?.diskon_3_bulan ?? 0;
    const d6 = kamar?.diskon_6_bulan ?? 0;
    const d12 = kamar?.diskon_12_bulan ?? 0;

    // Logika Diskon Berjenjang (sama persis dengan RoomDetailClient.tsx)
    const efektif3 = d3;
    const efektif6 = d6 > 0 ? d6 : efektif3;
    const efektif12 = d12 > 0 ? d12 : efektif6;

    const diskonPersen =
      durasiBulan === 3
        ? efektif3
        : durasiBulan === 6
        ? efektif6
        : durasiBulan === 12
        ? efektif12
        : 0;

    const subtotalNormal = hargaBulanan * durasiBulan;
    const potongan = Math.round((subtotalNormal * diskonPersen) / 100);
    const biayaSewa = subtotalNormal - potongan;
    const total = biayaSewa + depositKamar;

    const d = new Date(`${tanggalMulai}T00:00:00`);
    let checkout = "-";
    if (!Number.isNaN(d.getTime())) {
      d.setMonth(d.getMonth() + durasiBulan);
      checkout = formatTanggalIndo(d.toISOString().split("T")[0]);
    }
    return {
      checkIn: formatTanggalIndo(tanggalMulai),
      checkout,
      biayaSewa,
      potongan,
      diskonPersen,
      depositKamar,
      total,
    };
  }, [kamar, durasiBulan, tanggalMulai]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorSubmit("");

    if (kamarSudahTerisi) {
      setErrorSubmit(
        "Maaf, kamar ini sudah ditempati dan tidak bisa dipesan lagi."
      );
      return;
    }

    if (!email.trim()) {
      setErrorSubmit("Email wajib diisi.");
      return;
    }

    setLoadingSubmit(true);

    const kodeBaru = generateKodeBooking();
    const periode = `${kalkulasi.checkIn} – ${kalkulasi.checkout}`;
    let buktiPath: string | null = null;

    try {
      // Upload foto KTP ke bucket private 'ktp-penghuni' jika ada
      if (fileKtp) {
        const ext = fileKtp.name.split(".").pop() || "jpg";
        const fileName = `ktp-${kodeBaru}-${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("ktp-penghuni")
          .upload(fileName, fileKtp, {
            contentType: fileKtp.type,
            upsert: false,
          });

        if (uploadError) {
          console.error("Error upload KTP:", uploadError);
          setErrorSubmit(
            "Gagal mengunggah foto KTP. Pastikan ukuran maks. 2MB."
          );
          return;
        }
      }

      // Upload bukti pembayaran ke bucket private 'bukti-pembayaran' jika ada (selain cash)
      if (metode !== "cash" && fileBukti) {
        const ext = fileBukti.name.split(".").pop() || "jpg";
        const fileName = `bukti-${kodeBaru}-${Date.now()}.${ext}`;
        const { error: uploadBuktiError } = await supabase.storage
          .from("bukti-pembayaran")
          .upload(fileName, fileBukti, {
            contentType: fileBukti.type,
            upsert: false,
          });

        if (uploadBuktiError) {
          console.error("Error upload bukti pembayaran:", uploadBuktiError);
          setErrorSubmit(
            "Gagal mengunggah bukti pembayaran. Pastikan ukuran maks. 5MB."
          );
          return;
        }

        buktiPath = fileName;
      }

      const { error } = await supabase.from("pesanan").insert({
        kode: kodeBaru,
        penghuni: nama.trim(),
        telepon: whatsapp.trim(),
        email: email.trim(),
        kamar_id: kamar?.id || null,
        nama_kamar: kamar?.nama || unitParam || "-",
        periode,
        nominal: kalkulasi.total,
        deposit: kalkulasi.depositKamar,
        status: "Perlu Verifikasi",
        pin_login: null,
        metode_pembayaran: metode,
        bukti_url: buktiPath,
      });

      if (error) {
        console.error("Error insert pesanan:", {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        });
        setErrorSubmit(
          error.message || "Gagal menyimpan pesanan. Silakan coba lagi."
        );
        return;
      }

      // Hapus draft & simpan kode booking terakhir agar otomatis muncul di Cek Pesanan
      try {
        sessionStorage.removeItem(draftKey);
        localStorage.setItem("rga-last-booking-code", kodeBaru);
      } catch {
        // abaikan
      }

      setHasilBooking({ kode: kodeBaru, pin: "" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setErrorSubmit("Terjadi kesalahan saat mengirim pengajuan sewa.");
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (hasilBooking) {
    return (
      <CheckoutSuccess
        kodeBooking={hasilBooking.kode}
        namaKamar={kamar?.nama || unitParam || "Unit Kamar"}
        namaPenyewa={nama}
        total={kalkulasi.total}
        pin={hasilBooking.pin}
      />
    );
  }

  const totalNormal = kalkulasi.total + kalkulasi.potongan;

  return (
    <div className="min-h-screen bg-[#F5F2EC] pb-28 md:pb-16">
      {/* Header Stepper Desktop */}
      <div className="hidden border-b border-[#0D1E2B]/8 bg-white/70 backdrop-blur-md md:block">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#0D1E2B]/80 transition hover:text-[#0D1E2B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </button>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0D1E2B] text-[11px] font-bold text-white">
                1
              </span>
              <span className="font-semibold text-[#0D1E2B]">Data Penyewa</span>
            </div>
            <span className="h-px w-8 bg-[#0D1E2B]/30" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C89B6E] text-[11px] font-bold text-white">
                2
              </span>
              <span className="font-semibold text-[#0D1E2B]">
                Metode Pembayaran
              </span>
            </div>
            <span className="h-px w-8 bg-[#0D1E2B]/15" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAE5DC] text-[11px] font-bold text-[#0D1E2B]/60">
                3
              </span>
              <span className="text-[#0D1E2B]/60">Selesai</span>
            </div>
          </div>

          <Link href="/" className="flex items-center gap-2">
            <img
              src="/images/hero/Logo-Utama.png"
              alt="Rakky Griyo Asri"
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="font-serif text-sm font-bold text-[#0D1E2B]">
              Rakky Griyo Asri
            </span>
          </Link>
        </div>
      </div>

      {/* Header Mobile */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#0D1E2B]/8 bg-[#F5F2EC]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1E2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ajukan Sewa
        </button>
        <span className="text-xs font-medium text-[#9A6A2C]">
          Langkah 2 dari 3
        </span>
      </div>

      <form
        id="checkout-form"
        onSubmit={handleSubmit}
        className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 md:pt-8"
      >
        {/* Ringkasan Mini Mobile */}
        <div className="mb-4 flex items-center gap-3.5 rounded-2xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-3 md:hidden">
          {kamar?.foto ? (
            <img
              src={kamar.foto}
              alt={kamar.nama}
              className="h-16 w-16 shrink-0 rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#EAE5DC] text-[10px] text-[#0D1E2B]/50">
              No Foto
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#9A6A2C]">
              {kamar?.info || "-"} • {durasiBulan} Bulan
            </p>
            <p className="truncate text-sm font-bold text-[#0D1E2B]">
              {kamar?.nama || "Pilih Kamar"}
            </p>
            <p className="text-[11px] text-[#0D1E2B]/65">
              {kalkulasi.checkIn} – {kalkulasi.checkout}
            </p>
          </div>
        </div>

        {kamarSudahTerisi && (
          <div className="mb-4 rounded-2xl border border-[#B33A3A]/20 bg-[#FBEAE8] px-4 py-3 text-xs font-semibold text-[#B33A3A]">
            Maaf, kamar <strong>{kamar?.nama}</strong> sudah ditempati dan tidak
            bisa di-checkout lagi. Silakan pilih unit lain yang masih tersedia.
          </div>
        )}

        {errorSubmit && (
          <div className="mb-4 rounded-2xl bg-[#FBEAE8] px-4 py-3 text-xs font-medium text-[#B33A3A]">
            {errorSubmit}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">
          <div className="space-y-5 lg:col-span-7">
            <CheckoutFormDataDiri
              nama={nama}
              whatsapp={whatsapp}
              email={email}
              statusPenghuni={statusPenghuni}
              fileKtp={fileKtp}
              onChangeNama={setNama}
              onChangeWhatsapp={setWhatsapp}
              onChangeEmail={setEmail}
              onChangeStatusPenghuni={setStatusPenghuni}
              onChangeFileKtp={setFileKtp}
            />

            <CheckoutPembayaran
              metode={metode}
              pengaturan={pengaturan}
              fileBukti={fileBukti}
              onChangeMetode={setMetode}
              onChangeFileBukti={setFileBukti}
            />
          </div>

          <CheckoutSummary
            kamar={kamar}
            durasiBulan={durasiBulan}
            checkIn={kalkulasi.checkIn}
            checkout={kalkulasi.checkout}
            biayaSewa={kalkulasi.biayaSewa}
            potongan={kalkulasi.potongan}
            diskonPersen={kalkulasi.diskonPersen}
            depositKamar={kalkulasi.depositKamar}
            total={kalkulasi.total}
            loadingSubmit={loadingSubmit || kamarSudahTerisi}
          />
        </div>
      </form>

      {/* Sticky Bottom Bar Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-[#0D1E2B]/10 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="text-[10px] text-[#0D1E2B]/60">Total Bayar</p>
          <div className="flex flex-wrap items-baseline gap-1.5">
            {kalkulasi.potongan > 0 && (
              <span className="text-[11px] text-[#0D1E2B]/45 line-through">
                {formatRupiah(totalNormal)}
              </span>
            )}
            <p className="font-serif text-lg font-bold leading-tight text-[#0D1E2B]">
              {formatRupiah(kalkulasi.total)}
            </p>
          </div>
        </div>
        <button
          type="submit"
          form="checkout-form"
          disabled={loadingSubmit || kamarSudahTerisi}
          className="shrink-0 rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {kamarSudahTerisi
            ? "Sudah Terisi"
            : loadingSubmit
            ? "Menyimpan..."
            : "Konfirmasi Sewa"}
        </button>
      </div>
    </div>
  );
}