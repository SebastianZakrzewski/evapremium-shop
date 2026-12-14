import type { CSSProperties } from "react"

type SnowflakeConfig = {
  left: string
  fallDelay: string
  fallDuration: string
  swayDelay: string
  swayDuration: string
  swayPx: number
  wobbleDelay: string
  wobbleDuration: string
  wobbleReverse?: boolean
  size: number
  opacity: number
  variant: 0 | 1 | 2
  blurPx?: number
}

const parseSeconds = (value: string) => Number.parseFloat(value)

const offsetAnimationDelay = (delay: string, duration: string, fraction = 0.5) => {
  const seconds = parseSeconds(delay) - parseSeconds(duration) * fraction
  return `${seconds}s`
}

/** Ujemne opóźnienia: start od razu. Druga fala (połowa cyklu) zapełnia pętlę bez przerw. */
const BASE_SNOWFLAKES: SnowflakeConfig[] = [
  {
    left: "4%",
    fallDelay: "-3s",
    fallDuration: "19s",
    swayDelay: "-1.4s",
    swayDuration: "5.8s",
    swayPx: 14,
    wobbleDelay: "-2.1s",
    wobbleDuration: "7.2s",
    size: 20,
    opacity: 0.78,
    variant: 2,
  },
  {
    left: "11%",
    fallDelay: "-8s",
    fallDuration: "14s",
    swayDelay: "-2.3s",
    swayDuration: "4.6s",
    swayPx: 9,
    wobbleDelay: "-3.5s",
    wobbleDuration: "5.4s",
    wobbleReverse: true,
    size: 13,
    opacity: 0.55,
    variant: 0,
    blurPx: 0.35,
  },
  {
    left: "18%",
    fallDelay: "-14s",
    fallDuration: "22s",
    swayDelay: "-4.1s",
    swayDuration: "6.4s",
    swayPx: 11,
    wobbleDelay: "-5.2s",
    wobbleDuration: "8.1s",
    size: 16,
    opacity: 0.62,
    variant: 1,
  },
  {
    left: "26%",
    fallDelay: "-5s",
    fallDuration: "16s",
    swayDelay: "-1.8s",
    swayDuration: "3.9s",
    swayPx: 7,
    wobbleDelay: "-2.4s",
    wobbleDuration: "4.8s",
    wobbleReverse: true,
    size: 11,
    opacity: 0.48,
    variant: 0,
    blurPx: 0.4,
  },
  {
    left: "33%",
    fallDelay: "-17s",
    fallDuration: "24s",
    swayDelay: "-5.6s",
    swayDuration: "7.1s",
    swayPx: 16,
    wobbleDelay: "-6.8s",
    wobbleDuration: "9.2s",
    size: 22,
    opacity: 0.8,
    variant: 2,
  },
  {
    left: "41%",
    fallDelay: "-9s",
    fallDuration: "15s",
    swayDelay: "-3.2s",
    swayDuration: "5.2s",
    swayPx: 10,
    wobbleDelay: "-4s",
    wobbleDuration: "6.3s",
    size: 14,
    opacity: 0.58,
    variant: 1,
  },
  {
    left: "49%",
    fallDelay: "-12s",
    fallDuration: "21s",
    swayDelay: "-4.8s",
    swayDuration: "6.8s",
    swayPx: 13,
    wobbleDelay: "-5.5s",
    wobbleDuration: "7.6s",
    wobbleReverse: true,
    size: 17,
    opacity: 0.65,
    variant: 2,
  },
  {
    left: "57%",
    fallDelay: "-6s",
    fallDuration: "18s",
    swayDelay: "-2.6s",
    swayDuration: "5.5s",
    swayPx: 12,
    wobbleDelay: "-3.3s",
    wobbleDuration: "6.9s",
    size: 18,
    opacity: 0.7,
    variant: 1,
  },
  {
    left: "64%",
    fallDelay: "-10s",
    fallDuration: "13s",
    swayDelay: "-2.9s",
    swayDuration: "4.2s",
    swayPx: 8,
    wobbleDelay: "-3.8s",
    wobbleDuration: "5.1s",
    wobbleReverse: true,
    size: 12,
    opacity: 0.5,
    variant: 0,
    blurPx: 0.35,
  },
  {
    left: "72%",
    fallDelay: "-15s",
    fallDuration: "20s",
    swayDelay: "-4.4s",
    swayDuration: "6.1s",
    swayPx: 11,
    wobbleDelay: "-5.9s",
    wobbleDuration: "7.8s",
    size: 15,
    opacity: 0.6,
    variant: 1,
  },
  {
    left: "79%",
    fallDelay: "-11s",
    fallDuration: "17s",
    swayDelay: "-3.6s",
    swayDuration: "5.4s",
    swayPx: 9,
    wobbleDelay: "-4.7s",
    wobbleDuration: "6.2s",
    wobbleReverse: true,
    size: 13,
    opacity: 0.54,
    variant: 0,
  },
  {
    left: "86%",
    fallDelay: "-18s",
    fallDuration: "23s",
    swayDelay: "-5.9s",
    swayDuration: "7.4s",
    swayPx: 15,
    wobbleDelay: "-7.1s",
    wobbleDuration: "8.8s",
    size: 19,
    opacity: 0.72,
    variant: 2,
  },
  {
    left: "93%",
    fallDelay: "-7s",
    fallDuration: "14s",
    swayDelay: "-2.2s",
    swayDuration: "4.5s",
    swayPx: 7,
    wobbleDelay: "-3.1s",
    wobbleDuration: "5.6s",
    wobbleReverse: true,
    size: 11,
    opacity: 0.46,
    variant: 0,
    blurPx: 0.45,
  },
  {
    left: "8%",
    fallDelay: "-12s",
    fallDuration: "18s",
    swayDelay: "-3.8s",
    swayDuration: "5s",
    swayPx: 10,
    wobbleDelay: "-4.4s",
    wobbleDuration: "6.5s",
    size: 14,
    opacity: 0.52,
    variant: 1,
  },
  {
    left: "37%",
    fallDelay: "-4s",
    fallDuration: "13s",
    swayDelay: "-1.6s",
    swayDuration: "4.8s",
    swayPx: 8,
    wobbleDelay: "-2.7s",
    wobbleDuration: "5.8s",
    wobbleReverse: true,
    size: 12,
    opacity: 0.5,
    variant: 0,
    blurPx: 0.3,
  },
  {
    left: "61%",
    fallDelay: "-16s",
    fallDuration: "21s",
    swayDelay: "-5.1s",
    swayDuration: "6.6s",
    swayPx: 12,
    wobbleDelay: "-6.2s",
    wobbleDuration: "7.4s",
    size: 16,
    opacity: 0.64,
    variant: 2,
  },
  {
    left: "89%",
    fallDelay: "-13s",
    fallDuration: "16s",
    swayDelay: "-4s",
    swayDuration: "5.1s",
    swayPx: 11,
    wobbleDelay: "-4.9s",
    wobbleDuration: "6.1s",
    wobbleReverse: true,
    size: 15,
    opacity: 0.58,
    variant: 1,
  },
]

