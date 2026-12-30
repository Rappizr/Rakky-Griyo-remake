"use client";

import Link from "next/link";
import { Building2, DoorOpen } from "lucide-react";
import { StatistikDashboard, formatRupiah } from "./types";

interface DashboardStatsProps {
  stats: StatistikDashboard;
  variant: "mobile" | "desktop";
}

export function DashboardStats({ stats, variant }: DashboardStatsProps) {
  const persenHunian =
    stats.totalKamar > 0
      ? Number(((stats.kamarTerisi / stats.totalKamar) * 100).toFixed(1))
      : 0;

  if (variant === "mobile") {
    return (
      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs">
          <p className="text-[11px] text-[#0D1E2B]/65">Total Kamar</p>
          <p className="mt-1 font-serif text-2xl font-bold">
            {stats.totalKamar}
          </p>
        </div>

        <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs">
          <p className="text-[11px] text-[#0D1E2B]/65">Hunian</p>
          <p className="mt-1 font-serif text-2xl font-bold text-[#2E6F4E]">
            {persenHunian}%
          </p>
        </div>

        <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs">
          <p className="text-[11px] text-[#0D1E2B]/65">Kamar Kosong</p>
          <p className="mt-1 font-serif text-2xl font-bold">
            {stats.kamarKosong} Unit
          </p>
        </div>

        <div className="rounded-3xl bg-[#0D1E2B] p-4 text-white shadow-sm">
          <p className="text-[11px] text-[#D4A373]">Pendapatan</p>
          <p className="mt-1 font-serif text-lg font-bold">
            {formatRupiah(stats.pendapatanBulanIni)}
          </p>
        </div>
      </section>
    );
  }

  const keliling = 2 * Math.PI * 26;

  return (
    <section className="mt-6 grid grid-cols-4 gap-4">
      <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
        <div className="flex items-center justify-between text-xs text-[#0D1E2B]/60">
          <span>Total Kamar</span>
          <Building2 className="h-4.5 w-4.5 text-[#0D1E2B]" />
        </div>
        <p className="mt-3 font-serif text-3xl font-bold">{stats.totalKamar}</p>
        <p className="mt-2 text-[11px] text-[#0D1E2B]/55">
          Data tersinkron dengan database
        </p>
      </div>

      <div className="flex items-center justify-between rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
        <div>
          <p className="text-xs text-[#0D1E2B]/60">Tingkat Hunian</p>
          <p className="mt-3 font-serif text-3xl font-bold">{persenHunian}%</p>
          <p className="mt-2 text-[11px] font-medium text-[#2E6F4E]">
            {stats.kamarTerisi} dari {stats.totalKamar} terisi
          </p>
        </div>
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="#EAE5DC"
            strokeWidth="6"
          />
          <circle
            cx="32"
            cy="32"
            r="26"
            fill="none"
            stroke="#2E6F4E"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${keliling * (persenHunian / 100)} ${keliling}`}
          />
        </svg>
      </div>

      <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-5 shadow-xs">
        <div className="flex items-center justify-between text-xs text-[#0D1E2B]/60">
          <span>Kamar Kosong</span>
          <DoorOpen className="h-4.5 w-4.5 text-[#2E6F4E]" />
        </div>
        <p className="mt-3 font-serif text-3xl font-bold">
          {stats.kamarKosong}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[11px] text-[#0D1E2B]/55">Unit tersedia</span>
          <Link
            href="/admin/kamar"
            className="rounded-full bg-[#EAE5DC] px-3 py-1 text-[10px] font-semibold text-[#0D1E2B] hover:bg-[#DDD5C8]"
          >
            Kelola
          </Link>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0D1E2B] p-5 text-white shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#D4A373]">Pendapatan Bulan Ini</span>
        </div>
        <p className="mt-3 font-serif text-[26px] font-bold">
          {formatRupiah(stats.pendapatanBulanIni)}
        </p>
        <p className="mt-2 text-[11px] text-slate-300">
          Akumulasi transaksi masuk
        </p>
      </div>
    </section>
  );
}