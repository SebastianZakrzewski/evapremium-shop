import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type FormOverlineLabelProps = {
  children: ReactNode
  className?: string
  emphasis?: boolean
}

export const FormOverlineLabel = ({
  children,
  className,
  emphasis = false,
}: FormOverlineLabelProps) => (
  <span
    className={cn(
      "type-overline-label",
      emphasis && "type-overline-label-emphasis",
      className,
    )}
  >
    {children}
  </span>
)