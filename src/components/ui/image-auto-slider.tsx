"use client"

import React, { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { GalleryLightbox } from "@/components/ui/gallery-lightbox"

export interface SliderImage {
  src: string
  /** Pełny plik do lightboxa. Kafelek może używać mniejszego src. */
  fullSrc?: string
  alt: string
  title?: string
  description?: string
}

interface ImageAutoSliderProps {
  images: SliderImage[]
  /** Animation duration in seconds — lower = faster scroll. Default: 150 */
  speed?: number
  /** Aspect ratio class for each tile, e.g. "aspect-square". Default: fixed 256×256. */
  tileClassName?: string
  /** `sizes` for next/image — dopasuj do tileClassName przy większych kafelkach. */
  tileImageSizes?: string
  /** Odstęp między kafelkami w pasie (Tailwind gap-*). */
  trackGapClassName?: string
  className?: string
}

const ImageTile = ({
  image,
  tileSize,
  tileImageSizes,
  loading,
  onOpen,
}: {
  image: SliderImage
  tileSize: string
  tileImageSizes: string
  loading: "eager" | "lazy"
  onOpen: () => void
}) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={`Otwórz zdjęcie: ${image.title ?? image.alt}`}
    className={`
      flex-shrink-0 ${tileSize}
      relative rounded-xl overflow-hidden
      shadow-sm
      border border-neutral-200 bg-[#FFFFFF]
      hover:border-neutral-400
      transition-[border-color,box-shadow] duration-300
      focus:outline-none focus:ring-2 focus:ring-red-500/60
      cursor-pointer
    `}
  >
    <Image
      src={image.src}
      alt={image.alt}
      fill
      className="object-cover"
      sizes={tileImageSizes}
      quality={75}
      loading={loading}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
    {image.title ? (
      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 hover:translate-y-0 hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm font-semibold line-clamp-1 drop-shadow-lg">
          {image.title}
        </p>
      </div>
    ) : null}
  </button>
)

const defaultTileImageSizes =
  "(max-width: 768px) 192px, (max-width: 1024px) 256px, 288px"

export const ImageAutoSlider = ({
  images,
  speed = 150,
  tileClassName,
  tileImageSizes = defaultTileImageSizes,
  trackGapClassName = "gap-4",
  className,
}: ImageAutoSliderProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [motionMode, setMotionMode] = useState<"pending" | "animate" | "manual">(
    "pending",
  )

  useEffect(() => {
    if (typeof window === "undefined") return

    const mobileMediaQuery = window.matchMedia("(max-width: 767px)")
    const reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const handleSettingsChange = () => {
      setIsMobile(mobileMediaQuery.matches)
      setMotionMode(
        reducedMotionMediaQuery.matches ? "manual" : "animate",
      )
    }

    handleSettingsChange()
    mobileMediaQuery.addEventListener("change", handleSettingsChange)
    reducedMotionMediaQuery.addEventListener("change", handleSettingsChange)

    return () => {
      mobileMediaQuery.removeEventListener("change", handleSettingsChange)
      reducedMotionMediaQuery.removeEventListener("change", handleSettingsChange)
    }
  }, [])

  const duplicated = useMemo(() => [...images, ...images], [images])

  const tileSize = tileClassName ?? "w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72"
  const eagerSlidesCount = 0
  const animationDuration = Math.max(1, speed)

  if (motionMode !== "animate") {
    return (
      <>
        <div
          className={`w-full overflow-x-auto overscroll-x-contain gallery-slider-mask ${className ?? ""}`}
          data-testid="product-gallery-manual-strip"
          aria-label="Przewiń galerię produktów w poziomie"
        >
          <div className={`flex w-max px-4 py-1 ${trackGapClassName}`}>
            {images.map((image, index) => (
              <ImageTile
                key={`${image.src}-manual-${index}`}
                image={image}
                tileSize={tileSize}
                tileImageSizes={tileImageSizes}
                loading={index < eagerSlidesCount ? "eager" : "lazy"}
                onOpen={() => setLightboxIndex(index)}
              />
            ))}
          </div>
        </div>

        <GalleryLightbox
          isOpen={lightboxIndex !== null}
          items={images.map((image) => ({ ...image, src: image.fullSrc ?? image.src }))}
          currentIndex={lightboxIndex ?? 0}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      </>
    )
  }

  return (
    <>
      <div className={`w-full overflow-hidden gallery-slider-mask ${className ?? ""}`}>
        <div
          data-testid="product-gallery-motion-track"
          data-allow-motion="true"
          className={`gallery-slider-track flex w-max animate-scroll-right-seamless ${trackGapClassName}`}
          style={{
            animationDuration: `${animationDuration}s`,
            WebkitAnimationDuration: `${animationDuration}s`,
          }}
        >
          {duplicated.map((image, index) => (
            <ImageTile
              key={`${image.src}-${index}`}
              image={image}
              tileSize={tileSize}
              tileImageSizes={tileImageSizes}
              loading={index < eagerSlidesCount ? "eager" : "lazy"}
              onOpen={() => setLightboxIndex(index % images.length)}
            />
          ))}
        </div>
      </div>

      <GalleryLightbox
        isOpen={lightboxIndex !== null}
        items={images.map((image) => ({ ...image, src: image.fullSrc ?? image.src }))}
        currentIndex={lightboxIndex ?? 0}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  )
}
