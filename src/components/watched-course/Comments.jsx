"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { reviews } from "@/data/course-details";
import { ChatsCircleIcon, SpinnerIcon } from "../svg/Icons";
import { useForm } from "react-hook-form";

const Comments = () => {
  const [visibleReviews, setVisibleReviews] = useState(6);
  const [activeReplyId, setActiveReplyId] = useState(null);
  const handleLoadMore = () => {
    setVisibleReviews((prev) => prev + 6);
  };
  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm();
  // submit reply
  const onSubmit = (data) => {
    const replyText = data[`comment_${activeReplyId}`];
    console.log("Reply Text:", replyText, "for review ID:", activeReplyId);
  };
  return (
    <div className="space-y-6">
      <h2 className="text-xl md:text-2xl font-semibold text-center sm:text-start">
        Comments <span className="font-normal">(154)</span>
      </h2>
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
              className="flex items-start gap-4"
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
                    <span className="text-xs text-gray-600">{review.time}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-700">{review.review}</p>
                <button
                  onClick={() =>
                    setActiveReplyId(
                      activeReplyId === review.id ? null : review.id,
                    )
                  }
                  className={`flex items-center gap-2 pb-2 text-sm font-medium duration-500 ease-linear hover:text-[#FF6636] ${activeReplyId === review.id ? "text-[#FF6636]" : "text-gray-500"}`}
                >
                  <ChatsCircleIcon />
                  REPLY
                </button>
                {/* Reply form */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${activeReplyId === review.id ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0 mt-0"}`}
                >
                  <div className="overflow-hidden">
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="flex gap-3 pb-1">
                        <div className="relative flex-1">
                          <input
                            type="text"
                            placeholder="Write your reply"
                            className="w-full h-12 text-gray-500 border border-[#E9EAF0] outline-[#FF6636] pl-12 pr-4 placeholder:text-base"
                            {...register(`comment_${review.id}`, {
                              required:
                                activeReplyId === review.id
                                  ? "The Comment box is empty! please write any Comment."
                                  : false,
                            })}
                          />
                          {errors[`comment_${review.id}`] && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors[`comment_${review.id}`].message}
                            </p>
                          )}
                          <span className="absolute top-3.5 left-4.5">
                            <ChatsCircleIcon />
                          </span>
                        </div>
                        <button className="px-6 h-12 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]">
                          Post Reply
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {/* loadMore button */}
      {visibleReviews < reviews.length && (
        <button
          onClick={handleLoadMore}
          className="flex items-center gap-2 px-6 py-3 bg-[#FFEEE8] border-2 border-[#FFEEE8] text-[#FF6636] text-base font-semibold capitalize duration-500 ease-linear hover:bg-transparent hover:border-[#FF6636]"
        >
          Load More
          <SpinnerIcon />
        </button>
      )}
    </div>
  );
};

export default Comments;
