import ROUTES from "@/constants/routes";
import React from "react";
import { ArrowRightIcon } from "../svg/Icons";
import { recentlyAddedCourses } from "@/data/home";
import CourseCard from "../courses/CourseCard";
import Button from "../common/Button";

const RelatedCourse = () => {
  return (
    <div className="border-t border-[#E9EAF0] py-12 xl:py-20">
      <div className="container space-y-10">
        {/* top header */}
        <div className="flex items-center justify-between">
          <h1 className="text-gray-900 font-semibold text-[22px] sm:text-2xl md:text-4xl xl:text-[40px] capitalize">
            Related Courses
          </h1>
          <Button className="py-3!" href={ROUTES.COURSES} icon={ArrowRightIcon}>
            View All
          </Button>
        </div>
        {/* Recently Course */}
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
      </div>
    </div>
  );
};

export default RelatedCourse;
