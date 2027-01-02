"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { LoginPenghuniBanner } from "@/components/penghuni/login/LoginPenghuniBanner";
import { LoginPenghuniForm } from "@/components/penghuni/login/LoginPenghuniForm";

function formatNomorWa(telepon: string) {
  const digits = telepon.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export default function LoginPenghuniPage() {
  const [whatsappPemilik, setWhatsappPemilik] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Jika sudah ada sesi login, langsung arahkan ke dashboard penghuni
  useEffect(() => {
    const rawSession =
      localStorage.getItem("penghuni_session") ||
      sessionStorage.getItem("penghuni_session");
    if (rawSession) {
      window.location.href = "/penghuni";
    }
  }, []);

  // Ambil nomor WhatsApp pemilik dari tabel `pengaturan`
  useEffect(() => {
    const fetchPengaturan = async () => {
      const { data } = await supabase
        .from("pengaturan")
        .select("whatsapp")
        .limit(1)
        .maybeSingle();

      if (data?.whatsapp) {
        setWhatsappPemilik(formatNomorWa(data.whatsapp));
      }
    };
    fetchPengaturan();
  }, []);

  const handleLogin = async (
    identifier: string,
    pin: string,
    ingatSaya: boolean
  ) => {
    setError("");

    const idBersih = identifier.trim().replace(/[(),]/g, "");
    const kodeUpper = idBersih.toUpperCase();
    const emailLower = idBersih.toLowerCase();
    const pinBersih = pin.trim();

    if (!idBersih) {
      setError("Masukkan Nomor WhatsApp, Kode Booking, atau Email Anda.");
      return;
    }

    if (pinBersih.length !== 6) {
      setError("PIN Akses harus terdiri dari 6 digit angka.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: queryError } = await supabase
        .from("pesanan")
        .select(
          "id, kode, penghuni, telepon, email, nama_kamar, status, pin_login"
        )
        .or(
          `telepon.eq.${idBersih},kode.eq.${kodeUpper},email.ilike.${emailLower}`
        )
        .eq("pin_login", pinBersih)
        .maybeSingle();

      if (queryError) {
        setError("Gagal terhubung ke server. Coba lagi.");
        return;
      }

      if (!data) {
        setError(
          "No. WhatsApp / Kode Booking / Email atau PIN tidak ditemukan."
        );
        return;
      }

      // Bersihkan sesi lama sebelum menyimpan sesi baru
      localStorage.removeItem("penghuni_session");
      sessionStorage.removeItem("penghuni_session");

      const storage = ingatSaya ? localStorage : sessionStorage;
      storage.setItem(
        "penghuni_session",
        JSON.stringify({
          id: data.id,
          kode: data.kode,
          penghuni: data.penghuni,
        })
      );

      // Set cookie agar middleware mengizinkan akses ke /penghuni
      const maxAge = ingatSaya ? "; max-age=2592000" : "";
      document.cookie = `rga_penghuni_session=${encodeURIComponent(
        data.id
      )}; path=/${maxAge}; SameSite=Lax`;

      window.location.href = "/penghuni";
    } catch {
      setError("Terjadi kesalahan saat masuk.");
    } finally {
      setLoading(false);
    }
  };

  const linkLupaPin = whatsappPemilik
    ? `https://wa.me/${whatsappPemilik}?text=${encodeURIComponent(
        "Halo pemilik Rakky Griyo Asri, saya lupa PIN Login akun penghuni saya. Mohon bantuannya untuk reset PIN."
      )}`
    : "";

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#0D1E2B]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* Banner Kiri / Atas */}
        <LoginPenghuniBanner fotoBanner="/images/hero/loginpeng.png" />

        {/* Kolom Kanan: Form Login */}
        <div className="flex flex-1 flex-col justify-between px-5 py-7 sm:px-8 lg:col-span-6 lg:justify-center lg:px-14">
          <div className="mx-auto w-full max-w-md lg:rounded-3xl lg:border lg:border-[#0D1E2B]/8 lg:bg-[#FAF8F4] lg:p-8 lg:shadow-sm">
            <Link
              href="/"
              className="hidden items-center gap-1.5 text-xs font-medium text-[#0D1E2B]/65 transition hover:text-[#0D1E2B] lg:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Beranda
            </Link>

            <h2 className="font-serif text-2xl font-bold tracking-tight lg:mt-5 lg:text-3xl">
              Masuk Akun Penghuni
            </h2>
            <p className="mt-1.5 text-xs text-[#0D1E2B]/65">
              Gunakan No. WhatsApp, Kode Booking, atau Email terdaftar Anda.
            </p>

            <LoginPenghuniForm
              loading={loading}
              error={error}
              linkLupaPin={linkLupaPin}
              onSubmit={handleLogin}
            />

            {/* Footer Cek Pesanan (Desktop) */}
            <div className="mt-6 hidden items-center justify-between border-t border-[#0D1E2B]/8 pt-4 text-xs lg:flex">
              <span className="text-[#0D1E2B]/60">
                Hanya ingin cek status booking baru?
              </span>
              <Link
                href="/cek-pesanan"
                className="inline-flex items-center gap-1 font-semibold text-[#0D1E2B] hover:underline"
              >
                Cek Pesanan
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Footer Cek Pesanan (Mobile) */}
          <div className="mt-8 border-t border-[#0D1E2B]/10 pt-5 text-center text-xs lg:hidden">
            <p className="text-[#0D1E2B]/60">
              Belum check-in atau mau cek status booking?
            </p>
            <Link
              href="/cek-pesanan"
              className="mt-1 inline-flex items-center gap-1 font-bold text-[#0D1E2B]"
            >
              Cek Pesanan Tanpa Login
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}