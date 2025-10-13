
import Image from 'next/image';
import bannerImage1 from '../../public/Shapes.png'; // Assuming this is in public folder
import Button from '../Common-Commponent/Button';
import childImage from '../../public/Group 201.png'; // Assuming this is in public folder
export default function Banner() {
  return (
    <div 
      className="py-10 mt-0 lg:mt-25 h-screen max-w-[1440px] mx-auto relative" // Added bg classes for image visibility
      style={{ backgroundImage: `url(${bannerImage1.src})`, width: "100%", height: "100%" }} // Fixed: Use .src for Next.js image import
    >
      <div className="container px-10"> {/* Wrapper for responsive padding */}
        <h1 className="font-hind text-6xl font-semibold text-black leading-tight mb-9"> {/* Added for contrast/debug */}
          <span className="text-[#29B57E]">আপনার শিশুর</span> শিখার যাত্রা শুরু হোক আজই!
        </h1>
        <p className="font-hind text-lg mb-9 text-[#4E4E4E] max-w-2xl leading-relaxed"> {/* Apply to <p> too if needed */}
          আমাদের প্ল্যাটফর্মটি শিশুদের জন্য সম্পূর্ণ নিরাপদ এবং সহজে ব্যবহারযোগ্য। পিতামাতারা তাদের সন্তানের শেখার অগ্রগতি খুব সহজেই পর্যবেক্ষণ করতে পারবেন। শিশুদের শেখার প্রতিটি ধাপে আমরা রাখছি তাদের জন্য বিশেষ গাইডলাইন।
        </p>
        <Button />
      </div>
    <div className="absolute right-0 top-100 transform -translate-y-1/2 hidden sm:block pointer-events-none">
        <Image src={childImage} alt="" width={childImage.width} height={childImage.height} />
    </div>
    </div>
  );
}