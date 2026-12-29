import { images } from "@/content/images";
import { reviews } from "@/content/reviews";
import { drawings } from "@/components/layout/Intro";
import { Reveal } from "@/components/ui/Reveal";

/** A drawing from the loading screen, used here like a sticker. */
function Sticker({ name, spot }: { name: string; spot: "photo" | "text" }) {
  const drawing = drawings.find((d) => d.name === name);
  if (!drawing) return null;
  return (
    <svg className={`sticker sticker-${spot}`} viewBox="0 0 100 100" aria-hidden="true">
      {drawing.fill}
      <g>{drawing.line}</g>
    </svg>
  );
}

/** One pair of stickers per review, in turn. */
const stickers = [
  ["bow", "flower"],
  ["dryer", "comb"],
];

/** Every review as a note with the client's photo taped beside it. */
export function ReviewNotes() {
  return (
    <div className="notes">
      {reviews.map((review, n) => {
        const photo = images[review.photo];
        const [first, second] = stickers[n % stickers.length];
        return (
          <figure className="note" key={review.author}>
            <Reveal className="note-photo">
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                <p className="note-name">
                  {review.author}
                  {review.service ? <small>{review.service}</small> : null}
                </p>
              </div>
              <Sticker name={first} spot="photo" />
            </Reveal>
            <Reveal className="note-text" delay={0.12}>
              <blockquote>
                <p className="note-opening">&ldquo;{review.opening}</p>
                {review.body.map((paragraph, i) => (
                  <p key={i}>
                    {paragraph}
                    {i === review.body.length - 1 ? <>&rdquo;</> : null}
                  </p>
                ))}
              </blockquote>
              <Sticker name={second} spot="text" />
            </Reveal>
          </figure>
        );
      })}
    </div>
  );
}
