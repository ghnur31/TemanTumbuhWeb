"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import AgendaCard from "./AgendaCard";
import { COMMUNITY_AGENDA } from "@/config/agendaConfig";
import { useAuth } from "@/hooks/useAuth";

// Variants sama dengan Beranda supaya gerak halaman terasa satu keluarga.
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

/**
 * Halaman Jadwal Aktivitas. Kartu sama persis dengan bagian agenda di
 * Beranda, tanpa tombol (tombol di Beranda justru menuju ke halaman ini).
 * Ajakan daftar hanya tampil untuk pengunjung yang belum login.
 */
export default function AgendaContent() {
  const { isLoggedIn, isReady } = useAuth();

  return (
    <div className="bg-[#f6f9f5] w-full pt-32 pb-24 lg:pt-40 lg:pb-28">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col"
      >
        <motion.div variants={fadeInUp} className="mb-12">
          <h1 className="text-4xl lg:text-[44px] font-bold italic text-[#34513a] mb-4 tracking-tight">
            Jadwal Aktivitas
          </h1>
          <p className="text-[#657668] text-[15px] lg:text-[16px] max-w-lg font-medium leading-relaxed">
            Ruang-ruang aman yang telah kami siapkan untuk perjalananmu minggu
            ini. Mari bertemu dan bertukar energi.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {COMMUNITY_AGENDA.map((agenda) => (
            <AgendaCard key={agenda.id} agenda={agenda} variants={fadeInUp} />
          ))}
        </motion.div>

        {isReady && !isLoggedIn && (
          <motion.div
            variants={fadeInUp}
            className="mt-12 rounded-[24px] bg-white border border-[#e8efe9] p-7 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm"
          >
            <div>
              <h2 className="text-[22px] font-semibold text-[#25362a] mb-2">
                Ingin ikut sesi?
              </h2>
              <p className="text-[#6c7d70] text-[14px] leading-relaxed max-w-md">
                Bergabung dulu dengan komunitas Teman Tumbuh, lalu temui teman
                baru di sesi minggu ini.
              </p>
            </div>
            {/* <button> di dalam <Link>: warna teks harus di elemen dalam,
                karena `a { color: inherit }` global mengalahkan kelas text-*. */}
            <Link href="/register" className="shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#3a5a40] text-white px-8 py-3.5 rounded-full font-semibold inline-flex items-center gap-2 shadow-[0_10px_30px_-10px_rgba(58,90,64,0.5)]"
              >
                Gabung Komunitas <ArrowRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
