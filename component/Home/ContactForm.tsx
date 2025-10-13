"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import image from "../../public/Basemap image.png"
export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <section className="mt-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-50 to-teal-50 p-8 lg:p-12">
        <div className="absolute left-0 top-44 h-[108px] w-[108px] rounded-full bg-[#D5F3F0] opacity-60" />

        <div className="relative z-10 grid grid-cols-1 direction-reverse gap-8 lg:grid-cols-2">
          {/* Form Section */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-teal-600">
                <path d="M3 8C3 6 4 4 7 4C10 4 12 6 12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <h2 className="text-3xl font-bold text-teal-600">Contact With Us</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="relative z-10 w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />

              <input
                type="email"
                placeholder="Your E-mail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="relative z-10 w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />

              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={6}
                className="relative z-10 w-full rounded-lg border-0 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />

              <button
                type="submit"
                className="relative z-10 w-full rounded-full bg-teal-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-teal-700"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Map Section */}
          <div className="relative h-[400px] overflow-hidden rounded-2xl bg-gray-100 lg:h-auto">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-full w-full">
                {/* Map placeholder - you can replace with actual map integration */}
                <div className="absolute inset-0 bg-gray-200">
                  <Image
                    src={image}
                    alt="Map"
                    fill
                    className="object-cover opacity-50"
                  />
                </div>

                {/* Location Marker */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="flex items-start gap-2 rounded-lg bg-white px-4 py-2 shadow-lg">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="mt-1 flex-shrink-0 text-teal-600"
                      >
                        <path
                          d="M10 0C6.13 0 3 3.13 3 7C3 12.25 10 20 10 20C10 20 17 12.25 17 7C17 3.13 13.87 0 10 0ZM10 9.5C8.62 9.5 7.5 8.38 7.5 7C7.5 5.62 8.62 4.5 10 4.5C11.38 4.5 12.5 5.62 12.5 7C12.5 8.38 11.38 9.5 10 9.5Z"
                          fill="currentColor"
                        />
                      </svg>
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">Road 106, Gulshan,</p>
                        <p className="text-gray-600">Dhaka, Bangladesh</p>
                      </div>
                    </div>
                    <div className="mx-auto mt-1 h-8 w-1 bg-teal-600" />
                    <div className="mx-auto h-4 w-4 rounded-full bg-teal-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
