"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Play, Pause } from "lucide-react"
import type { Swiper as SwiperInstance } from "swiper"

import ShopSectionHeading from "@/components/ui/shop-section-heading"
import { CardCarousel } from "@/components/ui/card-carousel"
import { productVideos, type ProductVideo } from "../data/productVideos"
import { ProductVideoLightbox } from "./ProductVideoLightbox"

type VideoCardProps = {
  video: ProductVideo
  isActive: boolean
  shouldLoadMedia: boolean
  isSectionVisible: boolean
  prefersReducedMotion: boolean
  onExpand: () => void
}

const CLICK_MOVE_THRESHOLD_PX = 8

const ProductVideoCard = ({
  video,
  isActive,
  shouldLoadMedia,
  isSectionVisible,
  prefersReducedMotion,
  onExpand,
}: VideoCardProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasVideoError, setHasVideoError] = useState(false)

  useEffect(() => {
    setHasVideoError(false)
  }, [video.src])

  useEffect(() => {
    const el = videoRef.current
    if (!el || hasVideoError || !shouldLoadMedia) {
      setIsPlaying(false)
      return
    }

    const shouldPlay = isActive && isSectionVisible && !prefersReducedMotion

    if (!shouldPlay) {
      el.pause()
      setIsPlaying(false)
      return
    }

    const playPromise = el.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [isActive, isSectionVisible, hasVideoError, prefersReducedMotion, shouldLoadMedia])

  const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLElement>) => {
    const start = pointerStartRef.current
    pointerStartRef.current = null
    if (!start) return

    const dx = Math.abs(event.clientX - start.x)
    const dy = Math.abs(event.clientY - start.y)
    if (dx > CLICK_MOVE_THRESHOLD_PX || dy > CLICK_MOVE_THRESHOLD_PX) return

    onExpand()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onExpand()
    }
  }

  const handleVideoError = () => {
    setHasVideoError(true)
    setIsPlaying(false)
  }

  return (
    <article
      data-testid="product-video-card"
      role="button"
      tabIndex={0}
      aria-label={`Powiększ film: ${video.title}`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden border border-neutral-200 shadow-md bg-shop-surface cursor-pointer hover:border-neutral-400 transition-[border-color] duration-300 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 focus:ring-offset-[var(--shop-bg)]"
    >
      {shouldLoadMedia && !hasVideoError ? (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover pointer-events-none ${isPlaying ? "opacity-100" : "opacity-0"}`}
          muted
          loop
          playsInline
          preload={isActive ? "auto" : "metadata"}
          poster={video.poster
            .replace(/^\/galeria\//, "/galeria/display/")
            .replace(/\.(png|jpe?g)$/i, ".webp")}
          aria-hidden="true"
          onError={handleVideoError}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={video.src} type="video/mp4" />
        </video>
      ) : null}

      <img
        src={video.poster
          .replace(/^\/galeria\//, "/galeria/display/")
          .replace(/\.(png|jpe?g)$/i, ".webp")}
        alt=""
        loading={isActive ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover pointer-events-none ${isPlaying ? "opacity-0" : "opacity-100"}`}
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-white border border-neutral-200 text-neutral-950 shadow-md pointer-events-none min-h-[44px] min-w-[44px]"
        aria-hidden="true"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6" />
        ) : (
          <Play className="w-6 h-6 ml-0.5" />
        )}
      </div>
    </article>
  )
}

export default function ProductVideoCarouselSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isSectionVisible, setIsSectionVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const isLightboxOpen = lightboxIndex !== null
  const videoCount = productVideos.length

  useEffect(() => {
    if (typeof window === "undefined") return

    const reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const handleSettingsChange = () => {
      setPrefersReducedMotion(reducedMotionMediaQuery.matches)
    }

    handleSettingsChange()
    reducedMotionMediaQuery.addEventListener("change", handleSettingsChange)

    return () => {
      reducedMotionMediaQuery.removeEventListener("change", handleSettingsChange)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
        setIsSectionVisible(entry.isIntersecting)
      },
      { threshold: 0.1, rootMargin: "120px 0px" }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const handleSlideChange = useCallback((swiper: SwiperInstance) => {
    setActiveIndex(swiper.realIndex)
  }, [])

  const handleExpandVideo = useCallback((index: number) => {
    setLightboxIndex(index)
  }, [])

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const shouldLoadMediaAt = (index: number) => {
    if (!isSectionVisible || isLightboxOpen || videoCount === 0) return false
    if (index === activeIndex) return true
    const prev = (activeIndex - 1 + videoCount) % videoCount
    const next = (activeIndex + 1) % videoCount
    return index === prev || index === next
  }

  return (
    <section
      ref={sectionRef}
      id="product-videos"
      data-section="product-videos"
      className="w-full bg-shop py-8 md:py-12 relative overflow-hidden"
      role="region"
      aria-label="Premium w akcji - krótkie reklamy EVA Premium"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <ShopSectionHeading
          className={`mb-6 md:mb-8 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          kicker="Wideo"
          title="Premium w akcji"
          description="Krótkie reklamy EVA Premium — zobacz jakość, która buduje zaufanie i zachęca do zakupu."
        />
      </div>

      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-2 sm:px-4 lg:px-6">
        <CardCarousel
          slideSize="video"
          autoplayDelay={0}
          loop={productVideos.length > 2}
          showPagination
          showNavigation
          ariaLabel="Karuzela materiałów reklamowych EVA Premium"
          onSlideChange={handleSlideChange}
          onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
          slides={productVideos.map((video, index) => (
            <ProductVideoCard
              key={video.id}
              video={video}
              isActive={productVideos[activeIndex]?.id === video.id}
              shouldLoadMedia={shouldLoadMediaAt(index)}
              isSectionVisible={isSectionVisible && !isLightboxOpen}
              prefersReducedMotion={prefersReducedMotion}
              onExpand={() => handleExpandVideo(index)}
            />
          ))}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 mt-6 text-center">
        <Link
          href="/dywaniki"
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium tracking-wide text-white transition-all duration-300 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-full shadow-lg shadow-red-900/25 hover:shadow-red-600/20 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 focus:ring-offset-[#FFFFFF] min-h-[44px]"
          aria-label="Sprawdź dostępność dywaników dla Twojego auta"
        >
          Sprawdź Dostępność Dla Twojego Auta
        </Link>
      </div>

      <ProductVideoLightbox
        isOpen={isLightboxOpen}
        videos={productVideos}
        currentIndex={lightboxIndex ?? 0}
        onIndexChange={setLightboxIndex}
        onClose={handleCloseLightbox}
      />
    </section>
  )
}
