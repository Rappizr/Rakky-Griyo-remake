"use client";

import { useState } from "react";
import { Images, Sparkles, X } from "lucide-react";

interface RoomGalleryProps {
  namaKamar: string;
  fotoUtama: string;
}

export function RoomGallery({ namaKamar, fotoUtama }: RoomGalleryProps) {
  const [modalGaleri, setModalGaleri] = useState(false);

  return (
    <>
      {/* Galeri Foto Mobile */}
      <section className="md:hidden">
        <div className="relative h-64 overflow-hidden rounded-2xl bg-[#EAE5DC]">
          {fotoUtama ? (
            <img
              src={fotoUtama}
              alt={namaKamar}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-[#0D1E2B]/50">
              Belum ada foto kamar
            </div>
          )}
          {fotoUtama && (
            <button
              type="button"
              onClick={() => setModalGaleri(true)}
              className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/85 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm"
            >
              <Images className="h-3 w-3 text-[#E9B97C]" />
              Perbesar Foto
            </button>
          )}
        </div>
      </section>

      {/* Galeri Foto Desktop */}
      <section className="hidden md:block">
        <div className="relative h-96 overflow-hidden rounded-2xl bg-[#EAE5DC]">
          {fotoUtama ? (
            <img
              src={fotoUtama}
              alt={namaKamar}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-[#0D1E2B]/50">
              Belum ada foto kamar yang diunggah
            </div>
          )}
          {fotoUtama && (
            <>
              <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0D1E2B]/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#E9B97C]" />
                {namaKamar}
              </div>
              <button
                type="button"
                onClick={() => setModalGaleri(true)}
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0D1E2B] shadow-md transition hover:bg-white"
              >
                <Images className="h-3.5 w-3.5" />
                Lihat Foto Penuh
              </button>
            </>
          )}
        </div>
      </section>

      {/* Modal Galeri */}
      {modalGaleri && fotoUtama && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setModalGaleri(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#F5F2EC] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0D1E2B]">
                Galeri {namaKamar}
              </h2>
              <button
                type="button"
                onClick={() => setModalGaleri(false)}
                className="rounded-full p-1.5 text-[#0D1E2B] hover:bg-black/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl bg-slate-200">
              <img
                src={fotoUtama}
                alt={namaKamar}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}