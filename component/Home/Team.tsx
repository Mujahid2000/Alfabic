import Image from "next/image"
import image1 from "../../public/background.png"
import image2 from "../../public/image 30.png"
import image5 from "../../public/image 31.png"
import image4 from "../../public/image 32.png"
import image3 from "../../public/image 33.png"
  const teamMembers = [
    {
      image: image2,
      name: "Abir Hasan",
      role: "Mathematics Professor",
      experience: "4+ years Experienced",
    },
    {
      image: image3,
      name: "Sadia Akter",
      role: "Chemistry Teacher",
      experience: "6+ years Experienced",
    },
    {
      image: image5,
      name: "Abir Hasan",
      role: "All Rounder",
      experience: "4+ years Experienced",
    },
    {
      image: image4,
      name: "Sadia Akter",
      role: "Mathematics Professor",
      experience: "3+ years Experienced",
    },
  ]
export default function Team() {

    return (
       <div className="max-w-[1440px] py-15 mx-auto lg:h-screen relative"> 
       <div className="absolute -mt-20 z-50">
        <Image src={image1} alt="background image"/>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-50 place-items-center">
        {
            teamMembers.map((member, index) =>(
                <div key={index} className="w-[283px] h-[208px] z-10 relative bg-[#FFEEE0] rounded-xl">
           <Image src={member.image} alt={member.name} width={200} height={100} className="absolute w-[232px] h-[257px] -top-20 z-50 left-0 right-0 mx-auto"/>
           <div className="w-[283px] h-[130px] bg-[#5E2F7D] rounded-xl absolute top-44">
            <div className="bg-[#FFF0E4] py-2 rounded-full w-50 justify-center  flex items-center left-0 right-0 mx-auto mt-4">
              <h1 className="text-[#5E2F7D] text-center font-semibold font-inter text-sm ">{member.experience}</h1>
            </div>
            <div className="flex flex-col justify-center items-center gap-2 py-3">
                <h1 className="text-2xl font-semibold leading-2 text-white">{member.name}</h1>
                <p className="text-xl font-normal text-white">{member.role}</p>
            </div>
           </div>
        </div>
            ))
        }
        
       </div>
       </div>
    )
}