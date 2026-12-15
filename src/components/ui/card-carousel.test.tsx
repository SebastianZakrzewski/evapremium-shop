import "@testing-library/jest-dom/vitest"
import { render, screen } from "@testing-library/react"
import type { ReactNode } from "react"
import { describe, expect, it, vi } from "vitest"

import { CardCarousel } from "./card-carousel"

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
  }: {
    src: string | { src: string }
    alt?: string
  }) => {
    const imageSrc = typeof src === "string" ? src : src.src
    return <img src={imageSrc} alt={alt ?? ""} />
  },
}))

vi.mock("swiper/react", () => ({
  Swiper: ({ children, ...props }: { children: ReactNode }) => (
    <div data-testid="card-carousel-swiper" {...props}>
      {children}
    </div>
  ),
  SwiperSlide: ({ children }: { children: ReactNode }) => (
    <div data-testid="card-carousel-slide">{children}</div>
  ),
}))

vi.mock("swiper/modules", () => ({
  Navigation: {},
  Pagination: {},
  Autoplay: {},
  EffectCoverflow: {},
}))

describe("CardCarousel", () => {
  it("renders demo chrome when showDemoChrome is enabled", () => {
    render(
      <CardCarousel
        showDemoChrome
        images={[
          {
            src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500",
            alt: "Samochód sportowy",
          },
        ]}
      />
    )

    expect(screen.getByText("Card Carousel")).toBeInTheDocument()
    expect(screen.getByText("Latest component")).toBeInTheDocument()
  })

  it("renders custom slides without demo chrome", () => {
    render(
      <CardCarousel
        slides={[
          <p key="a">Slide A</p>,
          <p key="b">Slide B</p>,
        ]}
        autoplayDelay={0}
        loop={false}
      />
    )

    expect(screen.queryByText("Card Carousel")).not.toBeInTheDocument()
    expect(screen.getByText("Slide A")).toBeInTheDocument()
    expect(screen.getByText("Slide B")).toBeInTheDocument()
  })
})