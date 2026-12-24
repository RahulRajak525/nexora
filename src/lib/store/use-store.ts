"use client";

import { useSyncExternalStore } from "react";
import type { Store } from "./create-store";

/** Subscribe to a slice of a store. The server render always sees initial state. */
export function useStore<T, S>(store: Store<T>, selector: (state: T) => S): S {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.get()),
    () => selector(store.getServerSnapshot()),
  );
}
