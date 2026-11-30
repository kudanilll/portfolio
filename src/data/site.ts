// Social profiles: the hero buttons, the footer links, and the JSON-LD sameAs
// list all read from here.
export const socials = [
  {
    name: "Instagram",
    handle: "@achmaddaniel__",
    href: "https://www.instagram.com/achmaddaniel__",
  },
  {
    name: "GitHub",
    handle: "@kudanilll",
    href: "https://github.com/kudanilll",
  },
  {
    name: "LinkedIn",
    handle: "Achmad Daniel Syahputra",
    href: "https://www.linkedin.com/in/achmaddaniel",
  },
];

export const email = "achmaddaniel@nielcode.com";

export const whatsapp = {
  number: "+62 858-1428-7663",
  href: "https://wa.me/6285814287663",
};

export const site = {
  name: "Achmad Daniel Syahputra",
  nameParts: ["Achmad", "Daniel", "Syahputra"],
  displayTitle: ["CREATIVE", "DEVELOPER"],
  country: "Indonesia",
  opensInNewTab: "opens in a new tab",
  resumeFormat: "PDF",
  resumeUrls: {
    en: "/assets/document/Resume%20-%20Achmad%20Daniel%20Syahputra_EN.pdf",
    id: "/assets/document/Resume%20-%20Achmad%20Daniel%20Syahputra_ID.pdf",
  },
  whatsappName: "WhatsApp",
  email,
  socials,
  whatsapp,
};

export type SiteData = typeof site;
