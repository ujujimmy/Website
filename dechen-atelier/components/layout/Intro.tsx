import type { ReactNode } from "react";

/** Salon things, drawn in one green line over a loose patch of flat colour,
 *  like a two-colour print that landed slightly off. `fill` sits underneath. */
export const drawings: { name: string; fill: ReactNode; line: ReactNode }[] = [
  {
    name: "dryer",
    fill: <path className="c-rose" d="M42 20a22 22 0 1 0 2 44l3 29h14l-4-32 38-4V25L58 26a22 22 0 0 0-16-6z" />,
    line: (
      <>
        <path d="M54 22 86 19v36l-32-4M54 22a22 22 0 1 0 0 29M29 57l5 33h14l-4-32" />
        <circle cx="37" cy="37" r="9" />
        <path d="M78 20v34M92 27c3 3 3 6 0 9M92 41c3 3 3 6 0 9" />
      </>
    ),
  },
  {
    name: "bow",
    fill: <path className="c-cream" d="M54 50C36 24 14 26 17 50c-3 24 19 26 37 3 18 23 41 21 38-3 3-24-20-26-38 0z" />,
    line: (
      <>
        <path d="M45 43C30 20 8 22 11 46c-3 24 19 26 34 5M55 43c15-23 37-21 34 3 3 24-19 26-34 5" />
        <rect x="44" y="39" width="12" height="15" rx="4" />
        <path d="M46 54c-4 14-10 24-20 32l12-1 4 9c8-12 10-24 9-40M54 54c4 14 10 24 20 32l-12-1-4 9c-4-6-6-11-7-17M24 38c6 1 13 4 19 8M76 38c-6 1-13 4-19 8" />
      </>
    ),
  },
  {
    name: "polish",
    fill: <path className="c-gold" d="M36 48h36a6 6 0 0 1 6 6v34a7 7 0 0 1-7 7H37a7 7 0 0 1-7-7V54a6 6 0 0 1 6-6z" />,
    line: (
      <>
        <path d="M39 42 42 9h16l3 33zM38 42h24v7H38z" />
        <path d="M33 49h34a7 7 0 0 1 7 7v28a7 7 0 0 1-7 7H33a7 7 0 0 1-7-7V56a7 7 0 0 1 7-7zM34 60v16" />
      </>
    ),
  },
  {
    name: "scissors",
    fill: <path className="c-cream" d="M35 66a14 14 0 1 0 .1 0zM76 66a14 14 0 1 0 .1 0zM40 12l18 34L76 12 62 58H54z" />,
    line: (
      <>
        <circle cx="29" cy="78" r="12" />
        <circle cx="71" cy="78" r="12" />
        <path d="M35 67 66 9c4 9 3 17-1 25L41 76M65 67 34 9c-4 9-3 17 1 25l24 42" />
        <circle cx="50" cy="48" r="2" />
      </>
    ),
  },
  {
    name: "flower",
    fill: <path className="c-rose" transform="translate(4 4)" d="M50 42c-14-14-11-33 0-33s14 19 0 33zM58 48c6-19 24-26 28-16s-9 23-28 16zM55 57c20 0 32 15 24 22s-22-4-24-22zM45 57c-2 18-16 29-24 22s4-22 24-22zM42 48c-19 7-32-6-28-16s22-3 28 16z" />,
    line: (
      <>
        <path d="M50 42c-14-14-11-33 0-33s14 19 0 33zM58 48c6-19 24-26 28-16s-9 23-28 16zM55 57c20 0 32 15 24 22s-22-4-24-22zM45 57c-2 18-16 29-24 22s4-22 24-22zM42 48c-19 7-32-6-28-16s22-3 28 16z" />
        <circle cx="50" cy="50" r="7" />
      </>
    ),
  },
  {
    name: "comb",
    fill: <path className="c-gold" d="M14 30h76a6 6 0 0 1 6 6v14H8V36a6 6 0 0 1 6-6z" />,
    line: (
      <>
        <path d="M10 25h80a5 5 0 0 1 5 5v14H5V30a5 5 0 0 1 5-5z" />
        <path d="M10 44v32M18 44v32M26 44v32M34 44v32M42 44v32M50 44v32M58 44v32M66 44v32M74 44v32M82 44v32M90 44v32" />
      </>
    ),
  },
];

/** The opening curtain: baby pink, a few salon things, and a lock of hair that
 *  grows as the fonts, first picture and film arrive. public/site.js draws the
 *  lock and lifts the curtain, once per visit. */
export function Intro() {
  return (
    <div id="intro" aria-hidden="true">
      {drawings.map(({ name, fill, line }, i) => (
        <div key={name} className={`doodle doodle-${name}`} style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
          <svg viewBox="0 0 100 100" style={{ animationDelay: `${-i * 0.7}s` }}>
            {fill}
            <g>{line}</g>
          </svg>
        </div>
      ))}
      <p className="display">
        {"DECHEN".split("").map((letter, i) => (
          <span key={i}>
            <b style={{ animationDelay: `${0.1 + i * 0.07}s` }}>{letter}</b>
          </span>
        ))}
      </p>
      <svg className="lock" viewBox="0 0 240 24">
        <path d="M3 12c13-12 26-12 39 0s26 12 39 0 26-12 39 0 26 12 39 0 26-12 39 0 26 12 39 0" />
        <path id="lock" pathLength={1} d="M3 12c13-12 26-12 39 0s26 12 39 0 26-12 39 0 26 12 39 0 26-12 39 0 26 12 39 0" />
      </svg>
    </div>
  );
}
