import type { Metadata } from "next";
import AgendaContent from "@/components/agenda/AgendaContent";

export const metadata: Metadata = {
  title: "Jadwal Aktivitas · Teman Tumbuh",
  description:
    "Jadwal sesi rutin komunitas Teman Tumbuh: English with V, Panggung Sastra, dan Diskusi Umum.",
};

export default function JadwalAktivitasPage() {
  return <AgendaContent />;
}
