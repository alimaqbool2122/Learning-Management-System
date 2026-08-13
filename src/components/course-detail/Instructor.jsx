import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { assets } from "@/constants/assets";
import { PlayCircleIcon, StarIcon, UserIcon } from "../svg/Icons";

const Instructor = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    const element = contentRef.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      setIsOverflowing(element.scrollHeight > 60);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="space-y-5">
      <h2 className="text-xl md:text-2xl font-semibold capitalize">
        Course instructor <span className="font-normal">(02)</span>
      </h2>
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-4 border border-[#E9EAF0] p-5 lg:p-8">
        <div className="relative w-34 h-34 rounded-full overflow-hidden shrink-0">
          <Image
            src={assets.Instructor_4}
            alt="Vako Shvili"
            fill
            className="object-contain"
          />
        </div>
        <div className="space-y-4 text-center md:text-start">
          <div className="space-y-1.5">
            <h3 className="text-xl font-semibold capitalize">Vako Shvili</h3>
            <p className="text-sm text-gray-600">
              Web Designer & Best-Selling Instructor
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 sm:gap-y-0">
            <div className="flex items-center gap-1.5 text-[#FD8E1F]">
              <StarIcon width={20} height={20} />
              <span className="text-sm text-gray-900 font-medium mt-0.5">
                4.9
              </span>
              <span className="text-sm text-gray-700 mt-0.75 capitalize">
                Course rating
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#564FFD]">
              <UserIcon width={20} height={20} />
              <span className="text-sm text-gray-900 font-medium mt-0.5">
                236,568
              </span>
              <span className="text-sm text-gray-700 mt-0.75 capitalize">
                students
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#564FFD]">
              <PlayCircleIcon width={20} height={20} />
              <span className="text-sm text-gray-900 font-medium mt-0.5">
                09
              </span>
              <span className="text-sm text-gray-700 mt-0.75 capitalize">
                Courses
              </span>
            </div>
          </div>
          <div>
            <div
              style={{
                height: isOverflowing
                  ? isExpanded
                    ? `${contentRef.current?.scrollHeight}px`
                    : "60px"
                  : "auto",
              }}
              className="transition-[height] duration-500 ease-in-out overflow-hidden"
            >
              <p ref={contentRef} className="text-sm text-gray-600 leading-5">
                One day Vako had enough with the 9-to-5 grind, or more like
                9-to-9 in his case, and quit his job, or more like got himself
                fired from his own startup. He decided to work on his dream: be
                his own boss, travel the world, only do the work he enjoyed
              </p>
            </div>
            {isOverflowing && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-sm font-medium mt-2 duration-300 ease-linear hover:text-gray-900 text-gray-800 uppercase"
                aria-expanded={isExpanded}
              >
                {isExpanded ? "READ LESS" : "READ MORE"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Instructor;
