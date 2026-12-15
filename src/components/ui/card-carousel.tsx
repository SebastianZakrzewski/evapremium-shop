"use client"

import React, { useCallback, useEffect, useId, useRef } from "react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import type { Swiper as SwiperInstance } from "swiper"
import { ChevronLeft, ChevronRight, SparklesIcon } from "lucide-react"
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules"

import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/pagination"
import "swiper/css/navigation"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export type CardCarouselImage = {
  src: string
  alt: string
}

type CardCarouselBaseProps = {
  autoplayDelay?: number
  showPagination?: boolean
  showNavigation?: boolean
  showDemoChrome?: boolean
  loop?: boolean
  slideSize?: "card" | "video"
  className?: string
  swiperClassName?: string
  ariaLabel?: string
  onSlideChange?: (swiper: SwiperInstance) => void
  onSwiper?: (swiper: SwiperInstance) => void
}

type CardCarouselImagesProps = CardCarouselBaseProps & {
  images: CardCarouselImage[]
  slides?: never
}

type CardCarouselSlidesProps = CardCarouselBaseProps & {
  images?: never
  slides: React.ReactNode[]
}

export type CardCarouselProps = CardCarouselImagesProps | CardCarouselSlidesProps

const buildSwiperStyles = (scopeClass: string, slideSize: "card" | "video") => `
  .${scopeClass} {
    width: 100%;
    padding-bottom: 50px;
  }

  .${scopeClass} .swiper-slide {
    background-position: center;
    background-size: cover;
    width: ${slideSize === "video" ? "224px" : "300px"};
  }

  @media (min-width: 768px) {
    .${scopeClass} .swiper-slide {
      width: ${slideSize === "video" ? "272px" : "340px"};
    }
  }

  @media (min-width: 1024px) {
    .${scopeClass} .swiper-slide {
      width: ${slideSize === "video" ? "320px" : "380px"};
    }
  }

  .${scopeClass} .swiper-slide img {
    display: block;
    width: 100%;
  }

  .${scopeClass} .swiper-3d .swiper-slide-shadow-left {
    background-image: none;
  }

  .${scopeClass} .swiper-3d .swiper-slide-shadow-right {
    background: none;
  }

  .${scopeClass} .swiper-pagination-bullet {
    background: #ef4444;
    opacity: 0.5;
  }

  .${scopeClass} .swiper-pagination-bullet-active {
    background: #ef4444;
    opacity: 1;
  }
`

const carouselNavButtonClass =
  "group absolute top-[42%] z-20 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white shadow-[0_8px_28px_-6px_rgba(220,38,38,0.55)] ring-1 ring-black/5 transition-all duration-200 hover:scale-105 hover:border-white/80 hover:shadow-[0_12px_36px_-6px_rgba(220,38,38,0.65)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 md:inline-flex [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-35"

export const CardCarousel = ({
  autoplayDelay = 1500,
  showPagination = true,
  showNavigation = true,
  showDemoChrome = false,
  loop = true,
  slideSize = "card",
  className,
  swiperClassName,
  ariaLabel,
  onSlideChange,
  onSwiper,
  ...rest
}: CardCarouselProps) => {
  const scopeId = useId().replace(/:/g, "")
  const scopeClass = `card-carousel-${scopeId}`
  const swiperClasses = cn(scopeClass, swiperClassName)

  const images = "images" in rest && rest.images ? rest.images : undefined
  const slideNodes = "slides" in rest && rest.slides ? rest.slides : undefined

  const enableAutoplay =
    autoplayDelay > 0 && slideNodes === undefined

  const imageSlides = images ?? []
  const customSlides = slideNodes ?? []

  const renderImageSlide = (image: CardCarouselImage, key: string) => (
    <SwiperSlide key={key}>
      <div className="size-full rounded-3xl">
        <Image
          src={image.src}
          width={500}
          height={500}
          className="size-full rounded-xl object-cover"
          alt={image.alt}
          quality={90}
        />
      </div>
    </SwiperSlide>
  )

  return (
    <div className={cn("w-full", className)}>
      <style>{buildSwiperStyles(scopeClass, slideSize)}</style>

      {showDemoChrome ? (
        <div className="mx-auto w-full max-w-4xl rounded-[24px] border border-black/5 p-2 shadow-sm md:rounded-t-[44px]">
          <div className="relative mx-auto flex w-full flex-col rounded-[24px] border border-black/5 bg-neutral-800/5 p-2 shadow-sm md:items-start md:gap-8 md:rounded-b-[20px] md:rounded-t-[40px] md:p-2">
            <Badge
              variant="outline"
              className="absolute left-4 top-6 rounded-[14px] border border-black/10 text-base md:left-6"
            >
              <SparklesIcon className="fill-[#EEBDE0] stroke-1 text-neutral-800" />{" "}
              Latest component
            </Badge>

            <div className="flex flex-col justify-center pb-2 pl-4 pt-14 md:items-center">
              <div className="flex gap-2">
                <div>
                  <h3 className="text-4xl font-bold tracking-tight opacity-85">
                    Card Carousel
                  </h3>
                  <p>Seamless Images carousel animation.</p>
                </div>
              </div>
            </div>

            <div className="flex w-full items-center justify-center gap-4">
              <CardCarouselSwiper
                className={swiperClasses}
                slideSize={slideSize}
                autoplayDelay={autoplayDelay}
                enableAutoplay={enableAutoplay}
                showPagination={showPagination}
                showNavigation={showNavigation}
                loop={loop}
                ariaLabel={ariaLabel}
                onSlideChange={onSlideChange}
                onSwiper={onSwiper}
              >
                {imageSlides.map((image, index) =>
                  renderImageSlide(image, `a-${index}`)
                )}
                {imageSlides.map((image, index) =>
                  renderImageSlide(image, `b-${index}`)
                )}
              </CardCarouselSwiper>
            </div>
          </div>
        </div>
      ) : (
        <CardCarouselSwiper
          className={swiperClasses}
          slideSize={slideSize}
          autoplayDelay={autoplayDelay}
          enableAutoplay={enableAutoplay}
          showPagination={showPagination}
          showNavigation={showNavigation}
          loop={loop}
          ariaLabel={ariaLabel}
          onSlideChange={onSlideChange}
          onSwiper={onSwiper}
        >
          {imageSlides.map((image, index) =>
            renderImageSlide(image, `img-${index}`)
          )}
          {loop && imageSlides.length > 0
            ? imageSlides.map((image, index) =>
                renderImageSlide(image, `img-dup-${index}`)
              )
            : null}
          {customSlides.map((slide, index) => (
            <SwiperSlide key={`slide-${index}`}>{slide}</SwiperSlide>
          ))}
        </CardCarouselSwiper>
      )}
    </div>
  )
}

