import { brand } from "@/content/brand";
import { Reveal } from "@/components/ui/Reveal";

/** Sends people to Instagram for photographs of what the salon has done. */
export function RealWork() {
  return (
    <section className="insta">
      <Reveal className="gutter">
        <h2 className="t-sub">See our real work on Instagram</h2>
        <a className="insta-handle" href={brand.socials.instagram} target="_blank" rel="noopener noreferrer">
          {brand.socials.instagramHandle}
        </a>
        <p>
          The model pictures here are for ideas. For the hair we have really
          done, look at our Instagram before you book.
        </p>
      </Reveal>
    </section>
  );
}
