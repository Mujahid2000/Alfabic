import { cn } from "@/lib/utils"
import Image, { StaticImageData } from "next/image"

interface MarqueeCardProps {
  icon: string | StaticImageData
  title: string
  subtitle: string
  className?: string
  bgColor?: string
}

export function MarqueeCard({ icon, title, subtitle, className, bgColor }: MarqueeCardProps) {
  return (
    <div className={cn("flex min-w-[200px] items-center gap-4 rounded-lg px-6 py-4", bgColor, className)}>
      <div className="flex flex-col items-center ">
      <div className="flex items-center gap-3">
        <Image src={icon || "/placeholder.svg"} alt="" width={30} height={30} className="h-6 w-6 object-contain" />
        <h3 className="text-base font-semibold text-gray-800">{title}</h3>
      </div>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
      
    </div>
  )
}
