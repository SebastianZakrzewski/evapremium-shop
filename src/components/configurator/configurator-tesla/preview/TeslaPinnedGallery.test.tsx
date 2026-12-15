import "@testing-library/jest-dom/vitest"
import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { TeslaPinnedGallery, type GallerySlide } from "./TeslaPinnedGallery"

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    className,
  }: {
    src: string
    alt?: string
    className?: string
  }) => (
    // The gallery test stubs next/image. The real component still uses Image.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt ?? ""} className={className} />
  ),
  getImageProps: () => ({ props: { src: "/optimized.png" } }),
}))

const slides: GallerySlide[] = [
  { id: "mat-active", src: "/dywaniki/przod.png", alt: "Podgląd dywaników", group: "mat" },
]

describe("TeslaPinnedGallery", () => {
  it("opens the preview fullscreen after a tap on mobile", () => {
    render(<TeslaPinnedGallery slides={slides} preferredId="mat-active" resetKey="mat" />)

    fireEvent.click(screen.getByRole("button", { name: "Powiększ podgląd" }))

    const dialog = screen.getByRole("dialog", { name: "Powiększony podgląd: Podgląd dywaników" })
    expect(within(dialog).getByRole("img", { name: "Podgląd dywaników" })).toHaveAttribute(
      "src",
      "/dywaniki/przod.png",
    )
  })

  it("closes the enlarged preview from the close button", () => {
    render(<TeslaPinnedGallery slides={slides} preferredId="mat-active" resetKey="mat" />)

    fireEvent.click(screen.getByRole("button", { name: "Powiększ podgląd" }))
    fireEvent.click(screen.getByRole("button", { name: "Zamknij podgląd" }))

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("fills the mobile width and hides the white fade in dark mode", () => {
    const { container } = render(
      <TeslaPinnedGallery slides={slides} preferredId="mat-active" resetKey="mat" />,
    )

    const shell = container.querySelector("[data-pinned-src]")
    const well = shell?.firstElementChild
    expect(shell).toHaveClass("max-lg:pt-[var(--tesla-pinned-top-inset,0px)]")
    expect(shell).not.toHaveClass("max-lg:dark:px-4")
    expect(well).not.toHaveClass("max-lg:dark:rounded-2xl")
    expect(well).toHaveStyle({ backgroundColor: "var(--preview-well)" })
    expect(container.querySelector("[data-preview-fade]")).toHaveClass("dark:hidden")
    expect(screen.getByRole("img", { name: "Podgląd dywaników" })).not.toHaveClass(
      "dark:invert",
    )
    expect(screen.getByRole("img", { name: "Podgląd dywaników" })).toHaveClass(
      "object-contain",
    )
    expect(screen.getByRole("img", { name: "Podgląd dywaników" })).not.toHaveClass(
      "object-cover",
    )
  })
})
