import { MarqueeAnimation } from "./MarquessAnimation";
import courser1 from "../../public/course-1.jpg"
import courser2 from "../../public/course-2.jpg"
import courser3 from "../../public/course-3.jpg"
import CourseCard from "./CourseCard";

    const courses = [
        {
            image: courser1,
            title: "Presentation & Public Speaking for Juniors",
            price: "৳90,000",
            rating: 0.0,
        },
        {
            image: courser2,
            title: "Spoken English for Kids (Advance)",
            price: "TK 1,200",
            rating: 0.0,
        },
        {
            image: courser3,
            title: "Abacus Mastering Mental Math for Kids",
            price: "TK 2,000",
            rating: 0.0,
        },
        {
            image: courser1,
            title: "Spoken English for Kids (Advance)",
            price: "TK 2,000",
            rating: 0.0,
        },
        {
            image: courser2,
            title: "Abacus Mastering Mental Math for Kids",
            price: "৳90,000",
            rating: 0.0,
        },
        {
            image: courser3,
            title: "Presentation & Public Speaking for Juniors",
            price: "TK 1,300",
            rating: 0.0,
        },
    ]
export default function OngoingBatch() {


    return (
        <div className="max-w-[1440px] mx-auto px-5 lg:px-13">
            <h1  className="text-4xl py-9 font-poppins capitalize font-semibold">Ongoing <span className="text-[#5E2F7D]"> Batches</span> </h1>
            <div>
            <MarqueeAnimation speed="normal" pauseOnHover>
            {
                courses.map((curse, index) =>(
                    <CourseCard key={index} title={curse.title} image={curse.image} price={curse.price} rating={curse.rating}/>
                ))
            }

            </MarqueeAnimation>
            </div>
        </div>
    )
}