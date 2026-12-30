"use client";

import { Search } from "lucide-react";

interface CekPesananFormProps {
  inputKode: string;
  loading: boolean;
  onChangeKode: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function CekPesananForm({
  inputKode,
  loading,
  onChangeKode,
  onSubmit,
}: CekPesananFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-xl items-center gap-2 rounded-full border border-slate-200 bg-white p-1.5 shadow-xs"
    >
      <Search className="ml-3 hidden h-4 w-4 shrink-0 text-slate-400 md:block" />
      <input
        type="text"
        value={inputKode}
        onChange={(e) => onChangeKode(e.target.value)}
        placeholder="Masukkan kode booking Anda"
        className="w-full min-w-0 bg-transparent px-3 py-2 text-sm font-medium text-[#0D1E2B] outline-none placeholder:font-normal placeholder:text-slate-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="shrink-0 whitespace-nowrap rounded-full bg-[#0D1E2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1a3346] disabled:opacity-60"
      >
        {loading ? "Mencari..." : "Cek Status"}
      </button>
    </form>
  );
}