"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Images, Sparkles, X } from "lucide-react";

interface RoomGalleryProps {
  namaKamar: string;
  fotoUtama: string;
  fotoUrls: string[];
}

export function RoomGallery({
  namaKamar,
  fotoUtama,
  fotoUrls,
}: RoomGalleryProps) {
  const [modalGaleri, setModalGaleri] = useState(false);
  const [indeksAktif, setIndeksAktif] = useState(0);

  const semuaFoto =
    fotoUrls && fotoUrls.length > 0
      ? fotoUrls
      : fotoUtama
      ? [fotoUtama]
      : [];

  const bukaGaleri = (index = 0) => {
    setIndeksAktif(index);
    setModalGaleri(true);
  };

  const fotoSebelumnya = () => {
    setIndeksAktif((prev) =>
      prev === 0 ? semuaFoto.length - 1 : prev - 1
    );
  };

  const fotoBerikutnya = () => {
    setIndeksAktif((prev) =>
      prev === semuaFoto.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* ==================== MOBILE ==================== */}
      <section className="md:hidden">
        {semuaFoto.length === 0 ? (
          <div className="flex h-64 items-center justify-center rounded-2xl bg-[#EAE5DC] text-xs text-[#0D1E2B]/50">
            Belum ada foto kamar
          </div>
        ) : semuaFoto.length === 1 ? (
          <div className="relative h-64 overflow-hidden rounded-2xl bg-[#EAE5DC]">
            <img
              src={semuaFoto[0]}
              alt={namaKamar}
              onClick={() => bukaGaleri(0)}
              className="absolute inset-0 h-full w-full cursor-pointer object-cover"
            />
            <button
              type="button"
              onClick={() => bukaGaleri(0)}
              className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/85 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm"
            >
              <Images className="h-3 w-3 text-[#E9B97C]" />
              Perbesar Foto
            </button>
          </div>
        ) : (
          /* Mobile 2+ foto: 1 besar kiri + 2 bertumpuk kanan */
          <div className="grid h-64 grid-cols-3 grid-rows-1 gap-1.5 overflow-hidden rounded-2xl">
            <div
              onClick={() => bukaGaleri(0)}
              className="relative col-span-2 h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
            >
              <img
                src={semuaFoto[0]}
                alt={`${namaKamar} 1`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  bukaGaleri(0);
                }}
                className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/85 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm"
              >
                <Images className="h-3 w-3 text-[#E9B97C]" />
                {semuaFoto.length} Foto
              </button>
            </div>

            <div className="grid h-full min-h-0 grid-rows-2 gap-1.5">
              <div
                onClick={() => bukaGaleri(1)}
                className="relative h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
              >
                <img
                  src={semuaFoto[1]}
                  alt={`${namaKamar} 2`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div
                onClick={() => bukaGaleri(semuaFoto.length > 2 ? 2 : 0)}
                className="relative h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
              >
                <img
                  src={semuaFoto[2] || semuaFoto[0]}
                  alt={`${namaKamar} 3`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {semuaFoto.length > 3 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-semibold text-white">
                    +{semuaFoto.length - 3} Foto
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ==================== DESKTOP ==================== */}
      <section className="hidden md:block">
        {semuaFoto.length === 0 ? (
          <div className="flex h-[420px] items-center justify-center rounded-2xl bg-[#EAE5DC] text-sm text-[#0D1E2B]/50">
            Belum ada foto kamar yang diunggah
          </div>
        ) : semuaFoto.length === 1 ? (
          <div className="relative h-[420px] overflow-hidden rounded-2xl bg-[#EAE5DC]">
            <img
              src={semuaFoto[0]}
              alt={namaKamar}
              onClick={() => bukaGaleri(0)}
              className="absolute inset-0 h-full w-full cursor-pointer object-cover"
            />
            <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#E9B97C]" />
              {namaKamar}
            </div>
            <button
              type="button"
              onClick={() => bukaGaleri(0)}
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0D1E2B] shadow-md transition hover:bg-white"
            >
              <Images className="h-3.5 w-3.5" />
              Lihat Foto Penuh
            </button>
          </div>
        ) : semuaFoto.length === 2 ? (
          <div className="relative grid h-[420px] grid-cols-2 grid-rows-1 gap-2.5 overflow-hidden rounded-2xl">
            {semuaFoto.slice(0, 2).map((src, idx) => (
              <div
                key={src + idx}
                onClick={() => bukaGaleri(idx)}
                className="relative h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
              >
                <img
                  src={src}
                  alt={`${namaKamar} ${idx + 1}`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => bukaGaleri(0)}
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0D1E2B] shadow-md transition hover:bg-white"
            >
              <Images className="h-3.5 w-3.5" />
              Lihat Semua Foto ({semuaFoto.length})
            </button>
          </div>
        ) : semuaFoto.length === 3 ? (
          <div className="relative grid h-[420px] grid-cols-4 grid-rows-1 gap-2.5 overflow-hidden rounded-2xl">
            <div
              onClick={() => bukaGaleri(0)}
              className="relative col-span-2 h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
            >
              <img
                src={semuaFoto[0]}
                alt={`${namaKamar} 1`}
                className="absolute inset-0 h-full w-full object-cover transition duration-300 hover:scale-105"
              />
              <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#E9B97C]" />
                {namaKamar}
              </div>
            </div>
            <div className="col-span-2 grid h-full min-h-0 grid-rows-2 gap-2.5">
              {semuaFoto.slice(1, 3).map((src, idx) => (
                <div
                  key={src + idx}
                  onClick={() => bukaGaleri(idx + 1)}
                  className="relative h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
                >
                  <img
                    src={src}
                    alt={`${namaKamar} ${idx + 2}`}
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => bukaGaleri(0)}
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0D1E2B] shadow-md transition hover:bg-white"
            >
              <Images className="h-3.5 w-3.5" />
              Lihat Semua Foto ({semuaFoto.length})
            </button>
          </div>
        ) : (
          /* Desktop 4 atau 5+ foto: 1 besar kiri + Grid 2x2 kanan (persis referensi) */
          <div className="relative grid h-[420px] grid-cols-4 grid-rows-1 gap-2.5 overflow-hidden rounded-2xl">
            <div
              onClick={() => bukaGaleri(0)}
              className="relative col-span-2 h-full min-h-0 cursor-pointer overflow-hidden bg-[#EAE5DC]"
            >
              <img
                src={semuaFoto[0]}
                alt={`${namaKamar} 1`}
                className="absolute inset-0 h-full w-full object-cover transition duration-300 hover:scale-105"
              />
              <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#E9B97C]" />
                {namaKamar}
              </div>
            </div>

            <div className="col-span-2 grid h-full min-h-0 grid-cols-2 grid-rows-2 gap-2.5">
              {semuaFoto.slice(1, 5).map((src, idx) => (
                <div
                  key={src + idx}
                  onClick={() => bukaGaleri(idx + 1)}
                  className={`relative h-full min-h-0 w-full cursor-pointer overflow-hidden bg-[#EAE5DC] ${
                    semuaFoto.length === 4 && idx === 0 ? "col-span-2" : ""
                  }`}
                >
                  <img
                    src={src}
                    alt={`${namaKamar} ${idx + 2}`}
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => bukaGaleri(0)}
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0D1E2B] shadow-md transition hover:bg-white"
            >
              <Images className="h-3.5 w-3.5" />
              Lihat Semua Foto ({semuaFoto.length})
            </button>
          </div>
        )}
      </section>

      {/* ==================== MODAL GALERI ==================== */}
      {modalGaleri && semuaFoto.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setModalGaleri(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F5F2EC] p-4 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#0D1E2B]">
                  Galeri {namaKamar}
                </h2>
                <p className="text-[11px] text-[#0D1E2B]/60">
                  Foto {indeksAktif + 1} dari {semuaFoto.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalGaleri(false)}
                className="rounded-full p-1.5 text-[#0D1E2B] hover:bg-black/10"
                aria-label="Tutup galeri"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-[#0D1E2B]/5">
              <img
                src={semuaFoto[indeksAktif]}
                alt={`${namaKamar} ${indeksAktif + 1}`}
                className="max-h-[65vh] w-full object-contain"
              />

              {semuaFoto.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={fotoSebelumnya}
                    className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0D1E2B] shadow-md transition hover:bg-white"
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={fotoBerikutnya}
                    className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0D1E2B] shadow-md transition hover:bg-white"
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {semuaFoto.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {semuaFoto.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    onClick={() => setIndeksAktif(idx)}
                    className={`h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      indeksAktif === idx
                        ? "border-[#0D1E2B] opacity-100"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}