import Link from "next/link";
import { brand } from "@/content/brand";

/**
 * The wordmark: the name in Marcellus capitals. Letterspacing this wide is only legible in capitals, which
 * is precisely why it reads as a mark rather than as a word.
 */
export function Wordmark({
  size = "sm",
  className = "",
}: {
  size?: "sm" | "lg" | "xl";
  className?: string;
}) {
  const scale =
    size === "xl"
      ? "text-[clamp(2.5rem,9vw,7rem)]"
      : size === "lg"
        ? "text-2xl sm:text-3xl"
        : "text-base sm:text-lg";

  return (
    <span className={`flex items-baseline gap-2 sm:gap-2.5 ${className}`}>
      <span className={`display leading-none tracking-[0.16em] ${scale}`}>
        {brand.shortName}
      </span>
          </span>
  );
}

/** The wordmark as a link home. */
export function WordmarkLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${brand.name} — home`}
      className={`inline-flex ${className}`}
    >
      <Wordmark />
    </Link>
  );
}
