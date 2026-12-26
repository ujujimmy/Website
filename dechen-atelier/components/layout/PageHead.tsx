import type { ReactNode } from "react";
import type { Img } from "@/content/images";

/** The opening of every inner page: pink ground, title, one paragraph and, on
 *  most pages, a photograph that uncovers itself beside them. */
export function PageHead({
  title,
  lead,
  aside,
  image,
  focus,
}: {
  title: string;
  lead?: string;
  /** A link or two under the paragraph. */
  aside?: ReactNode;
  image?: Img;
  /** Horizontal focus of the crop, e.g. "80%". */
  focus?: string;
}) {
  return (
    <header className={image ? "page-head has-picture" : "page-head"}>
      <div className="gutter page-head-text">
        <h1 className="t-page anim-line">
          <span>
            <span style={{ animationDelay: "0.08s" }}>{title}</span>
          </span>
        </h1>
        {lead ? (
          <p className="lead anim-fade mt-7" style={{ animationDelay: "0.3s" }}>
            {lead}
          </p>
        ) : null}
        {aside ? (
          <div className="anim-fade mt-7" style={{ animationDelay: "0.4s" }}>
            {aside}
          </div>
        ) : null}
      </div>

      {image ? (
        <div className="page-head-stage">
        <div className="page-head-picture" style={focus ? ({ "--focus": focus } as React.CSSProperties) : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} width={image.width} height={image.height} fetchPriority="high" />
        </div>
        </div>
      ) : null}
    </header>
  );
}
