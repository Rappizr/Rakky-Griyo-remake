"use client";

import { useState } from "react";
import { Eye, EyeOff, Check, AlertCircle } from "lucide-react";

interface LoginPenghuniFormProps {
  loading: boolean;
  error: string;
  linkLupaPin: string;
  onSubmit: (identifier: string, pin: string, ingatSaya: boolean) => void;
}

export function LoginPenghuniForm({
  loading,
  error,
  linkLupaPin,
  onSubmit,
}: LoginPenghuniFormProps) {
  const [identifier, setIdentifier] = useState("");
  const [pin, setPin] = useState("");
  const [lihatPin, setLihatPin] = useState(false);
  const [ingatSaya, setIngatSaya] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(identifier.trim(), pin.trim(), ingatSaya);
  };

  return (
    <>
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#FBEAE8] px-3.5 py-2.5 text-xs font-medium text-[#B33A3A]">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {/* Input No. WA / Kode Booking / Email */}
        <div>
          <label className="block text-[11px] font-semibold text-[#0D1E2B]">
            No. WhatsApp / Kode Booking / Email
          </label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Masukkan No. WA, Kode Booking, atau Email"
            className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-3 text-sm outline-none transition focus:border-[#0D1E2B] focus:bg-white"
          />
        </div>

        {/* Input PIN 6 Digit */}
        <div>
          <label className="block text-[11px] font-semibold text-[#0D1E2B]">
            PIN Akses / Kata Sandi
          </label>
          <div className="relative mt-1.5">
            <input
              type={lihatPin ? "text" : "password"}
              inputMode="numeric"
              maxLength={6}
              value={pin}
              onChange={(e) =>
                setPin(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Masukkan 6 digit PIN"
              className="w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] py-3 pl-3.5 pr-11 font-mono text-sm tracking-widest outline-none transition focus:border-[#0D1E2B] focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setLihatPin((prev) => !prev)}
              aria-label={lihatPin ? "Sembunyikan PIN" : "Lihat PIN"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0D1E2B]/55 hover:text-[#0D1E2B]"
            >
              {lihatPin ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Checkbox Ingat Saya & Lupa PIN */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <button
            type="button"
            onClick={() => setIngatSaya((prev) => !prev)}
            className="inline-flex items-center gap-2 font-medium text-[#0D1E2B]/80"
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border transition ${
                ingatSaya
                  ? "border-[#0D1E2B] bg-[#0D1E2B] text-white"
                  : "border-[#0D1E2B]/30 bg-white"
              }`}
            >
              {ingatSaya && <Check className="h-2.5 w-2.5" />}
            </span>
            <span className="lg:hidden">Ingat saya</span>
            <span className="hidden lg:inline">Ingat perangkat ini</span>
          </button>

          {linkLupaPin && (
            <a
              href={linkLupaPin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9A6A2C] hover:underline"
            >
              <span className="lg:hidden">Lupa PIN?</span>
              <span className="hidden lg:inline">Lupa PIN? Chat Pemilik</span>
            </a>
          )}
        </div>

        {/* Tombol Submit */}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-full bg-[#0D1E2B] py-3.5 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Dashboard Penghuni"}
        </button>
      </form>
    </>
  );
}