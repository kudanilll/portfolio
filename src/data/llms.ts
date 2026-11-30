import { siteUrl } from "@/common/site";
import { expertise } from "@/data/expertise";
import { site } from "@/data/site";
import { works } from "@/data/works";

export const llmsText = `# Achmad Daniel Syahputra

> Creative developer in Bekasi, Indonesia. Builds websites, Android apps and backends with Next.js, GSAP, Flutter and Go, and runs Nielcode, a web and app development agency.

The portfolio is one page at ${siteUrl}/ in English, with an Indonesian version behind the EN/ID switch.

## Selected works

${works.map((work) => `- [${work.title}](${work.href}): ${work.description.en} (${work.category})`).join("\n")}

## Expertise

${expertise.join(", ")}

## Contact

- Email: achmaddaniel@nielcode.com
${site.socials.map(({ href: url }) => `- ${url}`).join("\n")}
`;
