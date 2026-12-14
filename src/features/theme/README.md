# Motyw jasny / ciemny

Sklep używa klasowego dark mode (Tailwind v4 `@custom-variant dark`) i `next-themes`.

Domyślnie włączony jest motyw ciemny (`DEFAULT_THEME = "dark"`). Wybór użytkownika jest zapisywany w `localStorage` pod kluczem `theme`. Skrypt `themeInitScript` w `<head>` ustawia klasę `dark` albo `light` przed pierwszym malowaniem. Wartość `system` nadal respektuje preferencje OS.

```tsx
import { ThemeProvider, ThemeToggle } from "@/features/theme"

export const Example = () => (
  <ThemeProvider>
    <ThemeToggle />
  </ThemeProvider>
)
```

Kolory powierzchni, tekstu, linii i akcentu są zmiennymi CSS (`--shop-*`, `--tesla-*`). Jasny motyw zachowuje dotychczasowe wartości. Ciemne tło strony jest próbką z grafiki Black Friday (`#010102`), a wypełnienie przycisków to `#ea152f`, bo biel na próbkowanej czerwieni `#f0152f` ma kontrast 4.33:1. Zdjęcia produktów i hero nie dostają filtrów.
