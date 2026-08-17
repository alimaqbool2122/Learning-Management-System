import SectionTitle from "@/components/common/SectionTitle";
import { ArrowRightIcon } from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import { aboutGallery } from "@/data/about";
import {
  careerBanner,
  careerTeam,
  careerBenefits,
  careerPositions,
} from "@/data/career";
import { trustedCompanies } from "@/data/home";
import Image from "next/image";
import Link from "next/link";

const Page = () => {
  return (
    <div className="pt-19">
      <SectionTitle
        title="Career"
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Career", href: ROUTES.CAREER },
        ]}
      />
      {/* Career banner */}
      <div className="pt-8 lg:pt-0 container grid grid-cols-12 items-center gap-6">
        <div className="col-span-12 lg:col-span-6 lg:max-w-132 space-y-5">
          <h2 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px]">
            {careerBanner.title}
          </h2>
          <p className="text-gray-700 text-base">{careerBanner.description}</p>
          <Link
            href="#open-positions"
            className="inline-block mt-2 px-6 py-3 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
          >
            View Open Positions
          </Link>
        </div>
        <div className="col-span-12 lg:col-span-6 mx-auto">
          <Image
            src={assets.carrer_banner}
            alt="banner-image"
            width={648}
            height={600}
            priority
            className="object-contain"
          />
        </div>
      </div>
      {/* join team */}
      <div className="bg-[#F5F7FA] py-10 xl:py-20 border-t border-[#F5F7FA]">
        <div className="container">
          <div className="grid grid-cols-12 items-center gap-6 xl:gap-0">
            <div className="col-span-12 lg:col-span-5">
              <Image
                src={assets.Union}
                alt="banner-image"
                width={648}
                height={522}
                priority
                className="object-contain"
              />
            </div>
            <div className="col-span-12 lg:col-span-7 lg:max-w-134 mx-auto space-y-10">
              <div className="space-y-5">
                <h2 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px]">
                  {careerTeam.title}
                </h2>
                <p className="text-gray-700 text-base">
                  {careerTeam.description}
                </p>
              </div>
              <ul className="grid grid-cols-12 gap-6">
                {careerTeam.teamMembers.map((team) => (
                  <li
                    key={team.id}
                    className="col-span-12 p-8 bg-white flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start md:text-start text-center gap-3"
                  >
                    <div className="size-9 bg-[#23BD33] text-white rounded-full grid place-items-center shrink-0">
                      {team.icon}
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-base font-medium text-gray-900">
                        {team.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {team.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* benefits */}
      <div className="container py-10 xl:py-20 space-y-10">
        <h2 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px] text-center">
          {careerBenefits.title}
        </h2>
        <ul className="grid grid-cols-12 gap-6">
          {careerBenefits.benefits.map((benefit) => (
            <li
              key={benefit.id}
              className={`${benefit.bg} col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3 p-8 space-y-8`}
            >
              <div
                className={`size-18 grid place-items-center ${benefit.color} bg-white`}
              >
                {benefit.icon}
              </div>
              <h4 className="text-base font-medium text-gray-900 line-clamp-1">
                {benefit.title}
              </h4>
            </li>
          ))}
        </ul>
      </div>
      {/* gallery */}
      <div className="border-t border-[#E9EAF0] py-10 xl:py-20">
        <div className="container grid grid-cols-12 gap-7 lg:gap-0 items-center">
          <div className="col-span-12 lg:col-span-5 lg:max-w-110">
            <span className="text-base font-medium text-[#FF6636] mb-2 block">
              {aboutGallery.subTitle}
            </span>
            <h2 className="text-2xl xl:text-[40px] xl:leading-12 text-gray-900 font-semibold">
              {aboutGallery.title}
            </h2>
            <p className="text-base text-[#4E5566] mt-5">
              {aboutGallery.description}
            </p>
            <Link
              href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
              className="inline-flex items-center gap-3 px-6 py-3.5 mt-6 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
            >
              Join our team
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-934/564 overflow-hidden">
              <Image
                src={assets.Gallery}
                alt={aboutGallery.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      {/* trusted companies */}
      <div className="bg-white border border-[#E9EAF0] py-10 xl:py-20 -mb-30 xl:-mb-60 relative z-10 max-w-350 mx-auto">
        <section className="container">
          <div className="grid grid-cols-12 items-center gap-6">
            <div className="col-span-12 xl:col-span-4 space-y-4 text-center xl:text-start">
              <h2 className="text-[28px] md:text-[32px] text-gray-900 font-semibold lg:leading-10">
                We Just keep growing with 6.3k Companies
              </h2>
              <p className="text-sm text-gray-600 max-w-85 mx-auto xl:mx-0">
                Nullam egestas tellus at enim ornare tristique. Class aptent
                taciti sociosqu ad litora torquent
              </p>
            </div>
            <ul className="col-span-12 xl:col-span-8 grid grid-cols-12 gap-6">
              {trustedCompanies.map(({ id, logo }) => (
                <li
                  key={id}
                  className="col-span-6 md:col-span-4 lg:col-span-3 h-25 bg-white shadow-[0px_0px_32px_0px_rgba(9,26,68,0.07)] grid place-items-center"
                >
                  <Image
                    src={logo}
                    alt=""
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      {/* open position */}
      <div
        id="open-positions"
        className="bg-[#F5F7FA] pb-10 xl:pb-20 pt-40 xl:pt-80"
      >
        <div className="container space-y-10">
          <h2 className="text-gray-900 font-semibold text-[26px] md:text-4xl xl:text-[40px] text-center">
            {careerPositions.title}
          </h2>
          <ul className="grid grid-cols-12 gap-6">
            {careerPositions.positions.map((position) => (
              <li
                key={position.id}
                className="col-span-12 md:col-span-6 xl:col-span-4 bg-white p-4 sm:p-5 md:p-6 space-y-5"
              >
                <Link
                  href={ROUTES.CAREER_DETAIL(position.id)}
                  className="inline-block"
                >
                  <h4 className="text-base sm:text-lg xl:text-xl font-medium text-gray-900 line-clamp-1 duration-500 ease-linear hover:text-[#FF6636]">
                    {position.title}
                  </h4>
                </Link>
                <ul className="flex flex-wrap items-center gap-4">
                  {position.facts.map((fact) => (
                    <li key={fact.id} className="flex items-center gap-1.5">
                      <span className={fact.color}>{fact.icons}</span>
                      <span className="text-sm text-gray-700">
                        {fact.label}
                      </span>
                    </li>
                  ))}
                </ul>
                {/* divider */}
                <div className="border-b -mx-6 border-[#E9EAF0] pt-1"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#E34444] font-medium">
                    Deadline:{" "}
                    <span className="font-normal text-gray-600">
                      {position.deadline}
                    </span>
                  </span>
                  <Link
                    href={ROUTES.CAREER_DETAIL(position.id)}
                    className="size-12 bg-[#FFEEE8] grid place-items-center text-[#FF6636]"
                  >
                    <ArrowRightIcon />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Page;
