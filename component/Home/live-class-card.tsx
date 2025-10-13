"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import avatar from "../../public/04f78a255ef21e506f5dd8d59325f5f6781aeb5e.jpg"
interface LiveClassCardProps {
  image: string
  title: string
  instructor: {
    name: string
    avatar: string
    experience: string
  }
  bgColor: string
  isLive?: boolean
  watching?: number
  startsIn?: {
    hours: number
    minutes: number
    seconds: number
  }
}

export function LiveClassCard({
  image,
  title,
  instructor,
  bgColor,
  isLive = false,
  watching,
  startsIn,
}: LiveClassCardProps) {
  const [timeLeft, setTimeLeft] = useState(startsIn)

  useEffect(() => {
    if (!startsIn || isLive) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (!prev) return prev

        let { hours, minutes, seconds } = prev

        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        }

        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [startsIn, isLive])

  const hours = String(timeLeft?.hours || 0).padStart(2, '0')
  const minutes = String(timeLeft?.minutes || 0).padStart(2, '0')
  const seconds = String(timeLeft?.seconds || 0).padStart(2, '0')

  return (
    <div className="flex  items-center justify-center ">
        <div
            className="w-[271px] h-[419px] bg-[#29B57E] relative rounded-xl "
            style={{ backgroundColor: bgColor }}
        >
            <img
                src={image}
                alt=""
                className="object-cover w-full h-[201px] rounded-xl"
            />
            <div className="flex gap-3 items-center justify-start px-4 pt-3">
                <Image
                    src={avatar}
                    alt="Instructor avatar"
                    width={40}
                    height={40}
                    className="rounded-full w-10 h-10 "
                />
                <div>
                    <h1 className="font-semibold text-white">{instructor.name}</h1>
                    <p className="text-sm text-white">{instructor.experience}</p>
                </div>
            </div>

            <h3 className="max-w-[238px] mx-auto font-semibold text-start text-white py-4 text-xl">
                {title}
            </h3>

            
            {isLive && (
                <div className="absolute left-0 right-0 bottom-6 flex justify-center">
                    <button className="text-center flex justify-center items-center text-white font-medium px-6 py-2 rounded">
                        Join Now
                    </button>
                </div>
            ) }


              {!isLive && timeLeft && (
                    <div className="absolute right-0 left-0 mt-8  flex justify-center">
                        <div className="w-[240px]  bg-[#00958A] text-white flex flex-col justify-center items-center  py-2 rounded-lg">
                            <h4 className="font-medium">Starts in</h4>
                            <div className="flex items-start justify-center gap-3">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white">{String(timeLeft.hours).padStart(2, "0")}</span>
              <span className="text-xs text-white/80">Hours</span>
            </div>
            <span className="text-xl font-bold text-white">:</span>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white">{String(timeLeft.minutes).padStart(2, "0")}</span>
              <span className="text-xs text-white/80">Minutes</span>
            </div>
            <span className="text-xl font-bold text-white">:</span>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-white">{String(timeLeft.seconds).padStart(2, "0")}</span>
              <span className="text-xs text-white/80">Seconds</span>
            </div>
          </div>
                        </div>
                    </div>
                )}
        </div>
    </div>
  )
}