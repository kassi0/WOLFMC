import { html, React } from "../html.js";
import { maskPhone, submitContato } from "../api.js";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  SendIcon,
  XIcon,
} from "./Icons.js";

const INITIAL_FORM = {
  nome: "",
  email: "",
  whatsapp: "",
  mensagem: "",
};

export function EnlistModal({ isOpen, onClose, onGoInscricao }) {
  const [form, setForm] = React.useState(INITIAL_FORM);
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setSubmitting(true);

    try {
      const res = await submitContato({
        ...form,
        mensagem: `[Interesse em Alistamento Wolf MC]\n${form.mensagem}`,
      });
      setResult(res);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message || "Não foi possível enviar sua mensagem.");
    } finally {
      setSubmitting(false);
    }
  };

  return html`
    <div
      className="wolf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enlist-modal-title"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="wolf-modal-card">
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Fechar janela"
          onClick=${onClose}
        >
          <${XIcon} size=${18} />
        </button>

        <div className="modal-status-dot">Alistamento aberto</div>

        <div style=${{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "14px" }}>
          <img src="/images/wolfmc.png" alt="Wolf MC" style=${{ width: "54px", height: "auto" }} />
          <div>
            <h2
              id="enlist-modal-title"
              className="sec-title"
              style=${{ fontSize: "2rem", lineHeight: 1.05 }}
            >
              SEJA UM <span className="outlined">WOLF</span>
            </h2>
            <p style=${{ color: "var(--ink-muted)", fontSize: "0.94rem" }}>
              Fale direto com o clube ou acesse a ficha completa de inscrição.
            </p>
          </div>
        </div>

        <div style=${{ marginBottom: "20px" }}>
          <button
            type="button"
            className="btn-editorial-dark"
            style=${{ width: "100%", justifyContent: "space-between" }}
            onClick=${() => {
              onClose();
              onGoInscricao();
            }}
          >
            <span>Abrir Ficha Completa de Inscrição</span>
            <${ArrowRightIcon} size=${16} />
          </button>
        </div>

        <form onSubmit=${handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label" htmlFor="mod-nome">
                Nome <span className="req">*</span>
              </label>
              <input
                id="mod-nome"
                type="text"
                className="form-input"
                placeholder="Seu nome"
                required
                value=${form.nome}
                onChange=${(e) => updateField("nome", e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="mod-email">
                Email <span className="req">*</span>
              </label>
              <input
                id="mod-email"
                type="email"
                className="form-input"
                placeholder="voce@exemplo.com"
                required
                value=${form.email}
                onChange=${(e) => updateField("email", e.target.value)}
              />
            </div>

            <div className="form-field full">
              <label className="form-label" htmlFor="mod-whats">
                WhatsApp <span className="req">*</span>
              </label>
              <input
                id="mod-whats"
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
              <label className="form-label" htmlFor="mod-msg">
                Sua Moto & Mensagem <span className="req">*</span>
              </label>
              <textarea
                id="mod-msg"
                className="form-textarea"
                style=${{ minHeight: "90px" }}
                placeholder="Conte sua cidade, motocicleta e interesse em conhecer o Covil..."
                required
                value=${form.mensagem}
                onChange=${(e) => updateField("mensagem", e.target.value)}
              ></textarea>
            </div>
          </div>

          <div style=${{ marginTop: "18px" }}>
            <button
              type="submit"
              className="btn-editorial-crimson"
              style=${{ width: "100%", justifyContent: "center" }}
              disabled=${submitting}
            >
              <${SendIcon} size=${16} />
              <span>${submitting ? "Enviando..." : "Quero Fazer Parte"}</span>
            </button>
          </div>
        </form>

        ${result &&
        html`
          <div className="alert alert-success" role="status">
            <${CheckCircleIcon} size=${20} />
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
            <${AlertCircleIcon} size=${20} />
            <div>${error}</div>
          </div>
        `}
      </div>
    </div>
  `;
}
