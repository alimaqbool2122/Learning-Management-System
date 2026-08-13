import { bestSellingCourses } from "@/data/home";
import CourseCard from "../courses/CourseCard";

const InstructorCourses = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl md:text-2xl font-semibold">
        Vako Courses <span className="font-normal">(02)</span>
      </h2>
      <ul className="grid grid-cols-12 gap-6">
        {bestSellingCourses.length > 0 ? (
          bestSellingCourses.map((course, i) => (
            <CourseCard
              key={course.id}
              course={course}
              i={i}
              className="lg:col-span-6 xl:col-span-6"
            />
          ))
        ) : (
          <p className="text-center col-span-12 text-gray-900 font-semibold text-xl capitalize">
            No courses found.
          </p>
        )}
      </ul>
    </div>
  );
};

export default InstructorCourses;
