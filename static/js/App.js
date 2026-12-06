import { html, React } from "./html.js";
import { DEFAULT_CLUB_INFO, fetchClubInfo } from "./api.js";
import { Navbar } from "./components/Navbar.js";
import { Footer } from "./components/Footer.js";
import { FloatingWidgets } from "./components/FloatingWidgets.js";
import { EnlistModal } from "./components/EnlistModal.js";
import { Preloader } from "./components/Preloader.js";
import { HomePage } from "./pages/HomePage.js";
import { InscricaoPage } from "./pages/InscricaoPage.js";
import { ContatoPage } from "./pages/ContatoPage.js";

function normalizeRoute(pathname) {
  const clean = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (clean === "/inscricao" || clean === "/inscricao.html") return "/inscricao";
  if (clean === "/contato" || clean === "/contato.html") return "/contato";
  return "/";
}

const PAGE_TITLES = {
  "/": "Wolf Motorcycle Club | WFFW",
  "/inscricao": "Inscrição | Wolf Motorcycle Club",
  "/contato": "Contato | Wolf Motorcycle Club",
};

export function App() {
  const [route, setRoute] = React.useState(() => normalizeRoute(window.location.pathname));
  const [clubInfo, setClubInfo] = React.useState(DEFAULT_CLUB_INFO);
  const [enlistOpen, setEnlistOpen] = React.useState(false);

  React.useEffect(() => {
    fetchClubInfo().then(setClubInfo);
  }, []);

  React.useEffect(() => {
    document.title = PAGE_TITLES[route] || PAGE_TITLES["/"];
  }, [route]);

  React.useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = React.useCallback((targetPath) => {
    const normalized = normalizeRoute(targetPath);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, "", normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToSection = React.useCallback((sectionId) => {
    const scrollNow = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (normalizeRoute(window.location.pathname) !== "/") {
      window.history.pushState({}, "", "/");
      setRoute("/");
      window.setTimeout(scrollNow, 80);
    } else {
      scrollNow();
    }
  }, []);

  let pageView;
  if (route === "/inscricao") {
    pageView = html`<${InscricaoPage} />`;
  } else if (route === "/contato") {
    pageView = html`<${ContatoPage} clubInfo=${clubInfo} />`;
  } else {
    pageView = html`
      <${HomePage}
        clubInfo=${clubInfo}
        onNavigate=${navigate}
        onScrollSection=${scrollToSection}
        onOpenEnlist=${() => setEnlistOpen(true)}
      />
    `;
  }

  return html`
    <div>
      <${Preloader} />
      <${Navbar}
        currentPath=${route}
        onNavigate=${navigate}
        onScrollSection=${scrollToSection}
      />
      ${pageView}
      <${Footer}
        clubInfo=${clubInfo}
        onNavigate=${navigate}
        onScrollSection=${scrollToSection}
      />
      <${FloatingWidgets}
        clubInfo=${clubInfo}
        onNavigate=${navigate}
        onOpenEnlist=${() => setEnlistOpen(true)}
      />
      <${EnlistModal}
        isOpen=${enlistOpen}
        onClose=${() => setEnlistOpen(false)}
        onGoInscricao=${() => navigate("/inscricao")}
      />
    </div>
  `;
}
