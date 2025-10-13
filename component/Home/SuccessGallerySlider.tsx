"use client"

import { useState } from "react"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { SuccessGalleryCard } from "./SuccessGalleyCard"

interface SuccessStory {
  videoThumbnail: string
  testimonial: string
  studentName: string
  studentAge: number
  studentAvatar: string
  course: string
}

interface SuccessGallerySliderProps {
  stories: SuccessStory[]
}

export function SuccessGallerySlider({ stories }: SuccessGallerySliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<"left" | "right">("right")

  const handlePrevious = () => {
    setDirection("left")
    setCurrentIndex((prev) => (prev === 0 ? stories.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setDirection("right")
    setCurrentIndex((prev) => (prev === stories.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="relative overflow-hidden">
      <div
        key={currentIndex}
        className={`animate-in fade-in slide-in-from-${direction === "right" ? "right" : "left"}-8 duration-500`}
      >
        <SuccessGalleryCard {...stories[currentIndex]} onNext={handleNext} />
      </div>

      {/* Navigation Arrows */}
      {stories.length > 1 && (
        <>
          {/* <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:bg-gray-50"
            aria-label="Previous story"
          >
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button> */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:bg-gray-50"
            aria-label="Next story"
          >
            <ChevronRight className="h-6 w-6 text-gray-700" />
          </button>
        </>
      )}

      {/* Dots Indicator
      {stories.length > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {stories.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 w-2 rounded-full transition-all ${
                index === currentIndex ? "w-8 bg-purple-600" : "bg-gray-300"
              }`}
              aria-label={`Go to story ${index + 1}`}
            />
          ))}
        </div>
      )} */}
    </div>
  )
}
