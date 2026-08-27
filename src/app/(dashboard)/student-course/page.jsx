"use client";
import { useState } from "react";
import { bestSellingCourses } from "@/data/home";
import { useRouter } from "next/navigation";
import ROUTES from "@/constants/routes";
import Image from "next/image";
import CustomPagination from "@/components/common/CustomPagination";
import { MagnifyingGlassIcon } from "@/components/svg/Icons";
import SearchableSelect from "@/components/common/SearchableSelect";

const page = () => {
  const [selectedOption, setSelectedOption] = useState("Trending");
  const [statusOption, setStatusOption] = useState("All Courses");
  const [teacherOption, setTeacherOption] = useState("All Teachers");
  const router = useRouter();
  const handleClick = (id) => {
    router.push(ROUTES.COURSE_DETAIL(id));
  };
  const handleWatch = (id) => {
    router.push(ROUTES.WATCH_COURSE(id));
  };

  // sort option
  const sortOptions = [
    "Trending",
    "Best Rating",
    "Latest",
    "Price: Low to High",
    "Price: High to Low",
  ];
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
            Courses <span className="font-normal">(957)</span>
          </h2>
          {/* filter's */}
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[2.2fr_1fr_1fr_1fr]">
            <li className="space-y-2">
              <form className="space-y-2">
                <p className="text-xs text-gray-600">Search:</p>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search in your courses..."
                    className="w-full h-12 px-4.5 pl-13 text-base text-gray-500 placeholder:text-sm border border-[#E9EAF0] outline-[#FF6636]"
                  />
                  <button className="absolute top-1/2 left-4.5 -translate-y-1/2 text-gray-900">
                    <MagnifyingGlassIcon />
                  </button>
                </div>
              </form>
            </li>
            <li className="space-y-2">
              <p className="text-xs text-gray-600">Sort by:</p>
              <SearchableSelect
                options={sortOptions}
                value={selectedOption}
                onChange={setSelectedOption}
                className="h-12 mt-0"
                emptyMessage="No category found"
              />
            </li>
            <li className="space-y-2">
              <p className="text-xs text-gray-600">Status:</p>
              <SearchableSelect
                options={statusOptions}
                value={statusOption}
                onChange={setStatusOption}
                className="h-12 mt-0"
                emptyMessage="No course found"
              />
            </li>
            <li className="space-y-2">
              <p className="text-xs text-gray-600">Teacher:</p>
              <SearchableSelect
                options={teacherOptions}
                value={teacherOption}
                onChange={setTeacherOption}
                className="h-12 mt-0"
                emptyMessage="No teacher found"
              />
            </li>
          </ul>
        </div>
        {/* courses */}
        <ul className="grid grid-cols-12 gap-6">
          {bestSellingCourses.map((course, i) => (
            <li
              key={course.id}
              className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 relative group bg-transparent px-4 border border-[#E9EAF0] duration-500 ease-linear hover:bg-white hover:shadow-[0_2px_6px_0_rgba(29,32,38,0.09)] overflow-hidden space-y-4"
            >
              <button
                onClick={() => handleClick(course.id)}
                className="relative w-[calc(100%+2rem)] aspect-244/183 block -mx-4 overflow-hidden"
              >
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-contain duration-400 ease-linear hover:scale-115"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority={i < 4}
                />
              </button>
              <div className="space-y-1.5">
                <p className="text-xs text-gray-600 line-clamp-1">
                  {course.title}
                </p>
                <button onClick={() => handleWatch(course.id)}>
                  <h3 className="text-start text-sm font-medium text-gray-900 line-clamp-1 duration-500 group-hover:text-[#FF6636]">
                    {course.title}
                  </h3>
                </button>
              </div>
              <div className="border-t border-[#E9EAF0] -mx-4" />
              <div className="flex items-center justify-between gap-2 mb-4">
                <button
                  onClick={() => handleWatch(course.id)}
                  className="w-full group-hover:w-1/2 px-4 h-10 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-sm font-semibold capitalize transition-all duration-600 ease-in-out hover:bg-[#FF6636] hover:text-white hover:border-[#FF6636]"
                >
                  Watch Lecture
                </button>
                <p className="text-sm font-medium text-[#23BD33] whitespace-nowrap opacity-0 max-w-0 group-hover:max-w-30 group-hover:opacity-100 overflow-hidden transition-all duration-600 ease-in-out">
                  12% Finish
                </p>
              </div>
              {/* progress */}
              <div className="absolute left-0 bottom-0 w-0 opacity-0 group-hover:w-8/12 group-hover:opacity-100 h-0.5 bg-[#FF6636] transition-all duration-700 ease-in-out"></div>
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
