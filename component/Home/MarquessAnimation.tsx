import type React from "react"
import { cn } from "@/lib/utils"

interface MarqueeProps {
  children: React.ReactNode
  className?: string
  speed?: "slow" | "normal" | "fast"
  pauseOnHover?: boolean
  reverse?: boolean
}

export function MarqueeAnimation({
  children,
  className,
  speed = "normal",
  pauseOnHover = false,
  reverse = false,
}: MarqueeProps) {
  const speedMap = {
    slow: "60s",
    normal: "40s",
    fast: "20s",
  }

  return (
    <div className={cn("relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center justify-around gap-6",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
        style={{
          animation: `scroll ${speedMap[speed]} linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
      </div>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center justify-around gap-6",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
        style={{
          animation: `scroll ${speedMap[speed]} linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  )
}
