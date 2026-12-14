import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

const variantClass = {
  accent: "type-kicker-accent",
  muted: "type-kicker-muted",
  subtle: "type-kicker-subtle",
} as const

export type SectionKickerVariant = keyof typeof variantClass

type SectionKickerProps = {
  children: ReactNode
  variant?: SectionKickerVariant
  className?: string
  as?: "p" | "span"
}

export const SectionKicker = ({
  children,
  variant = "accent",
  className,
  as: Tag = "p",
}: SectionKickerProps) => (
  <Tag className={cn("type-kicker", variantClass[variant], className)}>{children}</Tag>
)