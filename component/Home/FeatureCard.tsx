import Image, { StaticImageData } from "next/image"

interface FeatureCardProps {
  icon: string | StaticImageData
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Icon */}
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500">
        <Image src={icon || "/placeholder.svg"} alt={title} width={32} height={32} className="brightness-0 invert" />
      </div>

      {/* Title */}
      <h3 className="mb-3 text-xl font-bold text-gray-900">{title}</h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
    </div>
  )
}
