import PopularTools from "@/components/categories/PopularTools";
import { bestSellingCourses, topInstructor } from "@/data/home";
import CourseCard from "@/components/courses/CourseCard";
import StartLearning from "@/components/home/StartLearning";
import React from "react";
import InstructorCard from "@/components/instructor/InstructorCard";

const page = () => {
  return (
    <>
      {/* Selling Courses */}
      <div className="pt-32 pb-12 xl:pb-20">
        <div className="container space-y-8 md:space-y-10">
          <h2 className="text-gray-900 font-semibold text-2xl md:text-4xl xl:text-[40px] text-center capitalize">
            Best selling courses in Web Development
          </h2>
          <ul className="grid grid-cols-12 gap-6">
            {bestSellingCourses.length > 0 ? (
              bestSellingCourses.map((course, i) => (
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
      {/* Popular Tools */}
      <PopularTools />
      {/* Top Instructors */}
      <div className="bg-[#F5F7FA] py-12 xl:py-20">
        <div className="container space-y-8 md:space-y-10">
          <h2 className="text-gray-900 font-semibold text-2xl md:text-4xl xl:text-[40px] text-center capitalize">
            Popular instructor in Web Development
          </h2>
          {/* instructor cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
            {topInstructor.length > 0 ? (
              topInstructor.map((instructor) => (
                <InstructorCard key={instructor.id} instructor={instructor} />
              ))
            ) : (
              <p className="text-center col-span-12 text-gray-900 font-semibold text-xl capitalize">
                No Instructor found.
              </p>
            )}
          </ul>
        </div>
      </div>
      {/* Start Learning */}
      <StartLearning />
    </>
  );
};

export default page;
