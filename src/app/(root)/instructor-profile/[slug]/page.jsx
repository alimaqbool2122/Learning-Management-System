"use client";
import Image from "next/image";
import { assets } from "@/constants/assets";
import {
  CrownIcon,
  GlobeSimpleIcon,
  PlayCircleIcon,
  StarIcon,
  UserIcon,
} from "@/components/svg/Icons";
import Link from "next/link";
import { instructorlLink } from "@/data/course-details";
import InstructorCourses from "@/components/instructor/InstructorCourses";
import CourseTabs from "@/components/common/CourseTabs";
import InstructorReviews from "@/components/instructor/InstructorReviews";
const tabs = [
  {
    title: "Courses",
    component: InstructorCourses,
    count: "02",
  },
  {
    title: "Review",
    component: InstructorReviews,
  },
];
const page = () => {
  return (
    <div className="pt-19 pb-20">
      <div className="bg-[#FFEEE8] w-full h-70" />
      <div className="container -mt-55 space-y-10">
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between bg-white border border-[#FFDDD1] p-5 lg:p-8 xl:p-10">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-50 h-50 rounded-full overflow-hidden shrink-0">
              <Image
                src={assets.Instructor_4}
                alt="Vako Shvili"
                fill
                className="object-contain"
              />
            </div>
            <div className="space-y-4.5 text-center md:text-start">
              <div className="space-y-1.5">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h3 className="text-xl md:text-[32px] font-semibold capitalize">
                    Vako Shvili
                  </h3>
                  <span className="flex items-center gap-1.5 bg-[#FFEEE8] px-3 py-2 text-[#FF6636] text-sm font-semibold">
                    <CrownIcon />
                    Top Rated
                  </span>
                </div>
                <p className="text-base text-gray-600">
                  Web Designer & Best-Selling Instructor
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 lg:gap-y-0">
                <div className="flex items-center gap-1.5 text-[#FD8E1F]">
                  <StarIcon width={24} height={24} />
                  <span className="text-base text-gray-900 font-medium mt-0.5">
                    4.9
                  </span>
                  <span className="text-sm text-gray-600 mt-0.75 capitalize">
                    Course rating
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#564FFD]">
                  <UserIcon width={24} height={24} />
                  <span className="text-base text-gray-900 font-medium mt-0.5">
                    236,568
                  </span>
                  <span className="text-sm text-gray-600 mt-0.75 capitalize">
                    students
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#564FFD]">
                  <PlayCircleIcon width={24} height={24} />
                  <span className="text-base text-gray-900 font-medium mt-0.5">
                    09
                  </span>
                  <span className="text-sm text-gray-600 mt-0.75 capitalize">
                    Courses
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-4 mt-6 md:mt-0">
            <Link
              href="#"
              className="flex items-center justify-center md:justify-end gap-1.5 text-sm text-[#564FFD] font-medium duration-400 ease-linear hover:text-[#FF6636]"
            >
              <GlobeSimpleIcon />
              https://www.vakoshvili.com
            </Link>
            <ul className="flex items-center gap-2">
              {instructorlLink.map((item) => (
                <li key={item.id}>
                  <button className="size-12 grid place-content-center bg-[#F5F7FA] text-gray-700 text-sm font-medium duration-400 ease-linear hover:bg-[#FF6636] hover:text-white">
                    {item.icon}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Instructor Tabs */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 h-fit p-6 border border-[#E9EAF0] space-y-4">
            <h3 className="text-lg font-medium text-gray-900 uppercase">
              About Me
            </h3>
            <p className="text-sm text-gray-600">
              One day Vako had enough with the 9-to-5 grind, or more like 9-to-9
              in his case, and quit his job, or more like got himself fired from
              his own startup.
            </p>
            <p className="text-sm text-gray-600">
              He decided to work on his dream: be his own boss, travel the
              world, only do the work he enjoyed, and make a lot more money in
              the process. No more begging for vacation days and living from
              paycheck to paycheck. After trying everything from e-commerce
              stores to professional poker his lucky break came when he started
              freelance design. Vako fell in love with the field that gives him
              the lifestyle of his dreams.
            </p>
            <p className="text-sm text-gray-600">
              Vako realizes that people who take courses on Udemy want to
              transform their lives. Today with his courses and mentoring Vako
              is helping thousands of people transform their lives, just like he
              did once.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            {/* course tabs */}
            <CourseTabs
              tabs={tabs}
              defaultTab="Courses"
              tabsClassName="md:justify-start gap-4 lg:gap-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
