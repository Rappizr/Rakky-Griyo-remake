"use client";

import { Trash2 } from "lucide-react";
import { Pesanan } from "./types";

interface ModalHapusPesananProps {
  pesanan: Pesanan;
  onBatal: () => void;
  onKonfirmasi: (id: string) => void;
}

export function ModalHapusPesanan({
  pesanan,
  onBatal,
  onKonfirmasi,
}: ModalHapusPesananProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onBatal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border border-[#0D1E2B]/12 bg-[#FAF8F4] p-6 text-center shadow-2xl"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FBEAE8] text-[#B33A3A]">
          <Trash2 className="h-5 w-5" />
        </div>
        <h3 className="mt-4 font-serif text-lg font-bold">Hapus Pesanan?</h3>
        <p className="mt-1.5 text-xs text-[#0D1E2B]/65">
          Yakin ingin menghapus pesanan atas nama{" "}
          <span className="font-semibold text-[#0D1E2B]">
            {pesanan.penghuni}
          </span>{" "}
          ({pesanan.kode})?
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onBatal}
            className="rounded-full bg-[#ECE7DF] py-2.5 text-xs font-semibold text-[#0D1E2B]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => onKonfirmasi(pesanan.id)}
            className="rounded-full bg-[#B33A3A] py-2.5 text-xs font-semibold text-white"
          >
            Ya, Hapus
          </button>
        </div>
      </div>
    </div>
  );
}