type CardCarouselSwiperProps = {
  className: string
  slideSize: "card" | "video"
  autoplayDelay: number
  enableAutoplay: boolean
  showPagination: boolean
  showNavigation: boolean
  loop: boolean
  ariaLabel?: string
  onSlideChange?: (swiper: SwiperInstance) => void
  onSwiper?: (swiper: SwiperInstance) => void
  children: React.ReactNode
}

const CardCarouselSwiper = ({
  className,
  slideSize,
  autoplayDelay,
  enableAutoplay,
  showPagination,
  showNavigation,
  loop,
  ariaLabel,
  onSlideChange,
  onSwiper,
  children,
}: CardCarouselSwiperProps) => {
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const swiperRef = useRef<SwiperInstance | null>(null)

  const attachNavigationElements = useCallback((swiper: SwiperInstance) => {
    if (!showNavigation || !prevRef.current || !nextRef.current) {
      return
    }

    const navigation = swiper.params.navigation
    if (!navigation || typeof navigation === "boolean") {
      return
    }

    navigation.prevEl = prevRef.current
    navigation.nextEl = nextRef.current
    navigation.addIcons = false

    swiper.navigation.destroy()
    swiper.navigation.init()
    swiper.navigation.update()
  }, [showNavigation])

  const handleSwiper = useCallback(
    (swiper: SwiperInstance) => {
      swiperRef.current = swiper
      attachNavigationElements(swiper)
      onSwiper?.(swiper)
    },
    [attachNavigationElements, onSwiper],
  )

  useEffect(() => {
    if (!swiperRef.current) {
      return
    }
    attachNavigationElements(swiperRef.current)
  }, [attachNavigationElements, children])

  return (
    <div className="relative w-full">
      {showNavigation ? (
        <>
          <button
            ref={prevRef}
            type="button"
            className={cn(carouselNavButtonClass, "left-0 sm:left-2 lg:left-4")}
            aria-label="Poprzedni slajd"
          >
            <ChevronLeft
              className="size-6 stroke-[2.5] transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden
            />
          </button>
          <button
            ref={nextRef}
            type="button"
            className={cn(carouselNavButtonClass, "right-0 sm:right-2 lg:right-4")}
            aria-label="Następny slajd"
          >
            <ChevronRight
              className="size-6 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </button>
        </>
      ) : null}

      <Swiper
        className={className}
        spaceBetween={slideSize === "video" ? 24 : 50}
        autoplay={
          enableAutoplay
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
              }
            : false
        }
        effect="coverflow"
        grabCursor
        centeredSlides
        loop={loop}
        slidesPerView="auto"
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: slideSize === "video" ? 140 : 100,
          modifier: slideSize === "video" ? 3 : 2.5,
        }}
        pagination={showPagination ? { clickable: true } : false}
        navigation={showNavigation}
        modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
        onBeforeInit={(swiper) => {
          if (!showNavigation) return

          const navigation = swiper.params.navigation
          if (!navigation || typeof navigation === "boolean") {
            return
          }

          navigation.prevEl = prevRef.current
          navigation.nextEl = nextRef.current
          navigation.addIcons = false
        }}
        onSwiper={handleSwiper}
        onSlideChange={onSlideChange}
        aria-label={ariaLabel}
      >
        {children}
      </Swiper>
    </div>
  )
}