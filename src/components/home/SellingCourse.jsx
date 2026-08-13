import { bestSellingCourses } from "@/data/home";
import CourseCard from "../courses/CourseCard";

const SellingCourse = () => {
  return (
    <section className="bg-[#F5F7FA] pt-10 xl:pt-20 pb-45 xl:pb-80">
      <div className="container space-y-8 md:space-y-10">
        <h2 className="text-gray-900 font-semibold text-2xl md:text-4xl xl:text-[40px] text-center capitalize">
          Best selling courses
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
    </section>
  );
};

export default SellingCourse;
