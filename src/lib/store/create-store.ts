/**
 * Minimal external store for client state, read with useSyncExternalStore.
 * No dependencies. Optional localStorage persistence with cross-tab sync.
 *
 * Selectors passed to useStore must return primitives or references that
 * already live in state, never new arrays or objects, or React re-renders forever.
 */

export interface Store<T> {
  get(): T;
  getServerSnapshot(): T;
  set(next: T | ((prev: T) => T)): void;
  subscribe(listener: () => void): () => void;
}

interface StoreOptions<T> {
  /** localStorage key. Omit for in-memory state. */
  persistKey?: string;
  /** Reject stored data that no longer matches the current shape. */
  validate?: (value: unknown) => value is T;
}

export function createStore<T>(initial: T, options: StoreOptions<T> = {}): Store<T> {
  const { persistKey, validate } = options;
  let state = initial;
  let hydrated = !persistKey;
  const listeners = new Set<() => void>();

  const read = () => {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    try {
      const raw = window.localStorage.getItem(persistKey!);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!validate || validate(parsed)) state = parsed as T;
    } catch {
      /* Private mode or corrupt data: fall back to the initial state. */
    }
  };

  const write = () => {
    if (!persistKey) return;
    try {
      window.localStorage.setItem(persistKey, JSON.stringify(state));
    } catch {
      /* Storage full or blocked: state still works for this session. */
    }
  };

  const emit = () => listeners.forEach((l) => l());

  const onStorage = (event: StorageEvent) => {
    if (event.key !== persistKey) return;
    hydrated = false;
    read();
    emit();
  };

  return {
    get() {
      read();
      return state;
    },
    getServerSnapshot() {
      return initial;
    },
    set(next) {
      read();
      state = typeof next === "function" ? (next as (prev: T) => T)(state) : next;
      write();
      emit();
    },
    subscribe(listener) {
      if (listeners.size === 0 && persistKey) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0 && persistKey) window.removeEventListener("storage", onStorage);
      };
    },
  };
}
