import { ShopShutter } from "@kaushal07wick/freeui";
import { useEffect, useRef } from "react";
import { shutterLogo } from "../site";

export function ShopEntrance({ texture, oracle }: { texture: string; oracle: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.close();
    element.showModal();
    element.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, []);
  function enter() {
    dialog.current?.close();
    document.getElementById("library-title")?.focus({ preventScroll: true });
  }
  return (
    <dialog ref={dialog} className={oracle ? "shop-entrance" : "shop-entrance shop-entrance--welcome"} open aria-label="FreeUI shop entrance" onCancel={enter}>
      <h1 className="sr-only" tabIndex={-1}>FreeUI component shop</h1>
      <ShopShutter sign={shutterLogo} texture={texture} label={oracle ? "Lift to enter" : "Show components"} onOpen={enter}
        caption={oracle ? undefined : <>
          <h2>This shutter is a component, too.</h2>
          <p>Every piece is custom-built, ready to use, and yours to change.<br />
            For standard buttons and accordions, try a general-purpose UI library.</p>
        </>} />
    </dialog>
  );
}
