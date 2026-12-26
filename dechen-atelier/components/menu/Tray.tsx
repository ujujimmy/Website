import { brand } from "@/content/brand";

/** The customer's own list. Empty and hidden until something is picked. */
export function Tray() {
  return (
    <aside
      id="tray"
      aria-label="Your services"
      data-wa={`https://wa.me/${brand.contact.whatsapp}`}
      inert
    >
      <div className="tray-sheet">
        <div>
          <ul data-tray-list />
          <button type="button" data-tray-clear>
            Clear all
          </button>
        </div>
      </div>
      <div className="tray-bar">
        <button type="button" data-tray-more aria-expanded="false">
          <span data-tray-count />
          <strong data-tray-sum aria-live="polite" />
          <span className="tray-hint">Estimate, before tax</span>
        </button>
        <a data-tray-send className="btn btn-light" target="_blank" rel="noopener noreferrer" href="/visit">
          Send on WhatsApp
        </a>
      </div>
    </aside>
  );
}
