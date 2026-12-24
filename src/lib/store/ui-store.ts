import { createStore } from "./create-store";

/**
 * Which full-screen overlay is open. Only one at a time, so opening
 * search from the mobile menu closes the menu automatically.
 */
export type Overlay = "search" | "cart" | "menu" | null;

interface UiState {
  overlay: Overlay;
  /** Polite screen reader message, e.g. "Aura Pro added to your bag". */
  announcement: string;
}

export const uiStore = createStore<UiState>({ overlay: null, announcement: "" });

export const uiActions = {
  open: (overlay: Exclude<Overlay, null>) => uiStore.set((s) => ({ ...s, overlay })),
  close: () => uiStore.set((s) => (s.overlay ? { ...s, overlay: null } : s)),
  toggle: (overlay: Exclude<Overlay, null>) =>
    uiStore.set((s) => ({ ...s, overlay: s.overlay === overlay ? null : overlay })),
  announce: (announcement: string) => uiStore.set((s) => ({ ...s, announcement })),
};
