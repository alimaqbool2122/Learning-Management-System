"use client";
import { useState } from "react";
import { SpinnerIcon, StarIcon } from "../svg/Icons";
import Image from "next/image";
import { reviews } from "@/data/course-details";
import SearchableSelect from "../common/SearchableSelect";
import { cn } from "@/lib/utils";

const reviewsOptions = [
  "5 Star Rating",
  "4 Star Rating",
  "3 Star Rating",
  "2 Star Rating",
  "1 Star Rating",
];

const ratingBreakdown = [
  { stars: 5, label: "5 Star ", percent: 75 },
  { stars: 4, label: "4 Star", percent: 21 },
  { stars: 3, label: "3 Star", percent: 3 },
  { stars: 2, label: "2 Star", percent: 1 },
  { stars: 1, label: "1 Star", percent: 1 },
];

const Review = () => {
  const [visibleReviews, setVisibleReviews] = useState(6);
  const [selectedOption, setSelectedOption] = useState("5 Star Rating");
  const filteredReviews = reviews.filter(
    (review) => review.rating === parseInt(selectedOption, 10),
  );
  const isLoadedBatch = (index) =>
    visibleReviews > 6 && index >= visibleReviews - 6;

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <h2 className="text-xl font-semibold capitalize md:text-2xl">
          Course Rating & Review
        </h2>
        {/* course rating */}
        <div className="flex flex-wrap gap-6 justify-center items-center lg:justify-start">
          <div className="w-50 grid place-items-center text-center border border-[#E9EAF0] space-y-6 py-8 shrink-0">
            <h1 className="text-2xl font-semibold text-gray-900 capitalize md:text-4xl xl:text-5xl">
              4.8
            </h1>
            <div className="space-y-3">
              <ul className="flex items-center gap-0.5 text-[#FD8E1F]">
                {Array.from({ length: 5 }, (_, i) => (
                  <li key={i}>
                    <StarIcon width={20} height={20} />
                  </li>
                ))}
              </ul>
              <p className="text-sm font-medium text-gray-900">Course Rating</p>
            </div>
          </div>
          <ul className="flex-1 space-y-4 min-w-70">
            {ratingBreakdown.map((item) => (
              <li key={item.stars} className="flex gap-6 items-center">
                {/* stars */}
                <div className="flex items-center gap-1.5 w-36 shrink-0">
                  <div className="flex items-center gap-0.5 text-[#FD8E1F]">
                    {Array.from({ length: item.stars }, (_, i) => (
                      <StarIcon key={i} width={20} height={20} />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600 whitespace-nowrap sm:text-sm">
                    {item.label}
                  </span>
                </div>

                {/* progress bar */}
                <div className="flex-1 h-2 bg-[#FFF2E5] overflow-hidden">
                  <div
                    className="h-full bg-[#FD8E1F]"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>

                {/* percentage */}
                <div className="w-9 text-right shrink-0">
                  <span className="text-xs font-medium text-gray-900 sm:text-sm">
                    {item.percent}%
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* student feedback */}
      <div className="space-y-8">
        <div className="flex flex-col justify-between items-center sm:flex-row">
          <h2 className="mb-3 text-xl font-semibold capitalize md:text-2xl sm:mb-0">
            Students Feedback
          </h2>
          <SearchableSelect
            options={reviewsOptions}
            value={selectedOption}
            onChange={(option) => {
              setSelectedOption(option);
              setVisibleReviews(6);
            }}
            emptyMessage="No rating found"
            className="mt-0 h-12 w-50"
            textClassName="text-base! text-gray-700"
            iconClassName="text-gray-700"
          />
        </div>
        <ul className="space-y-5">
          {filteredReviews.slice(0, visibleReviews).map((review, index) => (
            <li
              key={review.id}
              className={cn(
                "flex items-start gap-4 border-b border-[#E9EAF0] pb-5 last:border-0 last:pb-0",
                isLoadedBatch(index) &&
                  "animate-in fade-in-0 slide-in-from-bottom-2 duration-300 fill-mode-both",
              )}
              style={
                isLoadedBatch(index)
                  ? { animationDelay: `${(index % 6) * 50}ms` }
                  : undefined
              }
            >
              <div className="overflow-hidden relative w-10 h-10 rounded-full shrink-0">
                <Image
                  src={review.image}
                  alt={review.name}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex gap-2 items-center">
                    <h4 className="text-sm font-medium text-gray-900">
                      {review.name}
                    </h4>
                    <div className="bg-gray-600 rounded-full size-1 shrink-0"></div>
                    <span className="text-xs text-gray-600">{review.time}</span>
                  </div>
                  {/* stars */}
                  <ul className="flex items-center text-[#FD8E1F]">
                    {Array.from({ length: review.rating }, (_, i) => (
                      <li key={i}>
                        <StarIcon />
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-gray-700">{review.review}</p>
              </div>
            </li>
          ))}
        </ul>
        {/* loadMore button */}
        {visibleReviews < filteredReviews.length && (
          <button
            onClick={() => setVisibleReviews((prev) => prev + 6)}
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
