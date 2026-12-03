import { useSyncExternalStore } from "react"

const noop = () => () => {}

/** false during SSR and the hydration pass, true once React runs in the browser. */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false)
}
