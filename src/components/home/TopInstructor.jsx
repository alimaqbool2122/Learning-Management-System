import Link from "next/link";
import ROUTES from "@/constants/routes";
import { topInstructor } from "@/data/home";
import { ArrowRightIcon } from "@/components/svg/Icons";
import InstructorCard from "../instructor/InstructorCard";

export default function TopInstructor() {
  return (
    <section className="bg-white border border-[#E9EAF0] py-12 xl:py-20 -mt-30 xl:-mt-60 relative z-10 max-w-350 mx-auto">
      <div className="container space-y-8 md:space-y-10">
        <h2 className="text-gray-900 font-semibold text-2xl md:text-4xl xl:text-[40px] text-center capitalize">
          Top instructor of the month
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
        <div className="flex flex-wrap items-center justify-center gap-3">
          <p className="text-sm text-[#4E5566] text-center">
            Thousands of students waiting for a instructor. Start teaching &
            earning now!.
          </p>
          <Link
            href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
            className="text-sm text-[#FF6636] font-medium flex items-center gap-2 duration-500 ease-linear hover:text-[#1D2026]"
          >
            Become Instructor
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
