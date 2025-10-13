import Image from 'next/image';
import React from 'react';
import image1 from "../../public/Layer_1.png"
import image2 from "../../public/Layer_1 (1).png"
import image3 from "../../public/Layer_1 (2).png"
import studentImage from "../../public/student.png"
import background from "../public/background.png"
import { FeatureCard } from './FeatureCard';
  const features = [
    {
      icon: image1,
      title: "Learning Experience",
      description:
        "Alfabic is designed with child safety in mind, offering a secure and distraction-free environment for kids to learn and grow.",
    },
    {
      icon: image2,
      title: "Expert Educators",
      description:
        "Our instructors are professionals with expertise in teaching children and nurturing their creativity and confidence.",
    },
    {
      icon: image3,
      title: "Proven Curriculum",
      description:
        "Every course is carefully designed to meet international standards, promoting academic excellence and personal growth.",
    },
  ]
const Alfabic = () => {
    return (
        <section className="relative lg:-mt-50 max-w-[1350px] lg:max-h-[420px] mx-auto  rounded-3xl bg-[#E6F8F7] px-12 py-16">
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute right-8 top-8 h-16 w-16 opacity-60">
            <Image
              src="https://res.cloudinary.com/dkffqpque/image/upload/v1760291669/Group_140_gelxul.png"
              alt=""
              width={64}
              height={64}
              className="object-contain"
            />
          </div>
          <div className="pointer-events-none absolute bottom-8 left-8 h-16 w-16 opacity-60">
            <Image
              src="https://res.cloudinary.com/dkffqpque/image/upload/v1760291669/Group_140_gelxul.png"
              alt=""
              width={64}
              height={64}
              className="object-contain"
            />
          </div>

          <div className="relative z-10">
            <h2 className="md:mb-18 lg:mb-12 md:absolute md:z-50 text-3xl text-center lg:text-4xl font-bold text-teal-600">Why Choose Alfabic?</h2>
            <div className="hidden lg:absolute -top-20 z-40 h-27 w-27 -left-15 rounded-full bg-[#BDFFFA]  ">

            </div>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 md:py-5 py-0">
              {/* Student Image */}
              <div className="relative flex items-center justify-center lg:col-span-1">
                <div className="" />
                <Image
                  src={studentImage}
                  alt="Happy student"
                  width={420}
                  height={311}
                  className="relative hidden lg:block mt-24.5  z-10 object-contain w-[420px] h-[311px] "
                
                />
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 place-items-center lg:col-span-3">
                {features.map((feature, index) => (
                  <FeatureCard key={index} {...feature} />
                ))}
              </div>
            </div>
          </div>
        </section>
    );
};

export default Alfabic;