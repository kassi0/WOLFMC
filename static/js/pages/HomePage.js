import { html, React } from "../html.js";
import { maskPhone, submitContato } from "../api.js";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  SendIcon,
  ShieldIcon,
} from "../components/Icons.js";

const HERO_SLIDES = [
  {
    id: 0,
    image: "/images/wolfmc-wallpaper-site.png",
    eyebrow: "EST. 2014 • SALVADOR / LAURO DE FREITAS · BA",
    line1: "WOLF MOTORCYCLE",
    line2: "CLUB",
    badgeLg: "QUER FAZER PARTE DA FAMÍLIA?",
    badgeSm: "WFFW • SUPPORT 23 • TRADIÇÃO SOBRE DUAS RODAS",
    ctaLabel: "Inscreva-se Agora",
    action: "inscricao",
  },
  {
    id: 1,
    image: "/images/sede.jpg",
    eyebrow: "DESDE 2019 • PRAIA DE IPITANGA · LAURO DE FREITAS",
    line1: "NOSSA CASA,",
    line2: "O COVIL",
    badgeLg: "ROCK 'N ROLL, SINUCA E IRMANDADE",
    badgeSm: "RUA WALTER DA SILVA MAIA, 442 • IPITANGA",
    ctaLabel: "Conheça o Covil",
    action: "scroll:covil",
  },
  {
    id: 2,
    image: "/images/wffw.jpg",
    eyebrow: "14/03 • A PARTIR DAS 13H · COVIL IPITANGA",
    line1: "OPEN COVIL",
    line2: "ANIVERSÁRIO",
    badgeLg: "ANIVERSÁRIO DO PRESIDENTE",
    badgeSm: "ABERTO PARA IRMÃOS, VISITANTES E AMIGOS",
    ctaLabel: "Confirmar Presença / Contato",
    action: "contato",
  },
];

const ROMAN_NUMERALS = ["I", "II", "III", "IV"];

const TIMELINE_ITEMS = [
  {
    year: "2014",
    heading: "A Fundação em Salvador-BA",
    paragraphs: [
      "O Wolf Motorcycle Club nasceu em Salvador-BA, seguindo as linhas tradicionais do motociclismo internacional.",
      "Desde o primeiro dia, o clube firmou seus pilares na irmandade verdadeira, lealdade, disciplina e no respeito à vida sobre uma motocicleta.",
    ],
    note: "Fundação oficial do Wolf MC • Salvador - Bahia",
    image: "/images/wolfmc.png",
    contain: true,
  },
  {
    year: "2016",
    heading: "Sede Vale dos Lagos",
    paragraphs: [
      "Durante 3 anos intensos de estrada e fortalecimento da matilha, nossa primeira casa ficou conhecida como Sede Vale dos Lagos.",
      "Ali consolidamos nossos encontros semanais, amizades entre motoclubes e a identidade da família Wolf na Bahia.",
    ],
    note: "Três anos de irmandade na primeira sede oficial",
    image: "/images/logo_wolf_supporter.png",
    contain: true,
  },
  {
    year: "2019",
    heading: "Inauguração do Covil em Ipitanga",
    paragraphs: [
      "Em 2019 inauguramos a sede atual, o nosso Covil, localizada na praia de Ipitanga, em Lauro de Freitas - BA.",
      "Um espaço planejado para receber integrantes e visitantes com segurança, estacionamento privativo, sinuca, bom rock 'n roll, comidas gostosas e bebidas geladas.",
    ],
    note: "Rua Walter da Silva Maia, 442 • Praia de Ipitanga",
    image: "/images/sede.jpg",
    contain: false,
  },
  {
    year: "HOJE",
    heading: "WFFW • Support 23",
    paragraphs: [
      "Seguimos rodando com disciplina, honrando as cores do brasão e mantendo as portas do Covil abertas para motociclistas que compartilham dos mesmos valores.",
      "Se você deseja vestir essa história, o processo de inscrição e entrevista está aberto.",
    ],
    note: "Wolf Forever Forever Wolf • Tradição que atravessa gerações",
    image: "/images/wffw.jpg",
    contain: false,
  },
];

