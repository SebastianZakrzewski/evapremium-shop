import "@testing-library/jest-dom/vitest"
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { SectionKicker } from "@/components/ui/section-kicker"

describe("SectionKicker", () => {
  it("renders accent overline typography", () => {
    render(<SectionKicker>Świąteczna promocja</SectionKicker>)

    const kicker = screen.getByText("Świąteczna promocja")
    expect(kicker).toHaveClass("type-kicker")
    expect(kicker).toHaveClass("type-kicker-accent")
  })

  it("supports muted variant as span", () => {
    render(
      <SectionKicker as="span" variant="muted">
        Marka
      </SectionKicker>,
    )

    const label = screen.getByText("Marka")
    expect(label.tagName).toBe("SPAN")
    expect(label).toHaveClass("type-kicker-muted")
  })
})