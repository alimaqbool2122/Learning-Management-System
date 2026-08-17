"use client";
import { ArrowRightIcon } from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import ROUTES from "@/constants/routes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DashboardHeader = () => {
  const pathname = usePathname();
  const dashboardRoutes = [
    {
      path: ROUTES.DASHBOARD,
      label: "Dashboard",
    },
    {
      path: ROUTES.STUDENT_COURSE,
      label: "Courses",
    },
    {
      path: ROUTES.STUDENT_INSTRUCTORS,
      label: "Teachers",
    },
    {
      path: ROUTES.STUDENT_MESSAGE,
      label: "Message",
    },
    {
      path: ROUTES.WISHLIST,
      label: "Wishlist",
    },
    {
      path: ROUTES.STUDENT_PURCHASE_HISTORY,
      label: "Purchase History",
    },
    {
      path: ROUTES.STUDENT_SETTINGS("1"),
      label: "Settings",
    },
  ];
  return (
    <div className="pb-10">
      <div className="bg-[#FFEEE8] w-full h-70" />
      <div className="container -mt-50 bg-white border border-[#FFDDD1]">
        {/* user profile */}
        <div className="flex flex-wrap items-center justify-center lg:justify-between lg:gap-0 gap-6 p-10!">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
            <div className="relative w-27.5 h-27.5 overflow-hidden">
              <Image
                src={assets.Instructor_4}
                alt="instructor"
                fill
                className="object-contain rounded-full"
              />
            </div>
            <div className="space-y-2.5 text-center md:text-start">
              <h2 className="text-2xl text-gray-900 font-semibold ">
                Kevin Gilbert
              </h2>
              <p className="text-base text-gray-600">
                Web Designer & Best-Selling Instructor
              </p>
            </div>
          </div>
          <div>
            <Link
              href={`${ROUTES.BECOME_AN_INSTRUCTOR}?apply=true`}
              className="flex items-center gap-2 px-6 py-3.5 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-base font-semibold capitalize duration-500 ease-in-out hover:bg-[#FF6636] hover:border-[#FF6636] hover:text-white"
            >
              Become Instructor
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        {/* Dashboard routes */}
        <div className="flex flex-wrap items-center justify-center xl:justify-between border-t border-[#FFDDD1] -mx-3">
          {dashboardRoutes.map((route) => (
            <Link
              key={route.label}
              href={route.path}
              className={`text-base font-medium h-15.5 w-42 flex items-center justify-center ${
                pathname === route.path
                  ? "text-gray-900 shadow-[inset_0_-3px_0_0_#FF6636]"
                  : "text-[#4E5566]"
              }`}
            >
              {route.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
