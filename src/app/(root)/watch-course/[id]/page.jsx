"use client";
import { use, useState } from "react";
import { ArrowLeftIcon } from "@/components/svg/Icons";
import CourseContent from "@/components/watched-course/CourseContent";
import CourseVideo from "@/components/watched-course/CourseVideo";
import { curriculum } from "@/data/course-details";
import Link from "next/link";
import ReviewModal from "@/components/watched-course/ReviewModal";

const page = ({ params }) => {
  const { id } = use(params);
  const [open, setOpen] = useState(false);
  return (
    <div className="pt-18 space-y-8">
      <div className="bg-[#F5F7FA] py-5">
        <div className="px-3 lg:px-8 flex flex-col xl:flex-row items-center lg:items-start xl:justify-between">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link
              href={`/course-details/${id}`}
              className="size-14.5 bg-white rounded-full grid place-items-center shrink-0"
            >
              <ArrowLeftIcon />
            </Link>
            <div className="space-y-2">
              <h2 className="text-base md:text-lg text-gray-900 font-medium">
                Complete Website Responsive Design: from Figma to Webflow to
                Website Design
              </h2>
              <ul className="flex flex-wrap items-center gap-4">
                {curriculum.map((item) => (
                  <li key={item.id} className="flex items-center gap-1.5">
                    <span className="text-[#FD8E1F]">{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-5 xl:mt-0">
            <button
              onClick={() => setOpen(true)}
              className="px-6 py-3 border-2 border-transparent bg-white text-[#FF6636] text-base font-semibold capitalize duration-400 ease-linear hover:border-gray-900 hover:text-gray-900"
            >
              Write a Review
            </button>
            <button className="px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]">
              Next lecture
            </button>
          </div>
        </div>
      </div>
      {/* course content */}
      <div className="px-3 lg:px-8 grid grid-cols-12 gap-6 mb-8">
        <CourseVideo />
        <CourseContent />
      </div>
      {/* Review Modal */}
      <ReviewModal open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default page;
