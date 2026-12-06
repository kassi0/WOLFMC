import { html, React } from "../html.js";
import { maskPhone, submitContato } from "../api.js";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  MapPinIcon,
  SendIcon,
} from "../components/Icons.js";

const INITIAL_CONTACT = {
  nome: "",
  email: "",
  whatsapp: "",
  mensagem: "",
};

export function ContatoPage({ clubInfo }) {
  const [form, setForm] = React.useState(INITIAL_CONTACT);
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");

  const { address, socials } = clubInfo;

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setSubmitting(true);

    try {
      const res = await submitContato(form);
      setResult(res);
      setForm(INITIAL_CONTACT);
    } catch (err) {
      setError(err.message || "Não foi possível enviar a sua mensagem. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return html`
    <main>
      <section className="subpage-hero">
        <div className="subpage-hero-bg" aria-hidden="true"></div>
        <div className="container subpage-hero-inner">
          <img
            src="/images/lobo_uivando.png"
            alt="Lobo uivando Wolf MC"
            className="subpage-emblem"
          />
          <div>
            <div className="sec-eyebrow">Canal Direto</div>
            <h1 className="sec-title sec-title--light">
              FALE COM O <span className="outlined">WOLF MC</span>
            </h1>
            <p className="sec-lead" style=${{ color: "var(--silver)" }}>
              Tem alguma dúvida sobre o clube ou gostaria de enviar uma mensagem? Utilize o
              formulário ou visite nosso Covil em Ipitanga.
            </p>
          </div>
        </div>
      </section>

      <section className="tema-claro section-pad" style=${{ paddingTop: "56px" }}>
        <div className="container contact-editorial">
          <div>
            <div className="light-form-card">
              <div className="sec-eyebrow">Sede & Redes Sociais</div>
              <h2 className="sec-title" style=${{ fontSize: "2.1rem", marginBottom: "10px" }}>
                VISITE O <span className="outlined">COVIL</span>
              </h2>
              <p style=${{ color: "var(--ink-muted)", fontSize: "0.96rem" }}>
                Siga-nos nas redes sociais para acompanhar eventos, passeios e o dia a dia do clube.
              </p>

              <div className="arrow-links-list">
                <a
                  href=${socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link-row"
                >
                  <span>Instagram • @wolfmotoclube</span>
                  <${ArrowRightIcon} size=${18} />
                </a>
                <a
                  href=${socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link-row"
                >
                  <span>Facebook • /wolfmotoclube</span>
                  <${ArrowRightIcon} size=${18} />
                </a>
              </div>

              <div
                style=${{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  padding: "14px",
                  background: "#fafaf9",
                  border: "1px solid var(--border-light)",
                }}
              >
                <${MapPinIcon} size=${20} />
                <div>
                  <strong style=${{ display: "block", fontSize: "0.96rem" }}>${address.street}</strong>
                  <span style=${{ fontSize: "0.88rem", color: "var(--ink-muted)" }}>
                    ${address.neighborhood} • ${address.city} - ${address.state} • CEP ${address.cep}
                  </span>
                </div>
              </div>

              <div className="map-frame">
                <iframe
                  title="Localização do Covil Wolf Motorcycle Club"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src=${address.maps_embed_url}
                ></iframe>
              </div>
            </div>
          </div>

          <div className="light-form-card">
            <div className="sec-eyebrow">Mensagem</div>
            <h2 className="sec-title" style=${{ fontSize: "2.1rem", marginBottom: "20px" }}>
              CONTATO <span className="outlined">DIRETO</span>
            </h2>

            <form onSubmit=${handleSubmit}>
              <div className="form-grid">
                <div className="form-field full">
                  <label className="form-label" htmlFor="cnt-nome">
                    Nome <span className="req">*</span>
                  </label>
                  <input
                    id="cnt-nome"
                    type="text"
                    className="form-input"
                    placeholder="Seu nome"
                    required
                    value=${form.nome}
                    onChange=${(e) => updateField("nome", e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="cnt-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="cnt-email"
                    type="email"
                    className="form-input"
                    placeholder="voce@exemplo.com"
                    required
                    value=${form.email}
                    onChange=${(e) => updateField("email", e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="cnt-whats">
                    WhatsApp <span className="req">*</span>
                  </label>
                  <input
                    id="cnt-whats"
                    type="tel"
                    className="form-input"
                    placeholder="(71) 92323-2323"
                    maxLength="15"
                    required
                    value=${form.whatsapp}
                    onChange=${(e) => updateField("whatsapp", maskPhone(e.target.value))}
                  />
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="cnt-msg">
                    Mensagem <span className="req">*</span>
                  </label>
                  <textarea
                    id="cnt-msg"
                    className="form-textarea"
                    placeholder="Escreva sua mensagem para o Wolf Motorcycle Club..."
                    required
                    value=${form.mensagem}
                    onChange=${(e) => updateField("mensagem", e.target.value)}
                  ></textarea>
                </div>
              </div>

              <div style=${{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
                <button type="submit" className="btn-editorial-crimson" disabled=${submitting}>
                  <${SendIcon} size=${18} />
                  <span>${submitting ? "Enviando..." : "Enviar Mensagem"}</span>
                </button>
              </div>
            </form>

            ${result &&
            html`
              <div className="alert alert-success" role="status">
                <${CheckCircleIcon} size=${22} />
                <div>
                  <strong>${result.message}</strong>
                  <div>
                    <span className="protocol-badge">Protocolo: ${result.protocol}</span>
                  </div>
                </div>
              </div>
            `}

            ${error &&
            html`
              <div className="alert alert-error" role="alert">
                <${AlertCircleIcon} size=${22} />
                <div>${error}</div>
              </div>
            `}
          </div>
        </div>
      </section>
    </main>
  `;
}
