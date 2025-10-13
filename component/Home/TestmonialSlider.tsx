"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface Testimonial {
  text: string
  author: string
  rating: number
}

interface TestimonialSliderProps {
  testimonials: Testimonial[]
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1) // Mobile: 1 card
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2) // Tablet: 2 cards
      } else {
        setCardsPerView(3) // Desktop: 3 cards
      }
    }

    handleResize() // Set initial value
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - cardsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  return ( 
    <div className="relative ">
      <div className="overflow-hidden ">
        <div
          className="flex my-6 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex-shrink-0 px-2 md:px-4" style={{ width: `${100 / cardsPerView}%` }}>
              <div className="rounded-2xl bg-white p-6 shadowClass md:p-8">
                <div className="mb-4 flex justify-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400 md:h-5 md:w-5" />
                  ))}
                </div>

                <p className="mb-4 text-sm text-gray-700 md:mb-6 text-center md:text-base">{testimonial.text}</p>

                <p className="text-xs font-medium text-gray-900 text-center md:text-sm">— {testimonial.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 rounded-full bg-white p-2 shadow-lg transition-all hover:bg-gray-50 md:-translate-x-12 md:p-3"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="h-5 w-5 text-gray-700 md:h-6 md:w-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 rounded-full bg-white p-2 shadow-lg transition-all hover:bg-gray-50 md:translate-x-12 md:p-3"
        aria-label="Next testimonial"
      >
        <ChevronRight className="h-5 w-5 text-gray-700 md:h-6 md:w-6" />
      </button>
    </div>
  )
}
