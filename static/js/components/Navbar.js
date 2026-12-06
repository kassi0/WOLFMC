import { html, React } from "../html.js";
import { ArrowRightIcon, MenuIcon, XIcon } from "./Icons.js";

const NAV_ITEMS = [
  { type: "section", target: "o-moto-clube", label: "O Moto Clube" },
  { type: "section", target: "historia", label: "História" },
  { type: "section", target: "covil", label: "O Covil" },
  { type: "section", target: "eventos", label: "Eventos" },
  { type: "route", target: "/contato", label: "Contato" },
];

export function Navbar({ currentPath, onNavigate, onScrollSection }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);
    if (item.type === "route") {
      onNavigate(item.target);
    } else {
      onScrollSection(item.target);
    }
  };

  const handleRoute = (e, path) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return html`
    <header className=${`navbar ${isScrolled || currentPath !== "/" ? "is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a
          href="/"
          className="brand-link"
          onClick=${(e) => handleRoute(e, "/")}
          aria-label="Wolf Motorcycle Club - Página Inicial"
        >
          <img
            src="/images/wolfmc.png"
            alt="Brasão Wolf Motorcycle Club"
            className="brand-logo"
          />
          <div>
            <span className="brand-wordmark">WOLF MC</span>
            <span className="brand-sub">WFFW • Support 23 • Est. 2014</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          ${NAV_ITEMS.map((item) => {
            const href = item.type === "route" ? item.target : `/#${item.target}`;
            const isActive = item.type === "route" && currentPath === item.target;
            return html`
              <a
                key=${item.target}
                href=${href}
                className=${`nav-link ${isActive ? "active" : ""}`}
                onClick=${(e) => handleLink(e, item)}
              >
                ${item.label}
              </a>
            `;
          })}
        </nav>

        <div className="nav-right">
          <a
            href="/inscricao"
            className="nav-box-cta"
            onClick=${(e) => handleRoute(e, "/inscricao")}
          >
            <span>Inscrição</span>
            <${ArrowRightIcon} size=${15} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label=${mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded=${mobileOpen}
            onClick=${() => setMobileOpen((prev) => !prev)}
          >
            ${mobileOpen ? html`<${XIcon} size=${20} />` : html`<${MenuIcon} size=${20} />`}
          </button>
        </div>
      </div>

      <div className=${`mobile-drawer ${mobileOpen ? "open" : ""}`}>
        ${NAV_ITEMS.map((item) => {
          const href = item.type === "route" ? item.target : `/#${item.target}`;
          const isActive = item.type === "route" && currentPath === item.target;
          return html`
            <a
              key=${item.target}
              href=${href}
              className=${`nav-link ${isActive ? "active" : ""}`}
              onClick=${(e) => handleLink(e, item)}
            >
              ${item.label}
            </a>
          `;
        })}
        <a
          href="/inscricao"
          className="btn-editorial-crimson"
          onClick=${(e) => handleRoute(e, "/inscricao")}
        >
          <span>Quero Fazer Parte</span>
          <${ArrowRightIcon} size=${16} />
        </a>
      </div>
    </header>
  `;
}
