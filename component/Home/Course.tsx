import Image from "next/image"
import { Heart, Star } from "lucide-react"
import courser1 from "../../public/course-1.jpg"
import courser2 from "../../public/course-2.jpg"
import courser3 from "../../public/course-3.jpg"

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

export function CourseCard() {
    return (
        // use place-items-center to center cards in each grid cell
        // or use min-h-screen place-items-center if you want the whole grid centered in the viewport
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center max-w-[1440px] mx-auto gap-y-20 gap-x-5 ">
                {
                        courses.map((course, index) =>(
                                <div key={index} className="group flex flex-col max-w-[362px]  rounded-2xl bg-white border shadow-md  hover:shadow-xl transition-transform duration-300 group-hover:scale-105">
            {/* Course Image */}
     
            <div>
                <Image src={course.image} alt={course.title} className="h-[194px] max-w-[362px] rounded-2xl p-3 object-cover " />
            </div>

            {/* Course Info */}
            <div className="flex flex-col gap-4 p-3">
                <div className="flex justify-between px-2">
                        {/* Live Badge */}
                <div className=" left-4 top-4">
                    <span className="rounded-full bg-pink-100 px-4 py-1.5 text-sm font-medium text-pink-600">লাইভ</span>
                </div>
                {/* Favorite and Rating */}
                <div className=" right-4 top-4 flex items-center gap-2">
                    <button className="rounded-full bg-white p-2 shadow-sm transition-colors hover:bg-gray-50">
                        <Heart className="h-5 w-5 text-gray-600" />
                    </button>
                    <div className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 shadow-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-gray-900">{course.rating}</span>
                    </div>
                </div>
                </div>
                <h3 className=" min-h-[3rem] text-xl font-semibold text-gray-900">{course.title}</h3>

                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-emerald-600">{course.price}</span>
                    <button className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600">
                        বিস্তারিত দেখি
                    </button>
                </div>
            </div>
        </div>
                        ))
                }
        </section>
        
    )
}
