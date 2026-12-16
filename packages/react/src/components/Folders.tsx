"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import { mountGlassFolder } from "#freeui-runtime/glass";

export type FoldersProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  variant?: "glass" | "tech-mono-straight" | "tech-mono-folder" | "material-texture";
  label?: string;
  description?: string;
  files?: readonly string[];
  size?: string;
};

export function Folders({ variant = "glass", label = "Files", description, files = [], size, className = "", ...props }: FoldersProps) {
  const glass = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (glass.current) return mountGlassFolder(glass.current);
  }, [variant]);

  const material = variant === "material-texture";
  const folded = variant === "tech-mono-folder";
  const card = material ? "clean-folder-card" : "project-folder-card";
  const sheet = folded ? "clean-folder-card" : card;
  return <div {...props} className={`freeui-folders ${className}`}>
    {variant === "glass" ? <div className="glass-tile">
      <button ref={glass} aria-label={label} aria-pressed="false" type="button" className="glass-folder">
        <span className="folder-icon" aria-hidden="true">
          <span className="folder-back" /><span className="folder-tab" />
          <span className="sheet sheet-back"><i /><i /></span>
          <span className="sheet sheet-front"><i /></span><span className="folder-cover" />
        </span>
        <span className="folder-label" aria-hidden="true">{label}</span>
      </button>
    </div> : <div className={`folder-preview${folded ? " folded-folder" : ""}`}>
      <article className={card} tabIndex={0} aria-label={label} data-color={material ? "orange" : undefined}>
        <span className={card + "__back"} aria-hidden="true" data-format="mov">
          {!material && <span className={card + "__cover-mark"}><i className="freeui-reel" /></span>}
        </span>
        <span className={sheet + "__files"} role="list" aria-label={label + " file preview"}>
          {files.slice(0, 3).map((name, index) => {
            const format = name.split(".").pop()?.toLowerCase();
            return <span key={index} className={sheet + "__file"} data-format={format} role="listitem">
              <span className={sheet + "__file-heading"}>
                <i aria-hidden="true" className={sheet + "__file-logo " + (format === "wav" ? "freeui-score" : "freeui-reel")} />
                <span className={sheet + "__file-name"} title={name}>{name}</span>
              </span>
            </span>;
          })}
        </span>
        <span className={card + "__face"}>
          <span className={card + "__tab"}><strong className={card + "__name"}>{label}</strong>
            {description && <span className={card + "__description"}>{description}</span>}</span>
          <span className={card + "__footer"}><span className={card + "__volume"}><strong>{files.length}</strong>
            <span>{files.length === 1 ? "file" : "files"}</span></span>{size && <span>{size}</span>}</span>
        </span>
      </article>
    </div>}
  </div>;
}
