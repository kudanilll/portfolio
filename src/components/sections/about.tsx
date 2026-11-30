import type { aboutMedia, HomeContent } from "@/data/home";
import { GrowingVideo } from "@/components/motion/growing-video";
import RevealImage from "@/components/motion/reveal-image";
import { TextReveal } from "@/components/motion/text-reveal";

export default function AboutView({
  content,
  media,
}: {
  content: HomeContent["aboutSection"];
  media: typeof aboutMedia;
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="md:min-h-screen w-full px-4 md:px-8 relative pt-24 pb-10 overflow-clip"
    >
      {/* The design shows no visible section title, but the section still
          needs one so the document outline is not a flat list of divs. */}
      <h2 id="about-heading" className="sr-only">
        {content.title}
      </h2>
      {/* Desktop Image. Measured from the top: the video's scroll comes after
          it and must not move it. */}
      <div className="hidden md:block w-[28vw] h-auto absolute top-[calc(150vh+10.5rem)] left-24 -translate-y-1/2 aspect-3/4 overflow-hidden">
        <RevealImage
          src={media.portrait}
          alt={media.alt}
          width={1043}
          height={1508}
          // Quality 90: the source is already compressed by hand. Shown at
          // 28vw, scaled 125%
          quality={90}
          sizes="35vw"
          style={{ height: "auto" }}
          className="scale-125"
        />
      </div>

      <div className="w-full flex justify-between relative z-10">
        <div className="w-[85%] md:w-2/5 h-full"></div>
        <div className="flex flex-col">
          {/* Desktop Text */}
          <TextReveal className="hidden md:block max-w-[56vw] text-[clamp(1.2rem,4vw,3.5rem)] leading-[1.2]">
            {content.paragraph}
          </TextReveal>

          {/* Mobile Text */}
          <p className="mt-10 md:hidden text-4xl px-4 tracking-tight font-normal text-pretty">
            {content.paragraph}
          </p>
        </div>
      </div>

      <div className="md:hidden flex flex-col w-full">
        {/* Mobile Image */}
        <div className="relative mt-12 w-55 aspect-2/3 overflow-hidden">
          <RevealImage
            src={media.portrait}
            alt={media.alt}
            width={1043}
            height={1508}
            quality={90}
            sizes="275px"
            className="size-full object-cover scale-125"
          />
        </div>
      </div>

      {/* Desktop: reaches back a screen, less the text's padding, so the small
          video arrives beside the text, not after it */}
      <GrowingVideo
        src={media.video}
        className="max-md:mt-12 md:motion-safe:-mt-[calc(100vh-8rem)]"
      />
    </section>
  );
}
