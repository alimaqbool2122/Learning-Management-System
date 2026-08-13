"use client";
import Image from "next/image";
import Breadcrumb from "../common/Breadcrumb";
import ROUTES from "@/constants/routes";
import { StarIcon } from "../svg/Icons";
import { assets } from "@/constants/assets";
import Link from "next/link";
import CourseTabs from "../common/CourseTabs";
import Overview from "./Overview";
import Curriculum from "./Curriculum";
import Instructor from "./Instructor";
import Review from "./Review";
import { useParams } from "next/navigation";

const tabs = [
  {
    title: "Overview",
    component: Overview,
  },
  {
    title: "Curriculum",
    component: Curriculum,
  },
  {
    title: "Instructor",
    component: Instructor,
  },
  {
    title: "Review",
    component: Review,
  },
];

const stars = Array(5).fill(null);

const CourseDetails = () => {
  const params = useParams();
  const id = params?.id;

  return (
    <div className="col-span-12 xl:col-span-8 pb-12 xl:pb-20">
      <Breadcrumb
        items={[
          { label: "Home", href: ROUTES.HOME },
          { label: "Development", href: ROUTES.COURSES },
          { label: "Web Development", href: ROUTES.COURSES },
          { label: "Webflow", href: ROUTES.COURSES },
        ]}
      />

      <h1 className="text-gray-900 text-xl sm:text-2xl lg:text-3xl xl:text-[32px] font-semibold mt-3 max-w-218">
        Complete Website Responsive Design: from Figma to Webflow to Website
        Design
      </h1>

      <p className="text-gray-700 text-base sm:text-lg lg:text-base xl:text-xl mt-6">
        3 in 1 Course: Learn to design websites with Figma, build with Webflow,
        and make a living freelancing.
      </p>

      <div className="flex flex-wrap items-center justify-center sm:justify-between mt-10 mb-11 space-y-4 sm:space-y-0">
        <div className="flex items-center gap-3">
          <div className="relative w-12.5 h-12.5 border-2 border-white rounded-full overflow-hidden">
            <Image
              src={assets.user}
              alt="Dianne Russell"
              fill
              className="object-contain"
            />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm text-gray-600">Created by:</p>
            <h2 className="text-gray-900 text-base font-medium">
              Dianne Russell
            </h2>
          </div>
        </div>

        <ul className="flex items-center gap-0.5 text-[#FD8E1F]">
          {stars.map((_, i) => (
            <li key={i}>
              <StarIcon width={24} height={24} />
            </li>
          ))}
          <li className="flex items-center gap-1 ml-2">
            <span className="text-gray-900 font-semibold text-base">4.8</span>
            <span className="text-sm text-gray-600">(451,444 Rating)</span>
          </li>
        </ul>
      </div>

      <div className="relative mb-6">
        <div className="relative aspect-872/492">
          <Image
            src={assets.Trailer}
            alt="Course trailer"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 872px"
            className="object-contain"
          />
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes ripple-pulse {
            0% { transform: scale(1); opacity: 0.6; }
            100% { transform: scale(2.2); opacity: 0; }
          }
          .play-ripple-1 {
            animation: ripple-pulse 2s ease-out infinite;
          }
          .play-ripple-2 {
            animation: ripple-pulse 2s ease-out infinite 0.7s;
          }
        `,
          }}
        />

        <Link
          href={ROUTES.WATCH_COURSE(id)}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-18 h-18 cursor-pointer"
        >
          <span className="play-ripple-1 absolute inset-0 rounded-full bg-white" />
          <span className="play-ripple-2 absolute inset-0 rounded-full bg-white" />
          <div className="relative z-10 size-18 bg-white rounded-full grid place-items-center">
            <Image src={assets.Play} alt="" width={15} height={18} />
          </div>
        </Link>
      </div>

      {/* course tabs */}
      <CourseTabs tabs={tabs} defaultTab="Overview" />
    </div>
  );
};

export default CourseDetails;
