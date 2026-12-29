import type { Chapter, MenuItem } from "@/content/menu";
import { artists, images, type ImageKey } from "@/content/images";
import { tiers, type TierId } from "@/content/tiers";
import { formatAmount } from "@/lib/price";

const people = { top: "3 artists", creative: "2 artists", director: "Dechen herself" };

/** The people you would be choosing, side by side. */
function Faces({ tier, large = false }: { tier: TierId; large?: boolean }) {
  return (
    <span className={large ? "faces faces-large" : "faces"}>
      {artists[tier].map((key) => {
        const img = images[large ? key : (`${key}Small` as ImageKey)];
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={key} src={img.src} alt={large ? img.alt : ""} width={img.width} height={img.height} loading="lazy" decoding="async" />
        );
      })}
    </span>
  );
}

/**
 * One category of the price list.
 *
 * Every service is a button: tapping it adds it to the customer's own list
 * (see Tray), which they send to the salon on WhatsApp. A service priced by
 * stylist shows its three prices as three choices, so nobody has to work out
 * what a column heading means.
 */
export function PriceList({ chapter }: { chapter: Chapter }) {
  return (
    <div className="price-list">
      {chapter.groups.map((group) => (
        <section className="price-group" key={group.title}>
          <h3>{group.title}</h3>
          {group.intro || group.note ? (
            <p className="price-intro">
              {[group.intro, group.note].filter(Boolean).join(" ")}
            </p>
          ) : null}
          <ul>
            {group.items.map((item) => (
              <Item
                key={item.name}
                item={item}
                group={group.title}
                chapter={chapter}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Item({
  item,
  group,
  chapter,
}: {
  item: MenuItem;
  group: string;
  chapter: Chapter;
}) {
  const id = `${chapter.slug}/${group}/${item.name}`;
  // "18 inch" and "Olive Oil" mean nothing on their own in a WhatsApp message.
  const context: Record<string, string> = {
    "Keratin Fusion Bond": `Keratin extensions, ${item.name}`,
    "Head Massage": `Head massage, ${item.name}`,
  };
  const spoken =
    context[group] ??
    (chapter.slug === "mens-hair" && !item.name.startsWith("Men")
      ? `${item.name} (men)`
      : item.name);
  const hit = `${item.name} ${group} ${chapter.name} ${item.note ?? ""}`
    .toLowerCase()
    .replace(/colour/g, "color")
    .replace(/make-?up/g, "makeup");

  if (item.price.kind === "tiered") {
    const { top, creative, director } = item.price;
    const amounts = { top, creative, director };
    return (
      <li className="price-tiered" data-hit={hit}>
        {group === item.name ? null : <p className="price-name">{item.name}</p>}
        {item.note ? <p className="price-note">{item.note}</p> : null}
        <div className="price-choices" role="group" aria-label={`${item.name}: choose your stylist`}>
          {tiers.map((tier) => (
            <button
              key={tier.id}
              type="button"
              aria-pressed="false"
              data-pick={`${id}/${tier.id}`}
              data-set={id}
              data-name={`${spoken}, ${tier.name}`}
              data-amount={amounts[tier.id]}
            >
              <span className="choice-text">
                <span>{tier.name}</span>
                <small>{people[tier.id]}</small>
                <strong>{formatAmount(amounts[tier.id])}</strong>
              </span>
              <Faces tier={tier.id} />
            </button>
          ))}
        </div>
      </li>
    );
  }

  const amount = item.price.kind === "flat" ? item.price.amount : 0;
  const unit = chapter.fromUnit && amount ? chapter.fromUnit : "";

  return (
    <li data-hit={hit}>
      <button
        type="button"
        className="price-row"
        aria-pressed="false"
        data-pick={id}
        data-name={spoken}
        data-amount={amount}
        data-unit={unit}
      >
        <span>
          <span className="price-name">{item.name}</span>
          {item.note ? <span className="price-note">{item.note}</span> : null}
        </span>
        <strong>
          {amount ? formatAmount(amount) : "Ask us"}
          {unit ? <small>{unit}</small> : null}
        </strong>
        <span className="price-tick" aria-hidden="true" />
      </button>
    </li>
  );
}

/** What the three stylist levels are, in one line each. */
export function StylistKey() {
  const lines = {
    top: "Everyday cuts, root touch-ups and styling.",
    creative: "Creative colour and precision cuts.",
    director: "Dechen herself. Big changes and colour correction.",
  };
  return (
    <details className="stylist-key">
      <summary>Meet the artists</summary>
      <dl>
      {tiers.map((tier) => (
        <div key={tier.id}>
          <dt>{tier.name}</dt>
          <dd>{lines[tier.id]}</dd>
          <dd>
            <Faces tier={tier.id} large />
          </dd>
        </div>
      ))}
      </dl>
    </details>
  );
}
