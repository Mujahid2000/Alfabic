import Image from "next/image"
import { LiveClassCard } from "./live-class-card"
import image1 from "../../public/Vector 22.png"
import image2 from "../../public/image 29.png"
import image3 from "../../public/Vector 22.png"
  const liveClasses = [
    {
      image: "/course-3.jpg",
      title: "Abacus Mastering Mental Math for Kids.",
      instructor: {
        name: "Rahim Karim",
        avatar: "/instructor-1.jpg",
        experience: "3+ years Experienced",
      },
      bgColor: "bg-[#29B57E]",
      isLive: true,
      watching: 102,
    },
    {
      image: "/course-1.jpg",
      title: "Presentation & Public Speaking for Juniors",
      instructor: {
        name: "Abir Hasan",
        avatar: "/instructor-2.jpg",
        experience: "4+ years Experienced",
      },
      bgColor: "bg-[#29B57E]",
      startsIn: { hours: 3, minutes: 40, seconds: 20 },
    },
    {
      image: "/course-3.jpg",
      title: "Abacus Mastering Mental Math for Junior",
      instructor: {
        name: "Karim Hasan",
        avatar: "/instructor-3.jpg",
        experience: "4+ years Experienced",
      },
      bgColor: "bg-[#29B57E]",
      startsIn: { hours: 2, minutes: 20, seconds: 40 },
    },
    {
      image: "/course-2.jpg",
      title: "Spoken English for Kids (Advance)",
      instructor: {
        name: "Abir Hasan",
        avatar: "/instructor-2.jpg",
        experience: "4+ years Experienced",
      },
      bgColor: "bg-[#29B57E]",
      startsIn: { hours: 1, minutes: 30, seconds: 20 },
    },
  ]
export default function LiveClass() {


    return (
        <section className="relative max-w-[1350px] mx-auto mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-50 to-emerald-50 px-8  ">
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute left-0 top-0 h-32 w-32">
            <Image
            src={image2}
              alt=""
              width={64}
              height={64}
              className="absolute left-8 top-8 rotate-12"
            />
          </div>
          <div className="pointer-events-none absolute right-0 top-0 h-48 w-96">
            <Image
              src={image1}
              alt=""
              width={400}
              height={100}
              className="opacity-60"
            />
          </div>
          <div className="pointer-events-none absolute -bottom-23  left-0 h-48 w-96">
            <Image
              src={image3}
              alt=""
              width={400}
              height={100}
              className="rotate-180 opacity-60"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 py-40">
            <div className="grid grid-cols-1 gap-18 lg:gap-6 md:grid-cols-2  lg:grid-cols-4">
              {liveClasses.map((classItem, index) => (
                <LiveClassCard key={index} {...classItem} />
              ))}
            </div>

          </div>
            {/* View All Button */}
            <div className="my-10  flex justify-center">
              <button className="font-semibold text-teal-600 transition-colors hover:text-teal-700">সব দেখুন</button>
            </div>
        </section>
    )
}