"use client";
import { useState } from "react";
import { SpinnerIcon, StarIcon } from "../svg/Icons";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { reviews } from "@/data/course-details";
import SearchableSelect from "../common/SearchableSelect";

const Review = () => {
  const [visibleReviews, setVisibleReviews] = useState(6);
  const [selectedOption, setSelectedOption] = useState("5 Star Rating");
  const handleLoadMore = () => {
    setVisibleReviews((prev) => prev + 6);
  };

  // reviews option
  const reviewsOptions = [
    "5 Star Rating",
    "4 Star Rating",
    "3 Star Rating",
    "2 Star Rating",
    "1 Star Rating",
  ];
  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <h2 className="text-xl md:text-2xl font-semibold capitalize">
          Course Rating & Review
        </h2>
        {/* course rating */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
          <div className="w-50 grid place-items-center text-center border border-[#E9EAF0] space-y-6 py-8 shrink-0">
            <h1 className="text-gray-900 font-semibold text-2xl md:text-4xl xl:text-5xl capitalize">
              4.8
            </h1>
            <div className="space-y-3">
              <ul className="flex items-center gap-0.5 text-[#FD8E1F]">
                {[...Array(5)].map((_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-900 font-medium">Course Rating</p>
            </div>
          </div>
          <ul className="space-y-4">
            <li className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 md:gap-x-6 gap-y-2">
              {/* stars */}
              <ul className="flex items-center text-[#FD8E1F]">
                {[...Array(5)].map((_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
                <li>
                  <span className="text-sm text-gray-600 ml-1.5">
                    5 Star Rating
                  </span>
                </li>
              </ul>
              {/* progress bar */}
              <div className="relative w-88 h-2 bg-[#FFF2E5] overflow-hidden">
                <div className="absolute top-0 left-0 w-[75%] h-2 bg-[#FD8E1F]"></div>
              </div>
              {/* percentage */}
              <div>
                <span className="text-sm text-gray-900 font-medium">75%</span>
              </div>
            </li>
            <li className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 md:gap-x-6 gap-y-2">
              {/* stars */}
              <ul className="flex items-center text-[#FD8E1F]">
                {[...Array(5)].map((_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
                <li>
                  <span className="text-sm text-gray-600 ml-1.5">
                    4 Star Rating
                  </span>
                </li>
              </ul>
              {/* progress bar */}
              <div className="relative w-88 h-2 bg-[#FFF2E5] overflow-hidden">
                <div className="absolute top-0 left-0 w-[21%] h-2 bg-[#FD8E1F]"></div>
              </div>
              {/* percentage */}
              <div>
                <span className="text-sm text-gray-900 font-medium">21%</span>
              </div>
            </li>
            <li className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 md:gap-x-6 gap-y-2">
              {/* stars */}
              <ul className="flex items-center text-[#FD8E1F]">
                {[...Array(5)].map((_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
                <li>
                  <span className="text-sm text-gray-600 ml-1.5">
                    3 Star Rating
                  </span>
                </li>
              </ul>
              {/* progress bar */}
              <div className="relative w-88 h-2 bg-[#FFF2E5] overflow-hidden">
                <div className="absolute top-0 left-0 w-[3%] h-2 bg-[#FD8E1F]"></div>
              </div>
              {/* percentage */}
              <div>
                <span className="text-sm text-gray-900 font-medium">3%</span>
              </div>
            </li>
            <li className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 md:gap-x-6 gap-y-2">
              {/* stars */}
              <ul className="flex items-center text-[#FD8E1F]">
                {[...Array(5)].map((_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
                <li>
                  <span className="text-sm text-gray-600 ml-1.5">
                    2 Star Rating
                  </span>
                </li>
              </ul>
              {/* progress bar */}
              <div className="relative w-88 h-2 bg-[#FFF2E5] overflow-hidden">
                <div className="absolute top-0 left-0 w-[1%] h-2 bg-[#FD8E1F]"></div>
              </div>
              {/* percentage */}
              <div>
                <span className="text-sm text-gray-900 font-medium">1%</span>
              </div>
            </li>
            <li className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 md:gap-x-6 gap-y-2">
              {/* stars */}
              <ul className="flex items-center text-[#FD8E1F]">
                {[...Array(5)].map((_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
                <li>
                  <span className="text-sm text-gray-600 ml-1.5">
                    1 Star Rating
                  </span>
                </li>
              </ul>
              {/* progress bar */}
              <div className="relative w-88 h-2 bg-[#FFF2E5] overflow-hidden">
                <div className="absolute top-0 left-0 w-[1%] h-2 bg-[#FD8E1F]"></div>
              </div>
              {/* percentage */}
              <div>
                <span className="text-sm text-gray-900 font-medium">
                  &gt;1%
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
      {/* student feedback */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <h2 className="text-xl md:text-2xl font-semibold capitalize mb-3 sm:mb-0">
            Students Feedback
          </h2>
          <SearchableSelect
            options={reviewsOptions}
            value={selectedOption}
            onChange={(option) => setSelectedOption(option)}
            emptyMessage="No rating found"
            className="w-50 h-12 mt-0"
            textClassName="text-base! text-gray-700"
            iconClassName="text-gray-700"
          />
        </div>
        <ul className="space-y-5">
          <AnimatePresence>
            {reviews.slice(0, visibleReviews).map((review, index) => (
              <motion.li
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.4,
                  delay: (index % 6) * 0.1,
                }}
                className="flex items-start gap-4 border-b border-[#E9EAF0] pb-5 last:border-0 last:pb-0"
              >
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={review.image}
                    alt={review.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-medium text-gray-900">
                        {review.name}
                      </h4>
                      <div className="size-1 bg-gray-600 rounded-full shrink-0"></div>
                      <span className="text-xs text-gray-600">
                        {review.time}
                      </span>
                    </div>
                    {/* stars */}
                    <ul className="flex items-center text-[#FD8E1F]">
                      {[...Array(5)].map((_, i) => (
                        <li key={i}>
                          <StarIcon />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm text-gray-700">{review.review}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {/* loadMore button */}
        {visibleReviews < reviews.length && (
          <button
            onClick={handleLoadMore}
            className="flex items-center px-6 py-3.5 bg-[#FFEEE8] text-[#FF6636] text-base font-semibold gap-3 capitalize"
          >
            Load More
            <SpinnerIcon />
          </button>
        )}
      </div>
    </div>
  );
};

export default Review;
