import Banner from "@/component/Home/Banner";
import { CourseCard } from "@/component/Home/Course";
import { FeatureCard } from "@/component/Home/FeatureCard";
import LiveClass from "@/component/Home/LiveClass";
import  { Marquee } from "@/component/Home/Marquee";
import OngoingBatch from "@/component/Home/OngoingBatch";
import ParentTeam from "@/component/Home/ParentTeam";
import Image from "next/image";
import icon1 from '../public/image 61.png';
import icon2 from '../public/image 62.png';
import icon3 from '../public/image 63.png';
import { SuccessGallerySlider } from "@/component/Home/SuccessGallerySlider";
import { TestimonialSlider } from "@/component/Home/TestmonialSlider";

import { ContactForm } from "@/component/Home/ContactForm";
import { HelpSection } from "@/component/Home/HelpSection";
import Alfabic from "@/component/Home/Alfabic";

import { MarqueeCard } from "@/component/Home/MarqueeCard";
  const cards = [
    {
      icon: icon1,
      title: "স্পোকেন ইংলিশ",
      subtitle: "৩ কোর্সেস",
      bgColor: "bg-cyan-100",
    },
    {
      icon: icon2,
      title: "গাণিতিক দক্ষতা",
      subtitle: "৪ কোর্সেস",
      bgColor: "bg-pink-100",
    },
    {
      icon: icon3,
      title: "ড্রয়িং শিখি",
      subtitle: "৩ কোর্সেস",
      bgColor: "bg-amber-100",
    },
    {
      icon: icon1,
      title: "পোকার ইংলিশ",
      subtitle: "৩ কোর্সেস",
      bgColor: "bg-cyan-100",
    },
    {
      icon: icon2,
      title: "মানসিক দুসতা",
      subtitle: "৪ কোর্সেস",
      bgColor: "bg-pink-100",
    },
  ]

    const testimonials = [
    {
      text: '"My child loves Alfabic! The interactive phonics lessons have significantly improved her reading skills!"',
      author: "Sarah A., Parent",
      rating: 4,
    },
    {
      text: '"Fun and educational!" The spoken English course has boosted my son\'s confidence. He even started participating in school debates! Alfabic is a game-changer.',
      author: "Ahmad K., Parent",
      rating: 4,
    },
    {
      text: '"My child loves Alfabic! The interactive phonics lessons have significantly improved her reading skills!"',
      author: "Sarah A., Parent",
      rating: 4,
    },
    {
      text: '"Fun and educational!" The spoken English course has boosted my son\'s confidence. He even started participating in school debates! Alfabic is a game-changer.',
      author: "Ahmad K., Parent",
      rating: 4,
    },
  ]

  const successStories = [
    {
      videoThumbnail: "/course-3.jpg",
      testimonial:
        "Rahim confidently presented a speech at his school, earning applause from teachers and peers for her fluency and clarity.",
      studentName: "Karim Hasan",
      studentAge: 9,
      studentAvatar: "/instructor-1.jpg",
      course: "Spoken English",
    },
    {
      videoThumbnail: "/course-2.jpg",
      testimonial:
        "Sara mastered mental math techniques and now solves complex calculations in seconds, impressing everyone at school competitions.",
      studentName: "Sara Ahmed",
      studentAge: 10,
      studentAvatar: "/instructor-2.jpg",
      course: "Abacus Mental Math",
    },
    {
      videoThumbnail: "/course-1.jpg",
      testimonial:
        "Ali overcame his fear of public speaking and delivered an outstanding presentation that earned him first place in the school competition.",
      studentName: "Ali Rahman",
      studentAge: 11,
      studentAvatar: "/instructor-3.jpg",
      course: "Public Speaking",
    },
  ]

export default function Home() {

  return (
    <div>
      <Banner/>
      <section className="mb-16 max-w-[1350px] mx-auto lg:mt-90">
          
          <Marquee speed="normal" pauseOnHover>
            {cards.map((card, index) => (
              <MarqueeCard
                key={index}
                icon={card.icon}
                title={card.title}
                subtitle={card.subtitle}
                bgColor={card.bgColor}
              />
            ))}
          </Marquee>
        </section>
      <CourseCard/>
      <OngoingBatch/>
      <LiveClass/>
      <ParentTeam/>
       <Alfabic/>
        {/* Success Gallery Section */}
        <section className="mt-20 px-2 lg:px-0 max-w-[1350px] mx-auto">
          <h2 className="mb-8 text-4xl text-center lg:text-left lg:text-4xl font-bold">
            Our Students&apos; <span className="text-[#5E2F7D]">Success Gallery</span>
          </h2>

          <SuccessGallerySlider stories={successStories} />
        </section>

        {/* Testimonials Section */}
        <section className="mt-20 px-7 lg:px-0 max-w-[1350px] mx-auto">
          <h2 className="mb-12 text-center text-4xl font-bold">
            <span className="text-teal-600">What Our Learners</span> and Parents Say
          </h2>

          <TestimonialSlider testimonials={testimonials} />
        </section>

       <section className="mt-20 px-4 lg:px-0 max-w-[1440px] mx-auto">
          <ContactForm />
        </section>

        {/* Help Section */}
        <section className="mt-20 max-w-[1440px] mx-auto">
          <HelpSection />
        </section>
    </div>
  )
}