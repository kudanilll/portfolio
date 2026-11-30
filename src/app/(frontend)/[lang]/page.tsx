import type { Metadata } from "next";
import Footer from "@/components/layout/footer";
import CursorPointer from "@/components/motion/cursor-pointer";
import IntroAnimation from "@/components/motion/intro-animation";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import AboutView from "@/components/sections/about";
import ExpertiseView from "@/components/sections/expertise";
import HeroView from "@/components/sections/hero";
import QuoteView from "@/components/sections/quote";
import Section from "@/components/sections/section";
import ServicesView from "@/components/sections/services";
import ShowcaseView from "@/components/sections/showcase";
import WorksView from "@/components/sections/works";
import { expertise } from "@/data/expertise";
import { aboutMedia, greetings, home, services } from "@/data/home";
import { site } from "@/data/site";
import { workPictures, works } from "@/data/works";
import { isLocale } from "@/features/i18n/locales";
import { buildSeoMetadata, getHomeStructuredData } from "@/lib/seo-metadata";
import { notFound } from "next/navigation";

type LocalePageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return buildSeoMetadata({ lang });
}

export default async function Page({ params }: LocalePageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const copy = home[lang];
  const configuredResume =
    lang === "en"
      ? process.env.NEXT_PUBLIC_CV_EN
      : process.env.NEXT_PUBLIC_CV_ID;
  const resumeUrl = configuredResume || site.resumeUrls[lang];
  const structuredData = JSON.stringify(getHomeStructuredData(lang)).replace(
    /</g,
    "\\u003c",
  );

  return (
    <div>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Site JSON-LD escapes every less-than character.
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />

      <IntroAnimation key={lang} words={greetings} />

      <SmoothScroll>
        {/* The page's landmark; the footer stays outside it. */}
        <main>
          <Section id="hero">
            <HeroView
              locale={lang}
              content={copy.homeSection}
              site={site}
              resumeUrl={resumeUrl}
            />
          </Section>
          <Section id="about">
            <AboutView content={copy.aboutSection} media={aboutMedia} />
          </Section>
          <Section id="services">
            <ServicesView roles={services} />
          </Section>
          <Section id="works">
            <WorksView
              locale={lang}
              content={copy.worksSection}
              expertiseTitle={copy.expertiseSection.title}
              works={works}
              pictures={workPictures}
            />
          </Section>
          <Section id="expertise">
            <ExpertiseView
              title={copy.expertiseSection.title}
              expertise={expertise}
            />
          </Section>
          <Section id="showcase">
            <ShowcaseView pictures={workPictures} />
          </Section>
          <Section id="quote">
            <QuoteView quote={copy.quoteSection.quote} cta={copy.ctaSection} />
          </Section>
        </main>
        <Footer content={copy.contactSection} site={site} />
      </SmoothScroll>

      <CursorPointer />
    </div>
  );
}
