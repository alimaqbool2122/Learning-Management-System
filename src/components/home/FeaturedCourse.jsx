import Link from "next/link";
import Image from "next/image";
import ROUTES from "@/constants/routes";
import { assets } from "@/constants/assets";
import { featureCourses } from "@/data/home";
import {
  ChartIcon,
  ClockIcon,
  StarIcon,
  UserIcon,
} from "@/components/svg/Icons";

export default function FeaturedCourse() {
  return (
    <section className="bg-white border border-[#E9EAF0] py-12 xl:py-20 -mt-30 xl:-mt-60 relative z-10 max-w-350 mx-auto">
      <div className="container space-y-8 md:space-y-10">
        <div className="flex flex-wrap gap-y-2 justify-between items-center">
          <h2 className="text-[#1D2026] font-semibold text-2xl md:text-4xl xl:text-[40px] capitalize">
            Our feature courses
          </h2>
          <p className="text-sm text-[#4E5566] max-w-106">
            Vestibulum sed dolor sed diam mollis maximus vel nec dolor. Donec
            varius purus et eleifend porta.
          </p>
        </div>

        <ul className="grid grid-cols-12 gap-6">
          {featureCourses.map((course, i) => (
            <li
              key={course.id}
              className="col-span-12 xl:col-span-6 group bg-white border border-[#E9EAF0] overflow-hidden duration-500 ease-linear hover:shadow-[0px_12px_32px_0px_rgba(29,32,38,0.1)]"
            >
              <div className="md:flex md:items-center">
                <Link href={ROUTES.COURSE_DETAIL(course.id)}>
                  <div className="overflow-hidden relative w-full md:w-55 aspect-220/188 shrink-0">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover duration-500 ease-linear group-hover:scale-110"
                    />
                  </div>
                </Link>
                <div className="flex-1 px-4 py-4 md:px-5 md:py-0">
                  <div className="flex gap-2 justify-between items-center">
                    <span
                      className={`text-[10px] font-medium px-1.5 py-1 uppercase ${i & 1 ? "bg-[#EBEBFF] text-[#342F98]" : "bg-[#FFEEE8] text-[#993D20]"}`}
                    >
                      {course.category}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-lg text-[#1D2026]">
                        {course.price}
                      </span>
                      <del className="text-sm text-[#A1A5B3]">
                        {course.discount}
                      </del>
                    </div>
                  </div>
                  <Link href={ROUTES.COURSE_DETAIL(course.id)}>
                    <h3 className="text-sm font-medium text-[#1D2026] line-clamp-2 mt-2.5 duration-500 group-hover:text-[#FF6636]">
                      {course.title}
                    </h3>
                  </Link>
                  <div className="flex gap-2 justify-between items-center mt-4">
                    <div className="flex gap-2 items-center min-w-0">
                      <Image
                        src={assets.Photo}
                        alt=""
                        width={28}
                        height={28}
                        className="object-cover rounded-full shrink-0"
                      />
                      <span className="text-sm text-[#4E5566] capitalize">
                        {course.user}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 text-[#FD8E1F]">
                      <StarIcon />
                      <span className="text-sm text-[#4E5566] font-medium">
                        {course.ratings}
                      </span>
                      <span className="text-sm text-[#8C94A3]">
                        {course.ratingCount}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-[#E9EAF0] mt-4 pt-4 -mx-5" />
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-[#564FFD]">
                      <UserIcon />
                      <span className="text-sm text-[#4E5566] font-medium">
                        {course.student}
                      </span>
                      <span className="text-sm text-[#8C94A3] hidden sm:block">
                        students
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#E34444]">
                      <ChartIcon />
                      <span className="text-sm text-[#4E5566] capitalize">
                        {course.level}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#23BD33]">
                      <ClockIcon />
                      <span className="text-sm text-[#4E5566] capitalize">
                        {course.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
