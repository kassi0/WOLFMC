import { html, React } from "../html.js";
import { maskCpf, maskDate, maskPhone, submitInscricao } from "../api.js";
import { AlertCircleIcon, CheckCircleIcon, SendIcon } from "../components/Icons.js";

const INITIAL_FORM = {
  nome: "",
  email: "",
  data_nascimento: "",
  cpf: "",
  telefone: "",
  tempo_habilitacao: 0,
  sem_habilitacao: false,
  motocicleta: "",
  porque_ser_wolf: "",
  aceita_armazenar: false,
  ciente: false,
};

export function InscricaoPage() {
  const [form, setForm] = React.useState(INITIAL_FORM);
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState("");

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSemHabilitacao = (checked) => {
    setForm((prev) => ({
      ...prev,
      sem_habilitacao: checked,
      tempo_habilitacao: checked ? 0 : prev.tempo_habilitacao,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const cpfDigits = form.cpf.replace(/\D/g, "");
    if (cpfDigits.length !== 11) {
      setError("Informe um CPF válido com 11 dígitos.");
      return;
    }
    if (!form.aceita_armazenar || !form.ciente) {
      setError("Marque as duas caixas de autorização e ciência para prosseguir.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        tempo_habilitacao: form.sem_habilitacao ? 0 : Number(form.tempo_habilitacao) || 0,
      };
      const res = await submitInscricao(payload);
      setResult(res);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message || "Não foi possível enviar a sua inscrição. Tente novamente.");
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
            src="/images/logo_wolf_supporter.png"
            alt="Wolf Supporter"
            className="subpage-emblem"
          />
          <div>
            <div className="sec-eyebrow">Processo Seletivo</div>
            <h1 className="sec-title sec-title--light">
              INSCRIÇÃO <span className="outlined">WOLF MC</span>
            </h1>
            <p className="sec-lead" style=${{ color: "var(--silver)" }}>
              Se você deseja fazer parte do Wolf Motorcycle Club, preencha o formulário abaixo e
              aguarde o nosso contato para entrevista.
            </p>
          </div>
        </div>
      </section>

      <section className="tema-claro section-pad" style=${{ paddingTop: "56px" }}>
        <div className="container" style=${{ maxWidth: "880px" }}>
          <div className="light-form-card">
            <form onSubmit=${handleSubmit}>
              <div className="form-grid">
                <div className="form-field full">
                  <label className="form-label" htmlFor="ins-nome">
                    Nome completo <span className="req">*</span>
                  </label>
                  <input
                    id="ins-nome"
                    type="text"
                    className="form-input"
                    placeholder="Insira o seu nome completo"
                    required
                    value=${form.nome}
                    onChange=${(e) => updateField("nome", e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ins-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="ins-email"
                    type="email"
                    className="form-input"
                    placeholder="voce@exemplo.com"
                    required
                    value=${form.email}
                    onChange=${(e) => updateField("email", e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ins-nasc">
                    Data de nascimento <span className="req">*</span>
                  </label>
                  <input
                    id="ins-nasc"
                    type="text"
                    inputMode="numeric"
                    className="form-input"
                    placeholder="dd/mm/aaaa"
                    maxLength="10"
                    required
                    value=${form.data_nascimento}
                    onChange=${(e) => updateField("data_nascimento", maskDate(e.target.value))}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ins-cpf">
                    CPF <span className="req">*</span>
                  </label>
                  <input
                    id="ins-cpf"
                    type="text"
                    inputMode="numeric"
                    className="form-input"
                    placeholder="000.000.000-00"
                    maxLength="14"
                    required
                    value=${form.cpf}
                    onChange=${(e) => updateField("cpf", maskCpf(e.target.value))}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ins-tel">
                    Telefone / WhatsApp <span className="req">*</span>
                  </label>
                  <input
                    id="ins-tel"
                    type="tel"
                    className="form-input"
                    placeholder="(71) 92323-2323"
                    maxLength="15"
                    required
                    value=${form.telefone}
                    onChange=${(e) => updateField("telefone", maskPhone(e.target.value))}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ins-cnh">
                    Tempo de habilitação para motos (anos)
                  </label>
                  <input
                    id="ins-cnh"
                    type="number"
                    min="0"
                    max="80"
                    className="form-input"
                    disabled=${form.sem_habilitacao}
                    value=${form.tempo_habilitacao}
                    onChange=${(e) => updateField("tempo_habilitacao", e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="ins-moto">
                    Motocicleta <span className="req">*</span>
                  </label>
                  <input
                    id="ins-moto"
                    type="text"
                    className="form-input"
                    placeholder="Marca e modelo da sua motocicleta"
                    required
                    value=${form.motocicleta}
                    onChange=${(e) => updateField("motocicleta", e.target.value)}
                  />
                </div>

                <div className="form-field full">
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked=${form.sem_habilitacao}
                      onChange=${(e) => handleSemHabilitacao(e.target.checked)}
                    />
                    <span>
                      Não tenho habilitação para motos mas estou no processo de tirar.
                    </span>
                  </label>
                </div>

                <div className="form-field full">
                  <label className="form-label" htmlFor="ins-motivo">
                    Por que quero ser um Wolf? <span className="req">*</span>
                  </label>
                  <textarea
                    id="ins-motivo"
                    className="form-textarea"
                    placeholder="Conte sobre você, sua trajetória no motociclismo e o que o motiva a integrar o Wolf MC..."
                    required
                    value=${form.porque_ser_wolf}
                    onChange=${(e) => updateField("porque_ser_wolf", e.target.value)}
                  ></textarea>
                </div>

                <div className="form-field full">
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      required
                      checked=${form.aceita_armazenar}
                      onChange=${(e) => updateField("aceita_armazenar", e.target.checked)}
                    />
                    <span>
                      Eu autorizo o Wolf Motorcycle Club a armazenar os meus dados pessoais e de contato.
                    </span>
                  </label>
                </div>

                <div className="form-field full">
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      required
                      checked=${form.ciente}
                      onChange=${(e) => updateField("ciente", e.target.checked)}
                    />
                    <span>
                      Estou ciente de que o preenchimento deste formulário não obriga o Wolf Motorcycle Club a aceitar-me como integrante.
                    </span>
                  </label>
                </div>
              </div>

              <div style=${{ marginTop: "26px", display: "flex", justifyContent: "flex-end" }}>
                <button type="submit" className="btn-editorial-crimson" disabled=${submitting}>
                  <${SendIcon} size=${18} />
                  <span>${submitting ? "Enviando inscrição..." : "Enviar Inscrição"}</span>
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
