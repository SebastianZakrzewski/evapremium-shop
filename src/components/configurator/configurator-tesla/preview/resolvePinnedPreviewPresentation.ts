/** Tło okna podglądu — token motywu (jasny: biały, ciemny: powierzchnia konfiguratora). */
export const resolvePinnedPreviewWellBackground = (): string =>
  "var(--preview-well)"

/** Jak wcześniej: całe zdjęcie w kadrze, bez wypełniania przy przejściu na dywanik. */
export const resolvePinnedPreviewImageClassName = (): string =>
  "pointer-events-none object-contain"