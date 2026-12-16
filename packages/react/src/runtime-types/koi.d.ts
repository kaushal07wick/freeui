export type PondLook = "natural" | "ink" | "violet";
export interface PondController {
  feed(x?: number, y?: number): void;
  setLook(look: PondLook): void;
  setBackdrop(url: string | null): Promise<void>;
  destroy(): void;
}
export function mountKoiPond(canvas: HTMLCanvasElement, options: { look: PondLook; interactive: boolean }): PondController;
