/** Animates cards to their new places where the browser supports view transitions. */
export function glide(change: () => void) {
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!d.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) change();
  else d.startViewTransition(change);
}
