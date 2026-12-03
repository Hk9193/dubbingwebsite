import { createContext, useContext, useEffect, useRef, useState } from "react";
import cataloguePdf from "./assets/catalogue/Digikore_Catalogue.pdf?url";
import { CONSULTATION } from "./siteLinks";

const OpenDialog = createContext(null);

export function DialogButton({ kind = "consultation", children, ...props }) {
  const open = useContext(OpenDialog);
  return <button type="button" aria-haspopup="dialog" {...props} onClick={event => open(kind, event.currentTarget)}>{children}</button>;
}

export function SiteDialogs({ children }) {
  const [kind, setKind] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);

  function open(nextKind, button) {
    trigger.current = button;
    setKind(nextKind);
  }

  function handleClose() {
    setKind(null);
    const button = trigger.current;
    trigger.current = null;
    const focusTarget = button?.getClientRects().length
      ? button
      : button?.closest(".studio-header")?.querySelector(".studio-menu-toggle");
    focusTarget?.focus({ preventScroll: true });
  }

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
    <OpenDialog.Provider value={open}>
      {children}
      {kind && <dialog ref={dialog} className="site-dialog" aria-labelledby="site-dialog-title"
        onClose={handleClose}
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
