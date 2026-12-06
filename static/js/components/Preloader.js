import { html, React } from "../html.js";

export function Preloader() {
  const [progress, setProgress] = React.useState(38);
  const [isDone, setIsDone] = React.useState(false);
  const [unmounted, setUnmounted] = React.useState(false);

  React.useEffect(() => {
    const startTime = Date.now();
    const minDisplayMs = 1150;
    let doneTimer;
    let unmountTimer;

    const rafId = window.requestAnimationFrame(() => {
      setProgress(100);
    });

    const finish = () => {
      const elapsed = Date.now() - startTime;
      const waitMs = Math.max(0, minDisplayMs - elapsed);

      doneTimer = window.setTimeout(() => {
        setIsDone(true);
        unmountTimer = window.setTimeout(() => {
          setUnmounted(true);
        }, 480);
      }, waitMs);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", finish);
      window.clearTimeout(doneTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (unmounted) return null;

  return html`
    <div
      className=${`wolf-preloader ${isDone ? "is-done" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Carregando Wolf Motorcycle Club - W.F.F.W."
    >
      <img
        src="/images/wolfmc.png"
        alt="Logo Wolf Motorcycle Club"
        className="wolf-preloader-logo"
      />
      <div className="wolf-preloader-bar" aria-hidden="true">
        <div
          className="wolf-preloader-fill"
          style=${{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="wolf-preloader-phrase">W.F.F.W.</div>
    </div>
  `;
}
