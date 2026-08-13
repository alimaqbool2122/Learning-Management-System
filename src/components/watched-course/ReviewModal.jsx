"use client";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { BigStarIcon, CrossIcon, PaperPlaneRightIcon } from "../svg/Icons";

const ReviewModal = ({ open, onOpenChange }) => {
  const [rating, setRating] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Review Data:", { ...data, rating });
    reset();
    setRating(0);
    onOpenChange(false);
  };

  const getRatingLabel = (val) => {
    switch (val) {
      case 1:
        return "Poor";
      case 2:
        return "Fair";
      case 3:
        return "Good";
      case 4:
        return "Very Good";
      case 5:
        return "Good/Amazing";
      default:
        return "Select a Rating";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className="w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[calc(100%-4rem)] lg:max-w-162"
      >
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-5 shadow-[inset_0px_-1px_0px_0px_#E9EAF0]">
          <h2 className="text-base text-gray-900 font-medium">
            Write a Review
          </h2>
          <DialogClose className="text-gray-500 cursor-pointer">
            <CrossIcon />
          </DialogClose>
        </div>

        {/* Body */}
        <div className="px-5">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="space-y-3 py-6">
              <h1 className="text-xl text-gray-900 font-semibold text-center">
                {rating.toFixed(1)}{" "}
                <span className="text-lg text-gray-500 font-normal">
                  ({getRatingLabel(rating)})
                </span>
              </h1>
              <ul className="flex items-center justify-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = star <= rating;
                  return (
                    <li key={star}>
                      <button
                        type="button"
                        onClick={() => setRating(star)}
                        className="transition-transform duration-100 active:scale-95"
                      >
                        <BigStarIcon
                          fill={isFilled ? "#FD8E1F" : "none"}
                          stroke={isFilled ? "#FD8E1F" : "#D1D5DB"}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label
                  htmlFor="feedback"
                  className="text-sm text-gray-900 mb-1.5 inline-block"
                >
                  Feedback
                </label>
                <textarea
                  id="feedback"
                  rows={3}
                  className="w-full px-4.5 py-3 border border-[#E9EAF0] outline-[#FF6636] placeholder:text-base text-gray-500 resize-none"
                  {...register("feedback", {
                    required: "Feedback is required",
                  })}
                  placeholder="Write down your feedback here..."
                />
              </div>
              {errors.feedback && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.feedback.message}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between my-6">
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="px-6 py-3.5 border-2 border-[#F5F7FA] bg-[#F5F7FA] text-gray-900 text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636] hover:border-[#FF6636]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-3 px-6 py-3.5 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
                >
                  Submit Review
                  <PaperPlaneRightIcon />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewModal;
