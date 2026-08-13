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
        <div className="flex flex-wrap items-center justify-between gap-y-2">
          <h2 className="text-[#1D2026] font-semibold text-2xl md:text-4xl xl:text-[40px] capitalize">
            Our feature courses
          </h2>
          <p className="text-sm text-[#4E5566] max-w-106">
            Vestibulum sed dolor sed diam mollis maximus vel nec dolor. Donec
            varius purus et eleifend porta.
          </p>
        </div>

        <ul className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
          {featureCourses.map(
            (
              {
                id,
                image,
                title,
                category,
                price,
                discount,
                user,
                ratings,
                ratingCount,
                student,
                level,
                duration,
              },
              i,
            ) => (
              <li
                key={id}
                className="group flex flex-col sm:flex-row bg-white border border-[#E9EAF0] overflow-hidden duration-500 ease-linear hover:shadow-[0_4px_16px_0_rgba(29,32,38,0.12)]"
              >
                <Link href={ROUTES.COURSE_DETAIL(id)} className="contents">
                  <span className="relative w-full sm:w-40 md:w-45 lg:w-50 shrink-0 h-45 sm:h-auto overflow-hidden">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover duration-500 ease-linear group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, 200px"
                    />
                  </span>
                </Link>
                <div className="flex flex-col flex-1 p-4 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[12px] font-medium px-1.5 py-1 uppercase ${i & 1 ? "bg-[#EBEBFF] text-[#342F98]" : "bg-[#FFEEE8] text-[#993D20]"}`}
                    >
                      {category}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-lg text-[#1D2026]">{price}</span>
                      <del className="text-sm text-[#A1A5B3]">{discount}</del>
                    </div>
                  </div>
                  <Link href={ROUTES.COURSE_DETAIL(id)}>
                    <h3 className="text-sm font-medium text-[#1D2026] line-clamp-2 mt-2.5 duration-500 group-hover:text-[#FF6636]">
                      {title}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between mt-3 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Image
                        src={assets.Photo}
                        alt=""
                        width={28}
                        height={28}
                        className="rounded-full object-cover shrink-0"
                      />
                      <span className="text-sm text-[#4E5566] capitalize">
                        {user}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 text-[#FD8E1F]">
                      <StarIcon />
                      <span className="text-sm text-[#4E5566] font-medium">
                        {ratings}
                      </span>
                      <span className="text-sm text-[#8C94A3]">
                        {ratingCount}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-[#E9EAF0] mt-3.5 pt-3.5 -mx-4" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[#564FFD]">
                      <UserIcon />
                      <span className="text-sm text-[#4E5566] font-medium">
                        {student}
                      </span>
                      <span className="text-sm text-[#8C94A3]">students</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#E34444]">
                      <ChartIcon />
                      <span className="text-sm text-[#4E5566] capitalize">
                        {level}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#23BD33]">
                      <ClockIcon />
                      <span className="text-sm text-[#4E5566] capitalize">
                        {duration}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
