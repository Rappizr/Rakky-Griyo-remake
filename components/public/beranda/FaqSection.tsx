"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { FaqItem } from "./types";

interface FaqSectionProps {
  faqs: FaqItem[];
  linkWa: string;
}

export function FaqSection({ faqs, linkWa }: FaqSectionProps) {
  const [indeksTerbuka, setIndeksTerbuka] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto mt-16 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9C6F3E]">
            04 — Tanya Jawab
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0D1E2B] sm:text-3xl">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 text-xs text-slate-500">
            Masih ada pertanyaan soal unit, pembayaran, atau aturan kost?
            Hubungi pemilik langsung via WhatsApp.
          </p>
          {linkWa && (
            <a
              href={linkWa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C6E4B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#175B3E] sm:w-auto"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat Pemilik Sekarang
            </a>
          )}
        </div>

        <div className="space-y-3 lg:col-span-8">
          {faqs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500">
              Belum ada daftar pertanyaan.
            </div>
          ) : (
            faqs.map((itemFaq, indeks) => (
              <div
                key={itemFaq.q}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setIndeksTerbuka(indeksTerbuka === indeks ? null : indeks)
                  }
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[#0D1E2B] sm:px-5 sm:py-4"
                >
                  <span>{itemFaq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition ${
                      indeksTerbuka === indeks ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {indeksTerbuka === indeks && (
                  <div className="px-4 pb-4 text-xs leading-relaxed text-slate-600 sm:px-5">
                    {itemFaq.a}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}