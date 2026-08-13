import Link from "next/link";
import ROUTES from "@/constants/routes";
import { StartlearningStats } from "@/data/home";

export default function StartLearning() {
  return (
    <section className="bg-gray-900 py-12.5 xl:py-25 text-white shadow-[inset_0_-1px_0px_0px_rgba(54,59,71,0.5)]">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between">
          <div className="xl:max-w-142 space-y-5">
            <h2 className="font-semibold text-2xl md:text-4xl xl:text-[40px] md:leading-12 capitalize">
              Start learning with 67.1k students around the world.
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={ROUTES.SIGN_IN}
                className="inline-flex items-center px-6 py-3.5 bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-[#363B47]/50"
              >
                Join the Family
              </Link>
              <Link
                href={ROUTES.COURSES}
                className="inline-flex items-center px-6 py-3.5 bg-[#363B47]/50 text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-[#FF6636] hover:shadow-[0px_6px_20px_0px_rgba(204,82,43,0.5)]"
              >
                Browse all courses
              </Link>
            </div>
          </div>
          <ul className="grid grid-cols-12 gap-6 2xl:gap-12 mt-8 xl:mt-0">
            {StartlearningStats.map(({ id, count, title }) => (
              <li key={id} className="col-span-6 sm:col-span-4 space-y-1">
                <p className="text-[40px] font-semibold">{count}</p>
                <p className="text-base font-medium text-gray-300">{title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
