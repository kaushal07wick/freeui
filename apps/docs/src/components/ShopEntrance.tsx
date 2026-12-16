import { ShopShutter } from "@kaushal07wick/freeui";
import { useEffect, useRef } from "react";
import { wordmark } from "../site";

export function ShopEntrance({ texture }: { texture: string }) {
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
    <dialog ref={dialog} className="shop-entrance" open aria-label="FreeUI shop entrance" onCancel={enter}>
      <h1 className="sr-only" tabIndex={-1}>FreeUI component shop</h1>
      <ShopShutter sign={wordmark} texture={texture} label="Lift to enter" onOpen={enter} />
    </dialog>
  );
}
