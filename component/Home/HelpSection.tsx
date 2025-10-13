import Image from "next/image"
import mensImage from "../../public/image 31.png"
import mensImage2 from "../../public/image 30.png"
export function HelpSection() {
  return (
    <section className="mt-12">
      <div className="relative overflow-hidden rounded-3xl bg-[#FFF4F4] p-8 lg:py-10 lg:px-30">
        {/* Decorative circle - top left */}
        <div
          className="absolute left-6 -top-32 h-[325px] w-[325px] rounded-full "
          style={{ backgroundColor: "#FFEBEB" }}
        />

        {/* Decorative circle - behind image on right */}
        <div
          className="absolute right-32 top-1/2 h-[325px] w-[325px] -translate-y-1/2 rounded-full "
          style={{ backgroundColor: "#FFEBEB" }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          {/* Text Content */}
          <div className="relative">
            <div className="absolute -top-7 -left-9">
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="43" viewBox="0 0 50 43" fill="none">
  <path d="M34.996 34.4188C30.1664 30.549 17.7621 24.2347 6.78075 29.9358" stroke="#5E2F7D" strokeWidth="5" strokeLinecap="round"/>
  <path d="M39.2989 28.2102C38.4092 22.3035 33.673 9.65983 21.8458 6.33928" stroke="#5E2F7D" strokeWidth="5" strokeLinecap="round"/>
</svg>
                
            </div>
            <div className="mb-4 flex items-center gap-2">
              
              <h2 className="text-4xl font-bold">
                <span className="text-[#5E2F7D]">Happy</span> <span className="text-gray-900">to help you!</span>
              </h2>
            </div>

            <p className="mb-8 text-lg text-[#424242] leading-relaxed">
              Need guidance or help to unlock your full potential? Our expert academic counsellors will be happy to
              patiently explain everything that you want to know.
            </p>

            <button className="rounded-full bg-[#5E2F7D] px-8 py-3 font-semibold text-white transition-colors hover:bg-purple-700">
              Talk to an Expert Now
            </button>
          </div>

          {/* Image Section */}
          <div className="relative top-12 flex justify-center lg:justify-end">
            <div className="relative h-[400px] w-full max-w-md">
                
              <Image src={mensImage2} alt="Expert counselors" fill className="absolute -ml-40 object-contain " />
              <Image src={mensImage} alt="Expert counselors" fill className="absolute  object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
