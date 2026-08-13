"use client";
import { useRef } from "react";
import CustomSwiper from "@/components/common/CustomSwiper";
import { ArrowLeftIcon, ArrowRightIcon } from "../svg/Icons";
import { popularTools, popularKeywords } from "@/data/categories";

const PopularTools = () => {
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);

  return (
    <div className="container space-y-6">
      <div className="flex flex-wrap items-center justify-between">
        <h2 className="text-gray-900 text-2xl font-semibold capitalize">
          Popular tools
        </h2>
        <div className="flex items-center gap-3">
          <button
            className="text-[#FF6636] duration-300 ease-linear hover:text-gray-500"
            onClick={() => prevBtnRef.current?.()}
          >
            <ArrowLeftIcon />
          </button>
          <button
            className="text-[#FF6636] duration-300 ease-linear hover:text-gray-500"
            onClick={() => nextBtnRef.current?.()}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <CustomSwiper
        items={popularTools}
        className="popular-tools"
        prevBtnRef={prevBtnRef}
        nextBtnRef={nextBtnRef}
        renderItem={(slide) => (
          <button className="w-full h-23.5 group bg-white border-2 border-gray-100 space-y-2 text-center duration-400 ease-linear hover:shadow-[0px_12px_32px_0px_rgba(29,32,38,0.10)]">
            <h3 className="text-base font-medium capitalize duration-400 ease-linear group-hover:text-[#FF6636]">
              {slide.title}
            </h3>
            <p className="text-sm text-gray-500">{slide.courses}</p>
          </button>
        )}
      />

      <div className="flex flex-wrap items-center gap-4 lg:gap-6 pt-4 pb-12 xl:pb-20">
        <h3 className="text-gray-900 text-lg">Popular keyword:</h3>
        <ul className="flex flex-wrap items-center gap-3">
          {popularKeywords.map((keyword) => (
            <li key={keyword.id}>
              <button className="bg-[#F5F7FA] text-gray-900 text-sm font-medium px-3 py-1.5 duration-400 ease-linear hover:bg-[#FF6636] hover:text-white">
                {keyword.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PopularTools;
