import Link from "next/link";
import ROUTES from "@/constants/routes";
import { recentlyAddedCourses } from "@/data/home";
import CourseCard from "../courses/CourseCard";
import { ArrowRightIcon } from "@/components/svg/Icons";

export default function RecentlyCourse() {
  return (
    <section className="bg-white py-12 xl:py-20">
      <div className="container space-y-8 md:space-y-10">
        <h2 className="text-[#1D2026] font-semibold text-2xl md:text-4xl xl:text-[40px] text-center capitalize">
          Recently added courses
        </h2>

        <ul className="grid grid-cols-12 gap-6">
          {recentlyAddedCourses.length > 0 ? (
            recentlyAddedCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} i={i} />
            ))
          ) : (
            <p className="text-center col-span-12 text-gray-900 font-semibold text-xl capitalize">
              No courses found.
            </p>
          )}
        </ul>

        <div className="flex justify-center">
          <Link
            href={ROUTES.COURSES}
            className="flex items-center gap-2 px-6 py-3.5 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-base font-semibold capitalize duration-500 ease-linear hover:bg-[#FF6636] hover:text-white hover:border-[#FF6636]"
          >
            Browse all Course
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
