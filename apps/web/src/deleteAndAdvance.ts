import type { ScopedThreadRef } from "@t3tools/contracts";

// T4: the delete shortcut opens the next thread in the sidebar, so it can delete that one in turn.
type DeleteAndAdvance = (threadRef: ScopedThreadRef) => void;

let registeredDeleteAndAdvance: DeleteAndAdvance | null = null;

export function registerDeleteAndAdvance(handler: DeleteAndAdvance): () => void {
  registeredDeleteAndAdvance = handler;
  return () => {
    if (registeredDeleteAndAdvance === handler) registeredDeleteAndAdvance = null;
  };
}

/** False means no sidebar is mounted; delete in place. */
export function deleteAndAdvance(threadRef: ScopedThreadRef): boolean {
  if (!registeredDeleteAndAdvance) return false;
  registeredDeleteAndAdvance(threadRef);
  return true;
}
