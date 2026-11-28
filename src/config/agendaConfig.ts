/**
 * Agenda rutin komunitas. Satu sumber untuk kartu agenda di Beranda, halaman
 * Jadwal Aktivitas, dan daftar agenda di sidebar feed.
 *
 * Masih statis: backend belum punya endpoint agenda publik (PRD F10). Saat
 * endpoint tersedia, data ini diganti hasil fetch dengan bentuk yang sama.
 * Teks disalin apa adanya dari kartu agenda Beranda sebelumnya.
 */

/** Gaya kartu, sesuai tiga kartu agenda di Beranda. */
export type AgendaTone = "forest" | "sun" | "mint";

export interface CommunityAgenda {
  id: string;
  /** Hari pelaksanaan rutin. */
  day: string;
  /** Singkatan 3 huruf untuk tampilan ringkas (sidebar feed). */
  dayShort: string;
  title: string;
  description: string;
  time: string;
  place: string;
  tone: AgendaTone;
  /** Menampilkan label TERPOPULER. */
  popular?: boolean;
  /** Teks tombol di kartu. */
  actionLabel: string;
}

export const COMMUNITY_AGENDA: CommunityAgenda[] = [
  {
    id: "english-with-v",
    day: "Rabu",
    dayShort: "RAB",
    title: "English with V",
    description:
      "Merawat ambisi karir dan mimpi menjelajah dunia lewat obrolan bahasa asing yang seru di bawah bimbingan fasilitator kami.",
    time: "20.00-22.00 WIB",
    place: "discord",
    tone: "forest",
    actionLabel: "Join Sesi",
  },
  {
    id: "panggung-sastra",
    day: "Jumat",
    dayShort: "JUM",
    title: "Panggung Sastra",
    description:
      "Hadirkan puisi yang merangkum keresahanmu dan suarakan emosi yang selama ini tertahan di hadapan puluhan telinga yang peduli.",
    time: "20.00-21.00 WIB",
    place: "discord",
    tone: "sun",
    popular: true,
    actionLabel: "Ambil Kursi",
  },
  {
    id: "diskusi-umum",
    day: "Sabtu",
    dayShort: "SAB",
    title: "Diskusi Umum",
    description:
      "Adu argumen lewat ragam obrolan tanpa batas dan temukan sudut pandang baru yang mencerahkan dalam lingkar diskusi yang hangat dan terbuka.",
    time: "22.00 WIB",
    place: "discord",
    tone: "mint",
    actionLabel: "Join Sesi",
  },
];
