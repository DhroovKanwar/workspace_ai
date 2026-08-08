import { useCallback, useMemo, useState } from 'react';

export interface UseDisclosureOptions {
  defaultOpen?: boolean;
}

/** Booleon state helper for modals, popovers, menus and the chat widget. */
export function useDisclosure({ defaultOpen = false }: UseDisclosureOptions = {}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return useMemo(() => ({ isOpen, open, close, toggle, setIsOpen }), [isOpen, open, close, toggle]);
}
