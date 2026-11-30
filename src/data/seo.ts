import type { AppLocale } from "@/features/i18n/locales";

export const localizedSeo = {
  en: {
    locale: "en_US",
    // Name first: it is the query this page wins. Keep it under ~60 chars.
    title: "Achmad Daniel Syahputra | Creative Developer, Bekasi",
    description:
      "Achmad Daniel Syahputra is a creative developer in Bekasi, Indonesia, building fast websites, Android apps and backends with Next.js, GSAP, Flutter and Go.",
    siteDescription:
      "Selected web and mobile projects by Achmad Daniel Syahputra, a creative developer in Bekasi, and the stack he builds them with.",
    worksName: "Selected works",
    ogImageAlt:
      "Achmad Daniel Syahputra in white type on black, with a lime asterisk and lime shapes",
    keywords: [
      "Achmad Daniel Syahputra",
      "Achmad Daniel",
      "creative developer",
      "creative developer Indonesia",
      "frontend developer Bekasi",
      "Next.js developer",
      "GSAP developer",
      "Android developer",
      "Flutter developer",
      "software engineer Indonesia",
    ],
  },
  id: {
    locale: "id_ID",
    title: "Achmad Daniel Syahputra | Creative Developer Bekasi",
    description:
      "Achmad Daniel Syahputra, creative developer asal Bekasi yang membangun website cepat, aplikasi Android, dan backend dengan Next.js, GSAP, Flutter, dan Go.",
    siteDescription:
      "Proyek web dan mobile pilihan dari Achmad Daniel Syahputra, creative developer di Bekasi, beserta teknologi yang ia pakai.",
    worksName: "Pekerjaan pilihan",
    ogImageAlt:
      "Tulisan Achmad Daniel Syahputra berwarna putih di atas hitam, dengan tanda bintang dan bentuk berwarna lime",
    keywords: [
      "Achmad Daniel Syahputra",
      "Achmad Daniel",
      "creative developer",
      "jasa pembuatan website",
      "web developer Bekasi",
      "developer Next.js",
      "developer Android",
      "developer Flutter",
      "software engineer Indonesia",
    ],
  },
} satisfies Record<
  AppLocale,
  {
    locale: string;
    title: string;
    description: string;
    siteDescription: string;
    worksName: string;
    ogImageAlt: string;
    keywords: string[];
  }
>;
