import { html } from "../html.js";
import { CalendarIcon, FacebookIcon, InstagramIcon, MapPinIcon } from "./Icons.js";

export function Footer({ clubInfo, onNavigate, onScrollSection }) {
  const { address, next_event, socials, copyright } = clubInfo;

  const goRoute = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  const goSec = (e, sec) => {
    e.preventDefault();
    onScrollSection(sec);
  };

  return html`
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="/" className="brand-link" onClick=${(e) => goRoute(e, "/")}>
              <img src="/images/wolfmc.png" alt="Wolf MC" className="brand-logo" />
              <div>
                <span className="brand-wordmark">WOLF MC</span>
                <span className="brand-sub">Salvador • Lauro de Freitas - BA</span>
              </div>
            </a>

            <p style=${{ color: "var(--text-light-muted)", marginTop: "16px", maxWidth: "360px", fontSize: "0.94rem" }}>
              Fundado em 2014 em Salvador-BA, seguindo as linhas tradicionais do motociclismo
              internacional: irmandade, lealdade, disciplina e família.
            </p>

            <p
              style=${{
                display: "flex",
                gap: "8px",
                alignItems: "flex-start",
                color: "var(--text-light-muted)",
                marginTop: "14px",
                fontSize: "0.88rem",
              }}
            >
              <${MapPinIcon} size=${17} />
              <span>
                ${address.street} • ${address.neighborhood}, ${address.city}-${address.state} • CEP ${address.cep}
              </span>
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Navegação</h4>
            <div className="footer-links-col">
              <a href="/#o-moto-clube" className="footer-link" onClick=${(e) => goSec(e, "o-moto-clube")}>
                O Moto Clube
              </a>
              <a href="/#historia" className="footer-link" onClick=${(e) => goSec(e, "historia")}>
                Nossa História
              </a>
              <a href="/#covil" className="footer-link" onClick=${(e) => goSec(e, "covil")}>
                Sede Covil
              </a>
              <a href="/#eventos" className="footer-link" onClick=${(e) => goSec(e, "eventos")}>
                Eventos
              </a>
              <a href="/inscricao" className="footer-link" onClick=${(e) => goRoute(e, "/inscricao")}>
                Inscrição
              </a>
              <a href="/contato" className="footer-link" onClick=${(e) => goRoute(e, "/contato")}>
                Contato
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Comunidade & Agenda</h4>
            <div className="footer-links-col" style=${{ marginBottom: "18px" }}>
              <a
                href=${socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style=${{ display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <${InstagramIcon} size=${16} />
                <span>Instagram @wolfmotoclube</span>
              </a>
              <a
                href=${socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style=${{ display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                <${FacebookIcon} size=${16} />
                <span>Facebook /wolfmotoclube</span>
              </a>
            </div>

            <div
              style=${{
                padding: "14px 16px",
                background: "rgba(220, 38, 38, 0.1)",
                border: "1px solid rgba(220, 38, 38, 0.35)",
              }}
            >
              <strong style=${{ display: "block", fontSize: "0.95rem", color: "#fff" }}>
                ${next_event.title} — ${next_event.subtitle}
              </strong>
              <span
                style=${{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "6px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: "var(--accent-hover)",
                }}
              >
                <${CalendarIcon} size=${14} />
                ${next_event.date_label}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>${copyright}</span>
          <span>WFFW • Support 23 • Wolf Forever Forever Wolf</span>
        </div>
      </div>
    </footer>
  `;
}
