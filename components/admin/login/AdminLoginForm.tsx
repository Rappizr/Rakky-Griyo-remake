"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface AdminLoginFormProps {
  idPrefix: "desktop" | "mobile";
  loading: boolean;
  error: string;
  onSubmit: (email: string, password: string, remember: boolean) => void;
}

export function AdminLoginForm({
  idPrefix,
  loading,
  error,
  onSubmit,
}: AdminLoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(email.trim(), password, remember);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor={`email-${idPrefix}`}
          className="block text-[11px] font-semibold text-[#0D1E2B]"
        >
          Email atau Username
        </label>
        <input
          id={`email-${idPrefix}`}
          type="text"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Masukkan email pemilik"
          className="mt-1.5 w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor={`password-${idPrefix}`}
          className="block text-[11px] font-semibold text-[#0D1E2B]"
        >
          Kata Sandi
        </label>
        <div className="relative mt-1.5">
          <input
            id={`password-${idPrefix}`}
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan kata sandi"
            className="w-full rounded-xl border border-[#0D1E2B]/15 bg-[#F3EFE8] px-3.5 py-2.5 pr-10 text-sm text-[#0D1E2B] outline-none focus:border-[#0D1E2B] focus:bg-white"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0D1E2B]/50 hover:text-[#0D1E2B]"
            aria-label="Tampilkan kata sandi"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {idPrefix === "desktop" && (
        <div className="flex items-center justify-between text-[11px]">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[#0D1E2B]/75">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-[#0D1E2B]/25 accent-[#0D1E2B]"
            />
            Ingat perangkat ini
          </label>
          <button
            type="button"
            onClick={() =>
              alert("Hubungi administrator untuk reset kata sandi.")
            }
            className="font-medium text-[#9A6A2C] hover:underline"
          >
            Lupa kata sandi?
          </button>
        </div>
      )}

      {error && (
        <p className="rounded-xl bg-[#FBEAE8] px-3 py-2 text-[11px] font-medium text-[#B33A3A]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 w-full rounded-full bg-[#0D1E2B] py-3 text-xs font-semibold text-white transition hover:bg-[#193042] disabled:opacity-60"
      >
        {loading ? "Memproses..." : "Masuk ke Dashboard"}
      </button>
    </form>
  );
}