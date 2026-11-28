"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { COMMUNITY_AGENDA } from "@/config/agendaConfig";

/**
 * Kolom kanan feed: agenda komunitas dan pengingat pedoman.
 *
 * Menggantikan "Siapa yang Tumbuh" (tombol Ikuti) dan "Topik Populer":
 * keduanya bergantung pada fitur follow dan pencarian yang masuk Fase 2,
 * jadi tombolnya tidak melakukan apa pun.
 */
export default function CommunitySidebar() {
  return (
    <aside className="sticky top-24 h-fit space-y-6">
      <section
        aria-labelledby="agenda-komunitas"
        className="bg-white rounded-xl border border-gray-200 p-5"
      >
        <h2 id="agenda-komunitas" className="text-sm font-bold text-gray-900 mb-4">
          Agenda komunitas
        </h2>
        <ul className="space-y-4">
          {COMMUNITY_AGENDA.map((agenda) => (
            <li key={agenda.id} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-accent-peach text-[#523824]">
                <span className="text-[11px] font-bold tracking-wider">
                  {agenda.dayShort}
                </span>
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {agenda.title}
                </p>
                <p className="text-xs text-gray-600">
                  {agenda.time} · {agenda.place}
                </p>
              </div>
            </li>
          ))}
        </ul>
        {/* Warna di <span>: `a { color: inherit }` global (di luar @layer)
            mengalahkan kelas text-* yang dipasang langsung di <a>. */}
        <Link href="/jadwal-aktivitas" className="group mt-4 inline-flex">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 group-hover:text-brand-700">
            Lihat jadwal lengkap
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </section>

      <section className="rounded-xl bg-brand-600 p-5 text-white">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <ShieldCheck size={16} aria-hidden="true" />
          Ruang aman bersama
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-brand-100">
          Saling dukung, kritik karyanya bukan orangnya, dan jaga cerita teman
          tetap di sini.
        </p>
        <Link href="/community-guidelines" className="group mt-3 inline-block">
          <span className="text-xs font-semibold text-white underline underline-offset-4 group-hover:text-brand-100">
            Baca pedoman komunitas
          </span>
        </Link>
      </section>
    </aside>
  );
}
