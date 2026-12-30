"use client";

import { ReceiptText } from "lucide-react";
import { FilterTab, Pesanan, StatusPesanan, formatRupiah } from "./types";

interface DashboardPesananTableProps {
  daftarPesanan: Pesanan[];
  pesananVerifikasi: Pesanan[];
  pesananTersaring: Pesanan[];
  filterTab: FilterTab;
  onFilterChange: (tab: FilterTab) => void;
  onUbahStatus: (id: string, statusBaru: StatusPesanan) => void;
}

export function DashboardPesananTable({
  pesananVerifikasi,
  pesananTersaring,
  filterTab,
  onFilterChange,
  onUbahStatus,
}: DashboardPesananTableProps) {
  const jumlahVerifikasi = pesananVerifikasi.length;

  return (
    <>
      {/* ==================== MOBILE: PERLU VERIFIKASI ==================== */}
      <section className="mt-6 lg:hidden">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold">
            Perlu Verifikasi ({jumlahVerifikasi})
          </h2>
          <span className="text-xs font-medium text-[#9A6A2C]">
            {jumlahVerifikasi > 0 ? "Menunggu" : "Selesai"}
          </span>
        </div>

        <div className="mt-3 space-y-3">
          {pesananVerifikasi.length === 0 ? (
            <div className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 text-center text-xs text-[#0D1E2B]/60">
              Belum ada pesanan yang perlu diverifikasi.
            </div>
          ) : (
            pesananVerifikasi.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#0D1E2B]">
                      {item.penghuni}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#0D1E2B]/60">
                      {item.kamar} • {item.periodeSingkat}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[#0D1E2B]">
                    {formatRupiah(item.nominal)}
                  </p>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onUbahStatus(item.id, "Aktif")}
                    className="rounded-full bg-[#3A6B4C] py-2 text-xs font-semibold text-white"
                  >
                    Terima
                  </button>
                  <button
                    type="button"
                    onClick={() => onUbahStatus(item.id, "Ditolak")}
                    className="rounded-full bg-[#FBEAE8] py-2 text-xs font-semibold text-[#B33A3A]"
                  >
                    Tolak
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ==================== DESKTOP: TABEL PESANAN ==================== */}
      <section className="mt-6 hidden rounded-3xl border border-[#0D1E2B]/8 bg-[#FAF8F4] p-6 shadow-xs lg:block">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold">
            Daftar Pesanan &amp; Penghuni
          </h2>
          <div className="flex w-fit items-center gap-1 rounded-full bg-[#EFECE6] p-1 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => onFilterChange("semua")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "semua"
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
              }`}
            >
              Semua
            </button>
            <button
              type="button"
              onClick={() => onFilterChange("verifikasi")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "verifikasi"
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
              }`}
            >
              Perlu Verifikasi ({jumlahVerifikasi})
            </button>
            <button
              type="button"
              onClick={() => onFilterChange("aktif")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                filterTab === "aktif"
                  ? "bg-[#0D1E2B] text-white"
                  : "text-[#0D1E2B]/65 hover:text-[#0D1E2B]"
              }`}
            >
              Aktif
            </button>
          </div>
        </div>

        {pesananTersaring.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#0D1E2B]/15 bg-[#F3EFE8]/60 p-8 text-center text-xs text-[#0D1E2B]/60">
            Belum ada data pesanan.
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-170 text-left text-xs">
              <thead>
                <tr className="bg-[#ECE7DF] text-[11px] font-semibold text-[#0D1E2B]/65">
                  <th className="rounded-l-xl px-4 py-3">Penghuni</th>
                  <th className="px-4 py-3">Kamar</th>
                  <th className="px-4 py-3">Periode Sewa</th>
                  <th className="px-4 py-3">Nominal</th>
                  <th className="px-4 py-3">Bukti</th>
                  <th className="rounded-r-xl px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D1E2B]/8">
                {pesananTersaring.map((item) => (
                  <tr key={item.id} className="hover:bg-white/60">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#0D1E2B]">
                        {item.penghuni}
                      </p>
                      <p className="text-[11px] text-[#0D1E2B]/55">
                        {item.telepon}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#0D1E2B]">
                      {item.kamar}
                    </td>
                    <td className="px-4 py-3.5 text-[#0D1E2B]/70">
                      {item.periode}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#0D1E2B]">
                      {formatRupiah(item.nominal)}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.bukti && item.status === "Perlu Verifikasi" ? (
                        <button
                          type="button"
                          onClick={() =>
                            alert(`Membuka struk pembayaran ${item.penghuni}`)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE7DF] px-3 py-1.5 text-[11px] font-semibold text-[#0D1E2B] hover:bg-[#E0D9CE]"
                        >
                          <ReceiptText className="h-3.5 w-3.5" />
                          Lihat Struk
                        </button>
                      ) : (
                        <span className="font-semibold text-[#2E6F4E]">
                          Terverifikasi
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.status === "Perlu Verifikasi" ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUbahStatus(item.id, "Aktif")}
                            className="rounded-full bg-[#2E6F4E] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#24583D]"
                          >
                            Terima
                          </button>
                          <button
                            type="button"
                            onClick={() => onUbahStatus(item.id, "Ditolak")}
                            className="rounded-full bg-[#FBEAE8] px-3.5 py-1.5 text-[11px] font-semibold text-[#B33A3A] hover:bg-[#F5D6D2]"
                          >
                            Tolak
                          </button>
                        </div>
                      ) : item.status === "Aktif" ? (
                        <span className="inline-block rounded-full bg-[#D9F2E2] px-3.5 py-1 text-[11px] font-semibold text-[#1C6E4B]">
                          Aktif
                        </span>
                      ) : (
                        <span className="inline-block rounded-full bg-[#FBEAE8] px-3.5 py-1 text-[11px] font-semibold text-[#B33A3A]">
                          Ditolak
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}