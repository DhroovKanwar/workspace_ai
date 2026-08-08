import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/** True only after the component has mounted client-side. Avoids hydration mismatches. */
export function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
