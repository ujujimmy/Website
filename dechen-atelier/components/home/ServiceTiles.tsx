import Link from "next/link";
import { chapters, type Chapter } from "@/content/menu";
import { images, chapterImage } from "@/content/images";
import { formatAmount, lowestAmount } from "@/lib/price";
import { Reveal } from "@/components/ui/Reveal";

/** The eight services as pictures. The whole tile is the link. */
export function ServiceTiles() {
  return (
    <ul className="tiles">
      {chapters.map((chapter, i) => {
        const img = images[chapterImage[chapter.slug]];
        const from = cheapest(chapter);
        return (
          <Reveal as="li" key={chapter.slug} delay={(i % 4) * 0.08}>
            <Link href={`/services/${chapter.slug}`}>
              <span className="tile-picture">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt="" width={img.width} height={img.height} loading="lazy" decoding="async" />
              </span>
              <span className="tile-name">{chapter.name}</span>
              {from ? (
                <span className="tile-from">
                  From {formatAmount(from)}
                  {chapter.fromUnit ? ` ${chapter.fromUnit}` : ""}
                </span>
              ) : null}
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

function cheapest(chapter: Chapter): number | null {
  const amounts = chapter.groups
    .flatMap((group) => group.items.map((item) => lowestAmount(item.price)))
    .filter((amount): amount is number => amount !== null);
  return amounts.length ? Math.min(...amounts) : null;
}
