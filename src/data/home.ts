import type { AppLocale } from "@/features/i18n/locales";

export const home = {
  en: {
    lang: "en" as const,
    homeSection: {
      role: "Creative Developer and Software Engineer",
      location: "Based in Bekasi",
      buttonText: "See Resume",
    },
    aboutSection: {
      title: "About me",
      paragraph:
        "i'm a creative developer from bekasi, building websites and mobile apps, with awesome animation, smooth motion and pages that still load fast.",
    },
    expertiseSection: {
      title: "Expertise",
    },
    worksSection: {
      title: "Selected works",
      next: "Next",
      teaser: ["And many more.", "Could the next", "one be yours?"],
      seeWork: "See Work",
      upNext: "Up next",
    },
    quoteSection: {
      quote: "the possibilities are endless, the only limit is my imagination",
    },
    ctaSection: {
      first: ["No AI slop.", "Every pixel", "is on purpose"],
      second: ["Looks good,", "feels even", "better"],
    },
    contactSection: {
      eyebrow: "Got a project in mind?",
      title: "Let's work together",
      body: "Tell me what you're building, or just say hi.",
      subject: "Let's work together",
    },
  },
  id: {
    lang: "id" as const,
    homeSection: {
      role: "Creative Developer dan Software Engineer",
      location: "Berlokasi di Bekasi",
      buttonText: "Lihat Resume",
    },
    aboutSection: {
      title: "Tentang Saya",
      paragraph:
        "seorang creative developer dari bekasi yang membangun website dan aplikasi mobile, dengan animasi yang halus dan halaman yang tetap ringan.",
    },
    expertiseSection: {
      title: "Keahlian",
    },
    worksSection: {
      title: "Pekerjaan pilihan",
      next: "Next",
      teaser: ["Masih banyak.", "Mungkin nanti", "bersamamu?"],
      seeWork: "Lihat Proyek",
      upNext: "Selanjutnya",
    },
    quoteSection: {
      quote: "the possibilities are endless, the only limit is my imagination",
    },
    ctaSection: {
      first: ["Bukan AI slop.", "Tiap piksel", "ada alasannya"],
      second: ["Enak dilihat,", "nyaman", "dijelajahi"],
    },
    contactSection: {
      eyebrow: "Punya ide proyek?",
      title: "Mari bekerja sama",
      body: "Ceritakan proyek Anda, atau sekadar menyapa.",
      subject: "Mari bekerja sama",
    },
  },
};

export type HomeContent = (typeof home)[AppLocale];

export const greetings = [
  "Hello",
  "Bonjour",
  "Ciao",
  "Olá",
  "Hola",
  "Guten tag",
  "Hej",
  "नमस्ते",
  "やあ",
  "Здравствуйте",
  "안녕하세요",
  "Hallå",
  "Hallo",
];

// `place` is relative to the section. A picture is at most 12% wide and 24%
// tall: keep them further apart than that so they don't overlap.
export const services = [
  {
    name: "FRONTEND SPECIALIST",
    shots: [
      { src: "/assets/images/nielcode.webp", place: "left-[2%] top-[6%]" },
      { src: "/assets/images/nielcode-1.webp", place: "left-[32%] top-[14%]" },
      { src: "/assets/images/favget-1.webp", place: "right-[2%] top-[11%]" },
      { src: "/assets/images/nielcode-2.webp", place: "left-[75%] top-[52%]" },
      { src: "/assets/images/kupass.webp", place: "left-[8%] bottom-[6%]" },
    ],
  },
  {
    name: "ANDROID ENGINEER",
    shots: [
      { src: "/assets/images/kunime.webp", place: "left-[6%] top-[30%]" },
      { src: "/assets/images/kupass.webp", place: "left-[58%] top-[16%]" },
      { src: "/assets/images/nielcode.webp", place: "right-[3%] top-[8%]" },
      { src: "/assets/images/favget-2.webp", place: "right-[4%] bottom-[8%]" },
      {
        src: "/assets/images/background.webp",
        place: "left-[24%] bottom-[6%]",
      },
    ],
  },
  {
    name: "SOFTWARE DEVELOPER",
    shots: [
      { src: "/assets/images/nielcode-2.webp", place: "left-[14%] top-[5%]" },
      { src: "/assets/images/background.webp", place: "left-[62%] top-[5%]" },
      { src: "/assets/images/favget-2.webp", place: "left-[3%] bottom-[8%]" },
      { src: "/assets/images/favget-1.webp", place: "left-[56%] bottom-[9%]" },
      { src: "/assets/images/kunime.webp", place: "right-[3%] top-[44%]" },
    ],
  },
];

export type Service = (typeof services)[number];

export const aboutMedia = {
  portrait: "/assets/images/achmad-daniel.webp",
  video: "/assets/videos/test-video.mp4",
  alt: "Achmad Daniel Syahputra",
};
