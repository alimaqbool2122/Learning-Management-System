"use client";
import { useRef } from "react";
import { dataItem } from "@/data/dashboard";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/svg/Icons";
import CustomSwiper from "@/components/common/CustomSwiper";
import { bestSellingCourses } from "@/data/home";
import ROUTES from "@/constants/routes";
import { useRouter } from "next/navigation";
import Image from "next/image";

const page = () => {
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const router = useRouter();
  const handleClick = (id) => {
    router.push(ROUTES.COURSE_DETAIL(id));
  };
  const handleWatch = (id) => {
    router.push(ROUTES.WATCH_COURSE(id));
  };
  return (
    <div className="container pb-12 lg:pb-20">
      <div className="space-y-10 sm:-mx-3">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
          <ul className="grid grid-cols-12 gap-6">
            {dataItem.map((data) => (
              <li
                key={data.id}
                className={`col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3 flex items-center gap-6 p-6 ${data.bg}`}
              >
                <div
                  className={`grid place-items-center size-15 bg-white ${data.color}`}
                >
                  {data.icons}
                </div>
                <div className="space-y-1.5">
                  <span className="text-gray-900 text-2xl block">
                    {data.count}
                  </span>
                  <p className="text-sm text-gray-700">{data.label}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* courses */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 sm:gap-0">
            <h2 className="text-2xl font-semibold text-gray-900">
              Let’s start learning, Kevin
            </h2>
            <div className="flex items-center gap-2">
              <button
                className="size-10 bg-[#FFEEE8] border-2 border-[#FFEEE8] grid place-items-center text-[#FF6636] duration-300 ease-linear hover:border-[#FF6636] hover:bg-[#FF6636] hover:text-white"
                onClick={() => prevBtnRef.current?.()}
              >
                <ArrowLeftIcon />
              </button>
              <button
                className="size-10 bg-[#FFEEE8] border-2 border-[#FFEEE8] grid place-items-center text-[#FF6636] duration-300 ease-linear hover:border-[#FF6636] hover:bg-[#FF6636] hover:text-white"
                onClick={() => nextBtnRef.current?.()}
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
          <CustomSwiper
            items={bestSellingCourses}
            className="popular-tools"
            prevBtnRef={prevBtnRef}
            nextBtnRef={nextBtnRef}
            slidesPerView={1}
            breakpoints={{
              576: { slidesPerView: 2, spaceBetween: 24 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            renderItem={(slide, i) => (
              <div className="relative group bg-transparent px-4 border border-[#E9EAF0] duration-500 ease-linear hover:bg-white hover:shadow-[0_2px_6px_0_rgba(29,32,38,0.09)] overflow-hidden space-y-4">
                <button
                  onClick={() => handleClick(slide.id)}
                  className="relative w-[calc(100%+2rem)] aspect-244/183 block -mx-4 overflow-hidden"
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-contain duration-400 ease-linear hover:scale-115"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    priority={i < 4}
                  />
                </button>
                <div className="space-y-1.5">
                  <p className="text-xs text-gray-600 line-clamp-1">
                    {slide.title}
                  </p>
                  <button onClick={() => handleWatch(slide.id)}>
                    <h3 className="text-start text-sm font-medium text-gray-900 line-clamp-1 duration-500 group-hover:text-[#FF6636]">
                      {slide.title}
                    </h3>
                  </button>
                </div>
                <div className="border-t border-[#E9EAF0] -mx-4" />
                <div className="flex items-center justify-between gap-2 mb-4">
                  <button
                    onClick={() => handleWatch(slide.id)}
                    className="w-full group-hover:w-1/2 px-4 h-10 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-sm font-semibold capitalize transition-all duration-600 ease-in-out hover:bg-[#FF6636] hover:text-white hover:border-[#FF6636]"
                  >
                    Watch Lecture
                  </button>
                  <p className="text-sm font-medium text-[#23BD33] whitespace-nowrap opacity-0 max-w-0 group-hover:max-w-30 group-hover:opacity-100 overflow-hidden transition-all duration-600 ease-in-out">
                    12% Finish
                  </p>
                </div>
                {/* progress */}
                <div className="absolute left-0 bottom-0 w-0 opacity-0 group-hover:w-8/12 group-hover:opacity-100 h-0.5 bg-[#FF6636] transition-all duration-700 ease-in-out"></div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
