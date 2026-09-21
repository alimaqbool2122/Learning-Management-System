"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ROUTES from "@/constants/routes";
import { StarIcon, UserIcon } from "../svg/Icons";
import CustomPagination from "../common/CustomPagination";
import { assets } from "@/constants/assets";

const PAGE_SIZE = 9;

const CourseProducts = ({ courses = [] }) => {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [courses]);

  const totalPages = Math.max(1, Math.ceil(courses.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const items = useMemo(
    () => courses.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    [courses, current],
  );

  if (!courses.length) {
    return (
      <div className="grid place-items-center py-10">
        <Image src={assets.no_found} alt="no-found" width={152} height={97} />
      </div>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-12 gap-6">
        {items.map((course, i) => (
          <li
            key={course.id}
            className="group col-span-12 sm:col-span-6 lg:col-span-4 grid grid-rows-subgrid row-span-5 gap-0 px-4 bg-white border border-[#E9EAF0] duration-500 ease-linear hover:shadow-[0_2px_6px_0_rgba(29,32,38,0.09)] overflow-hidden"
          >
            <Link href={ROUTES.COURSE_DETAIL(course.id)} className="contents">
              <span className="relative w-[calc(100%+2rem)] aspect-244/183 block -mx-4 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  priority={i < 3}
                  className="object-contain ease-linear duration-400 hover:scale-115"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </span>
            </Link>
            <div className="flex justify-between items-center mt-4">
              <span
                className={`text-[10px] font-medium px-1.5 py-1 uppercase ${i & 1 ? "bg-[#EBEBFF] text-[#342F98]" : "bg-[#FFEEE8] text-[#993D20]"}`}
              >
                {course.category}
              </span>
              <span className="text-base text-[#FF6636] font-semibold">
                {course.price}
              </span>
            </div>

            <Link href={ROUTES.COURSE_DETAIL(course.id)}>
              <h2 className="text-sm font-medium text-[#1D2026] line-clamp-2 mt-2.5 duration-500 group-hover:text-[#FF6636]">
                {course.title}
              </h2>
            </Link>

            <div className="border-t border-[#E9EAF0] mt-3.5 pt-3.5 -mx-4" />

            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-1 text-[#FD8E1F]">
                <StarIcon />
                <span className="text-sm text-[#4E5566] font-medium mt-0.75">
                  {course.ratings}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#564FFD]">
                <UserIcon />
                <span className="text-sm text-[#4E5566] font-medium">
                  {course.student}
                </span>
                <span className="text-sm text-[#8C94A3]">students</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {totalPages > 1 && (
        <div className="pt-5 lg:pt-10">
          <CustomPagination
            currentPage={current}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </>
  );
};

export default CourseProducts;
