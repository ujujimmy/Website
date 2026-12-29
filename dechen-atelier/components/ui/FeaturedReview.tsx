import { images } from "@/content/images";
import { featured } from "@/content/reviews";
import { drawings } from "@/components/layout/Intro";
import { Reveal } from "@/components/ui/Reveal";

/** A drawing from the loading screen, used here like a sticker. */
function Sticker({ name }: { name: string }) {
  const drawing = drawings.find((d) => d.name === name);
  if (!drawing) return null;
  return (
    <svg className={`sticker sticker-${name}`} viewBox="0 0 100 100" aria-hidden="true">
      {drawing.fill}
      <g>{drawing.line}</g>
    </svg>
  );
}

/** Living Tia's review as a note with her photo taped beside it. */
export function FeaturedReview() {
  const photo = images.livingTia;
  return (
    <figure className="note">
      <Reveal className="note-photo">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
          <p className="note-name">{featured.author}</p>
        </div>
        <Sticker name="bow" />
      </Reveal>
      <Reveal className="note-text" delay={0.12}>
        <blockquote>
          <p className="note-opening">&ldquo;{featured.opening}</p>
          {featured.body.map((paragraph, i) => (
            <p key={i}>
              {paragraph}
              {i === featured.body.length - 1 ? <>&rdquo;</> : null}
            </p>
          ))}
        </blockquote>
        <Sticker name="flower" />
      </Reveal>
    </figure>
  );
}
