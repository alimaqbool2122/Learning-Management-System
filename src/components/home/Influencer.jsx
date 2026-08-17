import Link from "next/link";
import Image from "next/image";
import ROUTES from "@/constants/routes";
import { assets } from "@/constants/assets";
import { teachingSteps } from "@/data/home";
import { ArrowRightIcon } from "@/components/svg/Icons";

export default function Influencer() {
  return (
    <section className="bg-[#F5F7FA] pt-12 xl:pt-20 pb-45 xl:pb-80">
      <div className="container">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-6 relative overflow-hidden bg-[linear-gradient(to_right,#CC522B,#FF6636)] text-white p-7 lg:p-10">
            <h2 className="text-2xl xl:text-[32px] font-bold mb-3 capitalize">
              Become an instructor
            </h2>
            <p className="text-sm max-w-85 leading-6">
              Instructors from around the world teach millions of students on
              Udemy. We provide the tools and skills to teach what you love.
            </p>
            <Link
              href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
              className="relative z-10 inline-flex items-center px-6 py-3.5 bg-white border-2 border-transparent text-[#FF6636] text-base font-semibold gap-3 capitalize mt-6 w-fit duration-500 ease-linear hover:bg-transparent hover:text-white hover:border-white"
            >
              Start Teaching
              <ArrowRightIcon />
            </Link>
            <Image
              src={assets.Become_Instructor}
              alt="start-teaching"
              aria-hidden
              className="hidden md:block absolute bottom-0 right-0 h-full w-auto object-contain object-bottom pointer-events-none"
            />
          </div>
          <div className="col-span-12 xl:col-span-6 bg-white space-y-7 p-7 lg:p-10">
            <h2 className="text-2xl xl:text-3xl text-[#1D2026] font-bold capitalize">
              Your teaching & earning steps
            </h2>
            <ul className="grid grid-cols-12 gap-5">
              {teachingSteps.map(({ id, bg, color, label }) => (
                <li
                  key={id}
                  className="col-span-12 sm:col-span-6 flex items-center gap-4"
                >
                  <span
                    className={`size-13 grid place-items-center text-2xl font-semibold rounded-full shrink-0 ${bg} ${color}`}
                  >
                    {id}
                  </span>
                  <h3 className="text-[#1D2026] text-base">{label}</h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
