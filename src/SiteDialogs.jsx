import { createContext, useContext, useEffect, useRef, useState } from "react";
import cataloguePdf from "./assets/catalogue/Digikore_Catalogue.pdf?url";
import { CONSULTATION } from "./siteLinks";

const OpenDialog = createContext(null);

export function DialogButton({ kind = "consultation", children, ...props }) {
  const open = useContext(OpenDialog);
  return <button type="button" aria-haspopup="dialog" {...props} onClick={() => open(kind)}>{children}</button>;
}

export function SiteDialogs({ children }) {
  const [kind, setKind] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (!kind) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    const close = () => element.close();
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("hashchange", close);
      document.body.style.overflow = previousOverflow;
    };
  }, [kind]);

  const catalogue = kind === "catalogue";
  const title = catalogue ? "Digikore AI Service Catalogue" : "Book a Consultation";
  return (
    <OpenDialog.Provider value={setKind}>
      {children}
      {kind && <dialog ref={dialog} className="site-dialog" aria-labelledby="site-dialog-title"
        onClose={() => setKind(null)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="site-dialog-panel">
          <header>
            <h2 id="site-dialog-title">{title}</h2>
            {!catalogue && <a href={CONSULTATION} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>}
            <button type="button" autoFocus aria-label="Close dialog" onClick={() => dialog.current.close()}>×</button>
          </header>
          <iframe src={catalogue ? cataloguePdf : CONSULTATION} title={title} />
        </div>
      </dialog>}
    </OpenDialog.Provider>
  );
}