const LOOP_SNOWFLAKES: SnowflakeConfig[] = BASE_SNOWFLAKES.map((flake) => ({
  ...flake,
  fallDelay: offsetAnimationDelay(flake.fallDelay, flake.fallDuration),
  swayDelay: offsetAnimationDelay(flake.swayDelay, flake.swayDuration),
  wobbleDelay: offsetAnimationDelay(flake.wobbleDelay, flake.wobbleDuration),
  opacity: Math.max(0.4, flake.opacity - 0.06),
  size: Math.max(10, flake.size - 1),
}))

const SNOWFLAKES: SnowflakeConfig[] = [...BASE_SNOWFLAKES, ...LOOP_SNOWFLAKES]

const ARM_ANGLES = [0, 60, 120, 180, 240, 300] as const

type SnowflakeGlyphProps = {
  size: number
  opacity: number
  variant: 0 | 1 | 2
  blurPx?: number
}

const SnowflakeArm = ({ variant }: { variant: 0 | 1 | 2 }) => (
  <>
    <path d="M16 16 V4.5" />
    <path d="M16 11.5 L13.2 9.2" />
    <path d="M16 11.5 L18.8 9.2" />
    <path d="M16 8.8 L14.4 7.4" />
    <path d="M16 8.8 L17.6 7.4" />
    <path d="M16 6.5 L15 5.8" />
    <path d="M16 6.5 L17 5.8" />
    {variant >= 1 ? (
      <>
        <path d="M16 14.2 L14.1 15.9" />
        <path d="M16 14.2 L17.9 15.9" />
      </>
    ) : null}
    {variant === 2 ? (
      <>
        <path d="M16 10 L14.6 8.7" />
        <path d="M16 10 L17.4 8.7" />
        <path d="M16 12.8 L14.8 11.6" />
        <path d="M16 12.8 L17.2 11.6" />
      </>
    ) : null}
  </>
)

const SnowflakeGlyph = ({ size, opacity, variant, blurPx }: SnowflakeGlyphProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    aria-hidden="true"
    className="block text-white"
    style={{
      opacity,
      filter: blurPx ? `blur(${blurPx}px)` : undefined,
    }}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={variant === 2 ? 0.75 : 0.8}
    >
      {ARM_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 16 16)`}>
          <SnowflakeArm variant={variant} />
        </g>
      ))}
      <circle cx="16" cy="16" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="16" r="2.2" stroke="currentColor" strokeWidth={0.45} opacity={0.55} />
    </g>
  </svg>
)

const HeroSnowfall = () => (
  <div
    className="pointer-events-none absolute inset-0 z-[1] overflow-hidden motion-reduce:hidden"
    aria-hidden="true"
    data-testid="hero-snow"
  >
    {SNOWFLAKES.map((flake, index) => {
      const swayStyle = {
        "--snow-sway": `${flake.swayPx}px`,
        animationDelay: flake.swayDelay,
        animationDuration: flake.swayDuration,
      } as CSSProperties

      return (
        <span
          key={`hero-snow-${index}`}
          className="hero-snowflake-fall absolute -translate-x-1/2"
          style={
            {
              left: flake.left,
              animationDelay: flake.fallDelay,
              animationDuration: flake.fallDuration,
              "--snow-opacity": flake.opacity,
            } as CSSProperties
          }
        >
          <span className="hero-snowflake-sway block" style={swayStyle}>
            <span
              className="hero-snowflake-wobble block drop-shadow-[0_0_2px_rgba(255,255,255,0.4)]"
              style={{
                animationDelay: flake.wobbleDelay,
                animationDuration: flake.wobbleDuration,
                animationDirection: flake.wobbleReverse ? "reverse" : "normal",
              }}
            >
              <SnowflakeGlyph
                size={flake.size}
                opacity={flake.opacity}
                variant={flake.variant}
                blurPx={flake.blurPx}
              />
            </span>
          </span>
        </span>
      )
    })}
  </div>
)

export default HeroSnowfall