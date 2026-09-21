import ROUTES from "@/constants/routes";
import { ArrowRightIcon } from "../svg/Icons";
import { courses } from "@/data/courses";
import CourseCard from "../courses/CourseCard";
import Button from "../common/Button";
import Image from "next/image";
import { assets } from "@/constants/assets";

const RelatedCourse = ({ courseId }) => {
  const current = courses.find((c) => String(c.id) === String(courseId));
  const relatedCourses = current
    ? courses
        .filter(
          (c) =>
            c.category === current.category && String(c.id) !== String(courseId),
        )
        .slice(0, 4)
    : [];

  return (
    <div className="border-t border-[#E9EAF0] py-12 xl:py-20">
      <div className="container space-y-10">
        {/* top header */}
        <div className="flex justify-between items-center">
          <h1 className="text-gray-900 font-semibold text-[22px] sm:text-2xl md:text-4xl xl:text-[40px] capitalize">
            Related Courses
          </h1>
          <Button className="py-3!" href={ROUTES.COURSES} icon={ArrowRightIcon}>
            View All
          </Button>
        </div>
        <ul className="grid grid-cols-12 gap-6">
          {relatedCourses.length > 0 ? (
            relatedCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} i={i + 4} />
            ))
          ) : (
            <li className="grid col-span-12 place-items-center py-10">
              <Image
                src={assets.no_found}
                alt="no-found"
                width={152}
                height={97}
              />
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default RelatedCourse;
