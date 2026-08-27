"use client";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { CrossIcon, PaperPlaneRightIcon } from "@/components/svg/Icons";
import SearchableSelect from "@/components/common/SearchableSelect";

const NewMessageModal = ({ openMessageModal, setOpenMessageModal }) => {
  const [selectedTeacher, setSelectedTeacher] = useState("Select Teacher...");
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Review Data:", { ...data, teacher: selectedTeacher });
    reset();
    setSelectedTeacher("Select Teacher...");
    setOpenMessageModal(false);
  };
  // teacher option
  const teacherOptions = [
    "Teacher Name 1",
    "Teacher Name 2",
    "Teacher Name 3",
    "Teacher Name 4",
  ];
  return (
    <Dialog open={openMessageModal} onOpenChange={setOpenMessageModal}>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className="w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[calc(100%-4rem)] lg:max-w-162"
      >
        {/* Header */}
        <div className="flex items-center justify-between py-4 px-5 shadow-[inset_0px_-1px_0px_0px_#E9EAF0]">
          <h2 className="text-base text-gray-900 font-medium">New Message</h2>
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
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
              <div className="mb-4">
                <label
                  htmlFor="teacher"
                  className="text-sm text-gray-900 mb-1.5 inline-block"
                >
                  Teacher:
                </label>
                <SearchableSelect
                  options={teacherOptions}
                  value={selectedTeacher}
                  onChange={(option) => {
                    setSelectedTeacher(option);
                    setValue("teacher", option, { shouldValidate: true });
                  }}
                  emptyMessage="No teacher found"
                  className="h-12 mt-0"
                  textClassName="text-base! text-gray-500"
                  iconClassName="text-gray-900"
                  error={errors.teacher ? true : false}
                  register={register("teacher", {
                    required: "Please select a teacher",
                  })}
                />

                {errors.teacher && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.teacher.message}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="text-sm text-gray-900 mb-1.5 inline-block"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  className="w-full px-4.5 py-3 border border-[#E9EAF0] outline-[#FF6636] placeholder:text-base text-gray-500 resize-none"
                  {...register("message", {
                    required: "Message is required",
                  })}
                  placeholder="Write your message here..."
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between my-6">
                <button
                  type="button"
                  onClick={() => setOpenMessageModal(false)}
                  className="px-6 py-3.5 border-2 border-[#F5F7FA] bg-[#F5F7FA] text-gray-900 text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636] hover:border-[#FF6636]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-3 px-6 py-3.5 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]"
                >
                  Send Message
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

export default NewMessageModal;
