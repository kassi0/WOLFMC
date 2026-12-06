import { html, React } from "../html.js";
import { ArrowRightIcon, ArrowUpIcon, CalendarIcon, XIcon } from "./Icons.js";

export function FloatingWidgets({ clubInfo, onOpenEnlist, onNavigate }) {
  const [scrollPct, setScrollPct] = React.useState(0);
  const [showToTop, setShowToTop] = React.useState(false);
  const [promoOpen, setPromoOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0;
      setScrollPct(pct);
      setShowToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { next_event, address } = clubInfo;

  return html`
    <div>
      <div className="scroll-progress" style=${{ width: `${scrollPct}%` }} aria-hidden="true"></div>

      <button
        type="button"
        className="side-promo-tab"
        onClick=${() => setPromoOpen((prev) => !prev)}
      >
        ${next_event.title} • 14/03
      </button>

      ${promoOpen &&
      html`
        <aside className="side-promo-card" aria-label="Próximo evento no Covil">
          <div style=${{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <span
              style=${{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "var(--accent-hover)",
                fontFamily: "var(--font-cond)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              <${CalendarIcon} size=${14} />
              Próximo Evento
            </span>
            <button
              type="button"
              onClick=${() => setPromoOpen(false)}
              aria-label="Fechar aviso de evento"
              style=${{ background: "transparent", border: "none", color: "#fff", cursor: "pointer" }}
            >
              <${XIcon} size=${16} />
            </button>
          </div>
          <strong style=${{ display: "block", fontFamily: "var(--font-hero)", fontSize: "1.35rem", letterSpacing: "0.04em" }}>
            ${next_event.title}
          </strong>
          <p style=${{ color: "#d4d4d8", fontSize: "0.9rem", margin: "4px 0 8px" }}>
            ${next_event.subtitle}
          </p>
          <p style=${{ color: "var(--accent-hover)", fontFamily: "var(--font-mono)", fontSize: "0.78rem", marginBottom: "12px" }}>
            ${next_event.date_label}
          </p>
          <a
            href=${address.maps_link_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-crimson"
            style=${{ width: "100%", justifyContent: "center", padding: "10px 14px", fontSize: "0.84rem" }}
          >
            <span>Ver Rota no Mapa</span>
            <${ArrowRightIcon} size=${14} />
          </a>
        </aside>
      `}

      <button
        type="button"
        className=${`to-top-btn ${showToTop ? "visible" : ""}`}
        aria-label="Voltar ao topo"
        onClick=${() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <${ArrowUpIcon} size=${18} />
      </button>

      <button
        type="button"
        className="floating-cta"
        onClick=${() => (onOpenEnlist ? onOpenEnlist() : onNavigate("/inscricao"))}
      >
        <img src="/images/wolfmc.png" alt="" />
        <span>Seja um Wolf</span>
      </button>
    </div>
  `;
}
