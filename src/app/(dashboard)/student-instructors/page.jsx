"use client";
import { useState } from "react";
import { topInstructor } from "@/data/home";
import { useRouter } from "next/navigation";
import ROUTES from "@/constants/routes";
import Image from "next/image";
import CustomPagination from "@/components/common/CustomPagination";
import DropDownSelector from "@/components/common/DropDownSelector";
import {
  MagnifyingGlassIcon,
  StarIcon,
  UserIcon,
} from "@/components/svg/Icons";
import Link from "next/link";

const page = () => {
  const [statusOption, setStatusOption] = useState("All Courses");
  const [teacherOption, setTeacherOption] = useState("All Teachers");
  const router = useRouter();
  const handleClick = (id) => {
    router.push(ROUTES.COURSE_DETAIL(id));
  };
  const handleWatch = (id) => {
    router.push(ROUTES.WATCH_COURSE(id));
  };

  // status option
  const statusOptions = [
    "All Courses",
    "Active Courses",
    "Completed Courses",
    "UnCompleted Courses",
  ];
  // teachers option
  const teacherOptions = [
    "Teacher Name 1",
    "Teacher Name 2",
    "Teacher Name 3",
    "Teacher Name 4",
  ];
  return (
    <div className="container pb-12 lg:pb-20">
      <div className="space-y-10 sm:-mx-3">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Instructors <span className="font-normal">(241)</span>
          </h2>
          {/* filter's */}
          <ul className="grid grid-cols-12 gap-6">
            <li className="col-span-12 lg:col-span-6 space-y-2">
              <form className="space-y-2">
                <p className="text-xs text-gray-600">Search:</p>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search in your teachers..."
                    className="w-full h-12 px-4.5 pl-13 text-base text-gray-500 placeholder:text-sm border border-[#E9EAF0] outline-[#FF6636]"
                  />
                  <button className="absolute top-1/2 left-4.5 -translate-y-1/2 text-gray-900">
                    <MagnifyingGlassIcon />
                  </button>
                </div>
              </form>
            </li>
            <li className="col-span-12 sm:col-span-6 lg:col-span-3 xl:col-span-4 space-y-2">
              <p className="text-xs text-gray-600">Courses:</p>
              <DropDownSelector
                options={statusOptions}
                selectedOption={statusOption}
                onChange={(option) => setStatusOption(option)}
                minWidth="w-full 2xl:min-w-106"
              />
            </li>
            <li className="col-span-12 sm:col-span-6 lg:col-span-3 xl:col-span-2 space-y-2">
              <p className="text-xs text-gray-600">Teacher:</p>
              <DropDownSelector
                options={teacherOptions}
                selectedOption={teacherOption}
                onChange={(option) => setTeacherOption(option)}
                minWidth="w-full 2xl:min-w-20"
              />
            </li>
          </ul>
        </div>
        {/* courses */}
        <ul className="grid grid-cols-12 gap-6">
          {topInstructor.map((instructor) => (
            <li
              key={instructor.id}
              className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 bg-white border border-gray-100 duration-500 ease-linear hover:shadow-[0_12px_48px_0px_rgba(29,32,38,0.12)]"
            >
              <Link
                href={ROUTES.INSTRUCTOR_PROFILE(instructor.slug)}
                className="block"
              >
                <span className="relative aspect-312/312 block overflow-hidden">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                </span>
              </Link>
              <div className="p-4 text-center">
                <Link href={ROUTES.INSTRUCTOR_PROFILE(instructor.slug)}>
                  <h3 className="text-base font-medium text-gray-900 capitalize mb-1 duration-500 hover:text-[#FF6636]">
                    {instructor.name}
                  </h3>
                </Link>
                <p className="text-gray-500 text-sm capitalize">
                  {instructor.instructor}
                </p>
                <div className="border-t border-[#E9EAF0] mt-3 pt-3 -mx-4" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#FD8E1F]">
                    <StarIcon width={20} height={20} />
                    <span className="text-sm text-[#4E5566] font-medium">
                      {instructor.ratings}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#564FFD]">
                    <UserIcon />
                    <span className="text-sm text-[#4E5566] font-medium">
                      {instructor.student}
                    </span>
                    <span className="text-sm text-[#8C94A3]">students</span>
                  </div>
                </div>
                <button className="w-full mt-4 px-4 h-10 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-sm font-semibold capitalize transition-all duration-500 ease-in-out hover:bg-[#FF6636] hover:text-white hover:border-[#FF6636]">
                  Send message
                </button>
              </div>
            </li>
          ))}
        </ul>
        {/* custom pagination */}
        <CustomPagination />
      </div>
    </div>
  );
};

export default page;
