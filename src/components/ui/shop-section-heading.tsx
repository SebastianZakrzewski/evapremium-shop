import type { ReactNode } from "react"
import { SectionKicker } from "@/components/ui/section-kicker"
import { cn } from "@/lib/utils"

type ShopSectionHeadingProps = {
  kicker?: string
  title: string
  description?: ReactNode
  className?: string
}

export default function ShopSectionHeading({
  kicker,
  title,
  description,
  className,
}: ShopSectionHeadingProps) {
  return (
    <div className={cn("text-center", className)}>
      {kicker ? <SectionKicker>{kicker}</SectionKicker> : null}
      <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-neutral-950 md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="type-lead mx-auto mt-3 max-w-xl">
          {description}
        </p>
      ) : null}
    </div>
  )
}