export function HomePage({ clubInfo, onNavigate, onScrollSection, onOpenEnlist }) {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const [contactForm, setContactForm] = React.useState({
    nome: "",
    email: "",
    whatsapp: "",
    mensagem: "",
  });
  const [sending, setSending] = React.useState(false);
  const [contactResult, setContactResult] = React.useState(null);
  const [contactError, setContactError] = React.useState("");

  React.useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused]);

  React.useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];
  const { address, next_event, values, amenities, socials } = clubInfo;

  const handleHeroAction = (action) => {
    if (action === "inscricao") {
      onNavigate("/inscricao");
    } else if (action === "contato") {
      onNavigate("/contato");
    } else if (action.startsWith("scroll:")) {
      onScrollSection(action.replace("scroll:", ""));
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError("");
    setContactResult(null);
    setSending(true);
    try {
      const res = await submitContato(contactForm);
      setContactResult(res);
      setContactForm({ nome: "", email: "", whatsapp: "", mensagem: "" });
    } catch (err) {
      setContactError(err.message || "Não foi possível enviar sua mensagem.");
    } finally {
      setSending(false);
    }
  };

  return html`
    <main>
      <!-- HERO CAROUSEL -->
      <section className="hero-carousel" aria-label="Destaques do Wolf Motorcycle Club">
        ${HERO_SLIDES.map(
          (slide, idx) => html`
            <div
              key=${slide.id}
              className=${`hero-slide ${idx === activeSlide ? "is-active" : ""}`}
              aria-hidden=${idx !== activeSlide}
            >
              <img src=${slide.image} alt=${slide.line1} className="hero-slide-img" />
            </div>
          `
        )}
        <div className="hero-scrim" aria-hidden="true"></div>

        <div className="container hero-inner">
          <div className="hero-editorial-grid">
            <div style=${{ maxWidth: "740px" }}>
              <div className="hero-eyebrow">${currentSlide.eyebrow}</div>
              <h1 className="hero-headline">
                ${currentSlide.line1}
                <span className="line-outline">${currentSlide.line2}</span>
              </h1>
              <div className="hero-badges">
                <span className="hero-badge-lg">${currentSlide.badgeLg}</span>
                <span className="hero-badge-sm">${currentSlide.badgeSm}</span>
              </div>
              <div style=${{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  className="hero-ghost-btn"
                  onClick=${() => handleHeroAction(currentSlide.action)}
                >
                  <span>${currentSlide.ctaLabel}</span>
                  <${ArrowRightIcon} size=${16} />
                </button>
                <button
                  type="button"
                  className="hero-ghost-btn"
                  style=${{ borderColor: "rgba(220, 38, 38, 0.7)" }}
                  onClick=${onOpenEnlist}
                >
                  <span>Seja um Wolf</span>
                </button>
              </div>
            </div>

            <div className="hero-crest-float">
              <img src="/images/wolfmc.png" alt="Brasão Wolf Motorcycle Club" />
              <strong>WFFW</strong>
              <span>Support ${clubInfo.support_number} • Bahia</span>
            </div>
          </div>

          <div className="hero-controls-bar">
            <div className="hero-controls-left">
              <button
                type="button"
                className="hero-circle-btn"
                aria-label="Slide anterior"
                onClick=${() =>
                  setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
              >
                <${ChevronLeftIcon} size=${18} />
              </button>

              <div className="hero-dashes" role="tablist" aria-label="Selecionar destaque">
                ${HERO_SLIDES.map(
                  (s, idx) => html`
                    <button
                      key=${s.id}
                      type="button"
                      role="tab"
                      aria-selected=${idx === activeSlide}
                      aria-label=${`Slide ${idx + 1}`}
                      className=${`hero-dash ${idx === activeSlide ? "is-active" : ""}`}
                      onClick=${() => setActiveSlide(idx)}
                    ></button>
                  `
                )}
              </div>

              <button
                type="button"
                className="hero-circle-btn"
                aria-label="Próximo slide"
                onClick=${() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              >
                <${ChevronRightIcon} size=${18} />
              </button>

              <button
                type="button"
                className="hero-circle-btn"
                aria-label=${paused ? "Retomar carrossel" : "Pausar carrossel"}
                onClick=${() => setPaused((p) => !p)}
              >
                ${paused ? html`<${PlayIcon} size=${15} />` : html`<${PauseIcon} size=${15} />`}
              </button>
            </div>

            <div className="hero-counter">
              0${activeSlide + 1} / 0${HERO_SLIDES.length}
            </div>
          </div>
        </div>
      </section>

      <!-- STATS STRIP -->
      <section className="stats-band" aria-label="Marcos do clube">
        <div className="container stats-grid">
          <div className="stat-cell">
            <span className="stat-num crimson">${clubInfo.founded_year}</span>
            <span className="stat-caption">Fundação em Salvador-BA</span>
          </div>
          <div className="stat-cell">
            <span className="stat-num">${clubInfo.covil_year}</span>
            <span className="stat-caption">Sede Covil • Praia de Ipitanga</span>
          </div>
          <div className="stat-cell">
            <span className="stat-num crimson">WFFW</span>
            <span className="stat-caption">Irmandade & Tradição Internacional</span>
          </div>
          <div className="stat-cell">
            <span className="stat-num">${clubInfo.support_number}</span>
            <span className="stat-caption">Support Wolf Motorcycle Club</span>
          </div>
        </div>
      </section>

      <!-- 01: O MOTO CLUBE -->
      <section id="o-moto-clube" className="tema-claro section-pad">
        <div className="container">
          <div className="sec-header reveal">
            <div className="sec-eyebrow">01</div>
            <h2 className="sec-title">
              O MOTO <span className="outlined">CLUBE</span>
            </h2>
            <p className="sec-lead">
              Tradição motociclística internacional construída sobre respeito, estrada e família.
            </p>
          </div>

          <div className="club-grid">
            <div className="editorial-prose reveal">
              <p>
                O <strong>${clubInfo.name}</strong> nasceu em ${clubInfo.founded_city}, no ano de ${clubInfo.founded_year}, e segue as linhas tradicionais do motociclismo
                internacional.
              </p>
              <p>
                Mais do que reunir apaixonados por motocicletas, cultivamos o companheirismo nas
                estradas, a responsabilidade dentro e fora do clube e a presença ativa na nossa
                sede em Ipitanga.
              </p>
              <blockquote className="editorial-quote">
                “Irmandade, lealdade, disciplina, família e, claro, a vida sobre uma motocicleta.”
              </blockquote>
              <div style=${{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  className="btn-editorial-dark"
                  onClick=${() => onNavigate("/inscricao")}
                >
                  <span>Venha Fazer Parte</span>
                  <${ArrowRightIcon} size=${16} />
                </button>
                <button type="button" className="btn-editorial-crimson" onClick=${onOpenEnlist}>
                  <span>Alistamento Rápido</span>
                </button>
              </div>
            </div>

            <div className="pillars-stack reveal">
              ${values.map(
                (val, idx) => html`
                  <article key=${val.id} className="pillar-card">
                    <span className="pillar-roman">${ROMAN_NUMERALS[idx] || "I"}</span>
                    <div>
                      <h3 className="pillar-title">${val.title}</h3>
                      <p className="pillar-desc">${val.description}</p>
                    </div>
                  </article>
                `
              )}
            </div>
          </div>
        </div>
      </section>

      <!-- 02: NOSSA HISTORIA -->
      <section id="historia" className="tema-claro--alt history-section section-pad">
        <div className="history-bg" aria-hidden="true"></div>
        <div className="container" style=${{ position: "relative", zIndex: 2 }}>
          <div className="sec-header reveal">
            <div className="sec-eyebrow">02</div>
            <h2 className="sec-title">
              NOSSA <span className="outlined">HISTÓRIA</span>
            </h2>
            <p className="sec-lead">
              Da primeira sede no Vale dos Lagos ao Covil na Praia de Ipitanga.
            </p>
          </div>

          <div className="timeline">
            ${TIMELINE_ITEMS.map(
              (item) => html`
                <article key=${item.year} className="tl-item reveal">
                  <div className="tl-year">${item.year}</div>
                  <div className="tl-body">
                    <h3 className="tl-heading">${item.heading}</h3>
                    ${item.paragraphs.map((p, i) => html`<p key=${i}>${p}</p>`)}
                    <div className="tl-note">${item.note}</div>
                  </div>
                  <figure className=${`tl-figure ${item.contain ? "tl-figure--contain" : ""}`}>
                    <img src=${item.image} alt=${item.heading} />
                  </figure>
                </article>
              `
            )}
          </div>
        </div>
      </section>

      <!-- 03: O COVIL (DARK SECTION) -->
      <section id="covil" className="covil-dark section-pad">
        <div className="covil-dark-bg" aria-hidden="true"></div>
        <div className="container" style=${{ position: "relative", zIndex: 2 }}>
          <div className="sec-header reveal">
            <div className="sec-eyebrow">03</div>
            <h2 className="sec-title sec-title--light">
              NOSSO <span className="outlined">COVIL</span>
            </h2>
            <p className="sec-lead" style=${{ color: "var(--text-light-muted)" }}>
              Infraestrutura completa na Praia de Ipitanga para receber integrantes, irmãos de estrada e visitantes.
            </p>
          </div>

          <div className="covil-grid">
            <div className="covil-photo-box reveal">
              <img src="/images/sede.jpg" alt="Sede Covil do Wolf Motorcycle Club em Ipitanga" />
              <div className="covil-photo-tag">Praia de Ipitanga • Desde 2019</div>
            </div>

            <div className="reveal">
              <p style=${{ color: "var(--silver)", fontSize: "1.05rem" }}>
                ${clubInfo.covil_summary}
              </p>

              <div className="amenities-stack">
                ${amenities.map(
                  (item) => html`
                    <div key=${item} className="amenity-box">
                      <${MusicIcon} size=${18} />
                      <span>${item}</span>
                    </div>
                  `
                )}
                <div className="amenity-box">
                  <${ShieldIcon} size=${18} />
                  <span>Ambiente Familiar</span>
                </div>
              </div>

              <div className="covil-address-strip">
                <div>
                  <strong style=${{ display: "block", fontSize: "1rem", color: "#fff" }}>
                    ${address.street} — ${address.neighborhood}
                  </strong>
                  <span style=${{ fontSize: "0.88rem", color: "var(--text-light-muted)" }}>
                    ${address.city} - ${address.state} • CEP ${address.cep}
                  </span>
                </div>
                <a
                  href=${address.maps_link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-crimson"
                  style=${{ padding: "11px 18px", fontSize: "0.84rem" }}
                >
                  <span>Mapa</span>
                  <${ExternalLinkIcon} size=${15} />
                </a>
              </div>
            </div>
          </div>

          <div className="covil-divider" aria-hidden="true">
            <span className="covil-diamond"></span>
          </div>
        </div>
      </section>

      <!-- 04: AGENDA & EVENTOS -->
      <section id="eventos" className="tema-claro section-pad">
        <div className="container">
          <div className="sec-header reveal">
            <div className="sec-eyebrow">04</div>
            <h2 className="sec-title">
              AGENDA & <span className="outlined">EVENTOS</span>
            </h2>
            <p className="sec-lead">
              Acompanhe os encontros oficiais do clube e venha conhecer nossa casa em Ipitanga.
            </p>
          </div>

          <div className="events-grid">
            <article className="event-spotlight-card reveal">
              <div>
                <span className="event-pill">
                  <${CalendarIcon} size=${14} />
                  Próximo Evento
                </span>
                <h3 className="event-spotlight-title">${next_event.title}</h3>
                <p style=${{ color: "#d4d4d8", fontSize: "1.1rem", marginTop: "8px" }}>
                  ${next_event.subtitle}
                </p>
                <p
                  style=${{
                    marginTop: "16px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.9rem",
                    color: "var(--accent-hover)",
                  }}
                >
                  ${next_event.date_label}
                </p>
                <p style=${{ marginTop: "6px", fontSize: "0.9rem", color: "#a1a1aa" }}>
                  ${next_event.location}
                </p>
              </div>

              <div style=${{ marginTop: "24px" }}>
                <a
                  href=${address.maps_link_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-crimson"
                >
                  <span>Como Chegar ao Covil</span>
                  <${ExternalLinkIcon} size=${15} />
                </a>
              </div>
            </article>

            <article className="event-info-card reveal">
              <div>
                <div className="event-info-meta">Visitação • Ipitanga</div>
                <h3>Portas Abertas no Covil</h3>
                <p>
                  Motociclistas, motoclubes irmãos e amigos são bem-vindos para curtir boa música,
                  sinuca, comidas e bebidas geladas em um ambiente seguro.
                </p>
              </div>
              <a
                href="/contato"
                className="link-underlined"
                onClick=${(e) => {
                  e.preventDefault();
                  onNavigate("/contato");
                }}
              >
                <span>Enviar Mensagem</span>
                <${ArrowRightIcon} size=${14} />
              </a>
            </article>

            <article className="event-info-card reveal">
              <div>
                <div className="event-info-meta">Admissão • Wolf MC</div>
                <h3>Processo de Inscrição</h3>
                <p>
                  Quer fazer parte dessa família? Preencha nosso formulário oficial com seus dados e
                  história no motociclismo para agendarmos uma entrevista.
                </p>
              </div>
              <a
                href="/inscricao"
                className="link-underlined"
                onClick=${(e) => {
                  e.preventDefault();
                  onNavigate("/inscricao");
                }}
              >
                <span>Acessar Inscrição</span>
                <${ArrowRightIcon} size=${14} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- 05: CONTATO / JUNTE-SE A NOS -->
      <section id="contato" className="tema-claro--alt section-pad">
        <div className="container">
          <div className="contact-editorial">
            <div className="reveal">
              <div className="sec-eyebrow">05</div>
              <h2 className="sec-title">
                JUNTE-SE <span className="outlined">A NÓS</span>
              </h2>
              <p className="sec-lead">
                Tem alguma dúvida sobre o clube ou gostaria de conversar com a diretoria? Fale
                conosco pelo formulário ou acompanhe nossas redes sociais.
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
                <a
                  href="/inscricao"
                  className="arrow-link-row"
                  onClick=${(e) => {
                    e.preventDefault();
                    onNavigate("/inscricao");
                  }}
                >
                  <span>Formulário Completo de Inscrição</span>
                  <${ArrowRightIcon} size=${18} />
                </a>
              </div>

              <div style=${{ display: "flex", alignItems: "center", gap: "18px" }}>
                <img
                  src="/images/lobo_uivando.png"
                  alt="Wolf MC"
                  style=${{ width: "68px", height: "auto" }}
                />
                <p className="motto-display">
                  Irmandade, lealdade e estrada desde 2014.
                </p>
              </div>
            </div>

            <div className="light-form-card reveal">
              <h3
                style=${{
                  fontFamily: "var(--font-cond)",
                  fontSize: "1.45rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "18px",
                }}
              >
                Envie sua Mensagem
              </h3>

              <form onSubmit=${handleContactSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label" htmlFor="home-cnt-nome">
                      Nome <span className="req">*</span>
                    </label>
                    <input
                      id="home-cnt-nome"
                      type="text"
                      className="form-input"
                      placeholder="Seu nome"
                      required
                      value=${contactForm.nome}
                      onChange=${(e) => setContactForm((p) => ({ ...p, nome: e.target.value }))}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label" htmlFor="home-cnt-email">
                      E-mail <span className="req">*</span>
                    </label>
                    <input
                      id="home-cnt-email"
                      type="email"
                      className="form-input"
                      placeholder="voce@exemplo.com"
                      required
                      value=${contactForm.email}
                      onChange=${(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>

                  <div className="form-field full">
                    <label className="form-label" htmlFor="home-cnt-whats">
                      WhatsApp <span className="req">*</span>
                    </label>
                    <input
                      id="home-cnt-whats"
                      type="tel"
                      className="form-input"
                      placeholder="(71) 92323-2323"
                      maxLength="15"
                      required
                      value=${contactForm.whatsapp}
                      onChange=${(e) =>
                        setContactForm((p) => ({ ...p, whatsapp: maskPhone(e.target.value) }))
                      }
                    />
                  </div>

                  <div className="form-field full">
                    <label className="form-label" htmlFor="home-cnt-msg">
                      Mensagem <span className="req">*</span>
                    </label>
                    <textarea
                      id="home-cnt-msg"
                      className="form-textarea"
                      placeholder="Escreva sua mensagem para o Wolf Motorcycle Club..."
                      required
                      value=${contactForm.mensagem}
                      onChange=${(e) =>
                        setContactForm((p) => ({ ...p, mensagem: e.target.value }))
                      }
                    ></textarea>
                  </div>
                </div>

                <div style=${{ marginTop: "20px" }}>
                  <button
                    type="submit"
                    className="btn-editorial-dark"
                    style=${{ width: "100%", justifyContent: "center" }}
                    disabled=${sending}
                  >
                    <${SendIcon} size=${16} />
                    <span>${sending ? "Enviando..." : "Enviar Mensagem"}</span>
                  </button>
                </div>
              </form>

              ${contactResult &&
              html`
                <div className="alert alert-success" role="status">
                  <${CheckCircleIcon} size=${20} />
                  <div>
                    <strong>${contactResult.message}</strong>
                    <div>
                      <span className="protocol-badge">Protocolo: ${contactResult.protocol}</span>
                    </div>
                  </div>
                </div>
              `}

              ${contactError &&
              html`
                <div className="alert alert-error" role="alert">
                  <${AlertCircleIcon} size=${20} />
                  <div>${contactError}</div>
                </div>
              `}
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}
