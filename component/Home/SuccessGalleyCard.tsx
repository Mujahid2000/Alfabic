"use client"

import Image from "next/image"
import { Play, ChevronRight } from "lucide-react"
import logoImage from "../../public/batchLog.png"
interface SuccessGalleryCardProps {
  videoThumbnail: string
  testimonial: string
  studentName: string
  studentAge: number
  studentAvatar: string
  course: string
  onNext?: () => void
}

export function SuccessGalleryCard({
  videoThumbnail,
  testimonial,
  studentName,
  studentAge,
  studentAvatar,
  course,
  onNext,
}: SuccessGalleryCardProps) {
  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-orange-50 to-amber-50 p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Video Section */}
        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image src={videoThumbnail || "/placeholder.svg"} alt="Student success video" fill className="object-cover" />
          <button className="absolute inset-0 flex items-center justify-center bg-black/20 transition-all hover:bg-black/30">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-600 shadow-lg transition-transform hover:scale-110">
              <Play className="h-8 w-8 fill-white text-white" />
            </div>
          </button>
        </div>

        {/* Testimonial Section */}
        <div className="flex flex-col justify-center">
          <div className="mb-6 flex justify-end">
            <div className="rounded-full absolute top-4 p-4">
              <Image src={logoImage} alt="logo" width={56} height={56}/>
            </div>
          </div>
    <div className="max-w-[350px] flex flex-col items-center mx-auto">
          <p className="mb-6 text-lg text-center text-gray-700">{testimonial}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src={videoThumbnail || "/placeholder.svg"}
                alt={studentName}
                width={48}
                height={48}
                className="rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-lg  text-gray-900">
                  {studentName} (Age {studentAge})
                </p>
                <p className="text-xs text-gray-600">Course: {course}</p>
              </div>
            </div>

          </div>

    </div>
        </div>
      </div>
    </div>
  )
}
