"use client";

import { useState } from "react";
import { KeyRound, Copy, RefreshCw, MessageCircle } from "lucide-react";
import { Pesanan, formatNomorWa } from "./types";

interface ModalPinPesananProps {
  pesanan: Pesanan;
  onResetPin: (id: string) => void;
  onTutup: () => void;
}

export function ModalPinPesanan({
  pesanan,
  onResetPin,
  onTutup,
}: ModalPinPesananProps) {
  const [pinTersalin, setPinTersalin] = useState(false);

  const handleSalinPin = () => {
    navigator.clipboard?.writeText(pesanan.pin);
    setPinTersalin(true);
    setTimeout(() => setPinTersalin(false), 1800);
  };

  const linkWaPin = `https://wa.me/${formatNomorWa(pesanan.telepon)}?text=${encodeURIComponent(
    `Halo ${pesanan.penghuni}, berikut akses akun cek pesanan Rakky Griyo Asri:\n\nKode Booking: ${pesanan.kode}\nKamar: ${pesanan.kamar}\nPIN Login: ${pesanan.pin}\n\nSimpan PIN ini baik-baik ya.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onTutup}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 text-center shadow-2xl"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8EBD8] text-[#9A6A2C]">
          <KeyRound className="h-5 w-5" />
        </div>

        <h3 className="mt-4 font-serif text-lg font-bold">PIN Login Penyewa</h3>
        <p className="mt-1 text-xs text-[#0D1E2B]/65">
          {pesanan.penghuni} • {pesanan.kode}
        </p>

        <div className="mt-4 rounded-2xl bg-[#0D1E2B] p-4 text-white">
          <p className="text-[10px] uppercase tracking-widest text-[#D4A373]">
            PIN Akses Akun
          </p>
          <p className="mt-1 font-mono text-3xl font-bold tracking-[0.3em]">
            {pesanan.pin}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleSalinPin}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#ECE7DF] py-2.5 text-xs font-semibold text-[#0D1E2B] hover:bg-[#DDD5C8]"
          >
            <Copy className="h-3.5 w-3.5" />
            {pinTersalin ? "Tersalin!" : "Salin PIN"}
          </button>
          <button
            type="button"
            onClick={() => onResetPin(pesanan.id)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F8EBD8] py-2.5 text-xs font-semibold text-[#9A6A2C] hover:bg-[#f2dec0]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Acak Ulang
          </button>
        </div>

        <a
          href={linkWaPin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E6F4E] py-2.5 text-xs font-semibold text-white transition hover:bg-[#24593E]"
        >
          <MessageCircle className="h-4 w-4" />
          Kirim PIN via WhatsApp
        </a>

        <button
          type="button"
          onClick={onTutup}
          className="mt-3 text-xs font-semibold text-[#0D1E2B]/60 hover:text-[#0D1E2B]"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}