import { ShopShutter } from "@kaushal1234/freeui";
import { useEffect, useRef, useState } from "react";
import { cli, coffeeUrl, install, registryUrl, wordmark } from "../site";
import { CopyButton } from "./CopyButton";
import { CoffeeIcon } from "./CoffeeIcon";

const commands = { npx: `npx ${cli}@latest list`, npm: install, shadcn: `npx shadcn add ${registryUrl("shop-shutter")}` };

export function ShopEntrance({ texture, oracle }: { texture: string; oracle: boolean }) {
  const [manager, setManager] = useState<keyof typeof commands>("npx");
  const command = commands[manager];
  const urlStart = command.indexOf("https://");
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
      <ShopShutter sign={wordmark} texture={texture} label={oracle ? "Lift to enter" : "Show components"} onOpen={enter}
        caption={oracle ? undefined : <>
          <h2>This shutter is a component, too.</h2>
          <p>Every piece is custom-built, ready to use, and yours to change.<br />
            For standard buttons and accordions, try a general-purpose UI library.</p>
          <div className="shutter-install" role="group" aria-label="FreeUI installation">
            <div className="shutter-install-head">
              <div className="shutter-managers" role="group" aria-label="Package command">
                {(["npx", "npm", "shadcn"] as const).map(name =>
                  <button key={name} type="button" aria-pressed={name === manager} onClick={() => setManager(name)}>{name}</button>
                )}
              </div>
              <a href={coffeeUrl} target="_blank" rel="noopener noreferrer" className="shutter-coffee">
                <CoffeeIcon /> Buy me a coffee
              </a>
            </div>
            <div className="shutter-command">
              {manager === "shadcn" ? <svg className="shutter-shadcn-mark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m20 4-16 16m17-9-9 9" />
              </svg> : <svg className="shutter-npm-mark" aria-hidden="true" viewBox="0 0 18 7" fill="currentColor">
                <path fillRule="evenodd" d="M0 0h18v6H9v1H5V6H0zm1 1v4h2V2h1v3h1V1zm5 0v5h2V5h2V1zm2 1h1v2H8zm3-1v4h2V2h1v3h1V2h1v3h1V1z"/>
              </svg>}
              {manager === "shadcn" ? <code className="shutter-registry-command" title={command} aria-label={command}>
                <span>{command.slice(0, urlStart)}</span><span className="shutter-registry-url"><bdi dir="ltr">{command.slice(urlStart)}</bdi></span>
              </code> : <code>{command}</code>}
              <CopyButton key={manager} text={command} label={`Copy ${manager} command`} iconOnly />
            </div>
          </div>
        </>} />
    </dialog>
  );
}
