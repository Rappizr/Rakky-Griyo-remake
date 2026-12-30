"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AdminLoginHero } from "@/components/admin/login/AdminLoginHero";
import { AdminLoginForm } from "@/components/admin/login/AdminLoginForm";

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Jika admin sudah login, langsung arahkan ke dashboard
  useEffect(() => {
    const cekSesi = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        router.replace("/admin");
      }
    };
    cekSesi();
  }, [router]);

  const handleLogin = async (email: string, password: string) => {
    setError("");

    if (!email || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }

    setLoading(true);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError("Email atau kata sandi salah.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan saat mencoba masuk. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC]">
      {/* ==================== TAMPILAN DESKTOP ==================== */}
      <div className="hidden min-h-screen lg:grid lg:grid-cols-12">
        <AdminLoginHero />

        <div className="flex items-center justify-center bg-[#F5F2EC] p-10 lg:col-span-7">
          <div className="w-full max-w-md rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-8 shadow-sm sm:p-10">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0D1E2B]/65 transition hover:text-[#0D1E2B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Website Publik
            </Link>

            <h2 className="mt-4 font-serif text-2xl font-bold text-[#0D1E2B]">
              Masuk Portal Pemilik
            </h2>
            <p className="mt-1 text-xs text-[#0D1E2B]/60">
              Gunakan akun pengelola Rakky Griyo Asri Anda.
            </p>

            <div className="mt-6">
              <AdminLoginForm
                idPrefix="desktop"
                loading={loading}
                error={error}
                onSubmit={(email, password) => handleLogin(email, password)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== TAMPILAN MOBILE ==================== */}
      <div className="flex min-h-screen flex-col justify-between bg-[#F5F2EC] px-5 py-6 lg:hidden">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[#0D1E2B]/75"
        >
          <ArrowLeft className="h-4 w-4" />
          Website Publik
        </Link>

        <div className="my-auto w-full py-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-xs">
              <img
                src="/images/hero/Logo-Utama.png"
                alt="Logo Rakky Griyo Asri"
                className="h-full w-full scale-110 object-cover"
              />
            </div>
            <h1 className="mt-4 font-serif text-2xl font-bold text-[#0D1E2B]">
              Portal Pemilik
            </h1>
            <p className="mt-1 text-xs text-[#0D1E2B]/60">
              Rakky Griyo Asri — Kost &amp; Residence
            </p>
          </div>

          <div className="mt-6 rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
            <AdminLoginForm
              idPrefix="mobile"
              loading={loading}
              error={error}
              onSubmit={(email, password) => handleLogin(email, password)}
            />
          </div>
        </div>

        <p className="text-center text-[11px] text-[#0D1E2B]/45">
          Sistem Manajemen Properti Tunggal
        </p>
      </div>
    </div>
  );
}