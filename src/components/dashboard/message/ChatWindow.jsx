import {
  DotsThreeIcon,
  PaperPlaneRightIcon,
  PencilLineIcon,
} from "@/components/svg/Icons";
import { assets } from "@/constants/assets";
import Image from "next/image";

const ChatWindow = ({ onToggleSidebar }) => {
  return (
    <div className="col-span-12 xl:col-span-8 border border-[#E9EAF0] h-fit">
      {/* Header */}
      <div className="flex items-center justify-between px-4 md:px-6 py-4 md:py-5 border-b border-[#E9EAF0]">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="relative w-12 h-12 lg:w-16 lg:h-16 overflow-hidden shrink-0">
              <Image
                src={assets.Instructor_5}
                alt=""
                fill
                className="rounded-full"
              />
            </div>
            <div className="absolute bottom-0.5 right-0 size-2.5 lg:size-3 bg-[#23BD33] border-2 border-white rounded-full"></div>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base lg:text-lg text-gray-900 font-medium">
              Jane Cooper
            </h3>
            <p className="text-sm text-gray-700">Active Now</p>
          </div>
        </div>
        <button
          onClick={onToggleSidebar}
          className="size-10 lg:size-12 grid place-items-center text-gray-900 bg-[#F5F7FA] cursor-pointer"
        >
          <DotsThreeIcon />
        </button>
      </div>
      {/* Chat Window */}
      <div className="h-150.5 overflow-y-auto scroll-width px-4 md:px-6 pt-10 md:pt-24 space-y-6 pb-6">
        <div className="bg-[#FFEEE8] text-[#4E5566] text-sm font-medium px-3 py-2 flex items-center justify-center w-fit mx-auto">
          Today
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <div className="relative w-6 h-6 overflow-hidden shrink-0">
              <Image
                src={assets.Instructor_5}
                alt=""
                fill
                className="rounded-full"
              />
            </div>
            <p className="text-xs text-gray-600">Time</p>
          </div>
          <p className="text-sm text-gray-900 bg-[#FFEEE8] px-3 py-2 lg:max-w-142">
            Hello and thanks for signing up to the course. If you have any
            questions about the course or Adobe XD, feel free to get in touch
            and I'll be happy to help 😀
          </p>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <p className="text-xs text-gray-600">Time</p>
          <div className="space-y-3">
            <p className="text-sm text-white bg-[#FF6636] px-3 py-2 w-fit ml-auto">
              Hello, Good Evening.
            </p>
            <p className="text-sm text-white bg-[#FF6636] px-3 py-2 w-fit ml-auto">
              I’m Zafor
            </p>
            <p className="text-sm text-white bg-[#FF6636] px-3 py-2 lg:max-w-142">
              I only have a small doubt about your lecture. can you give me some
              time for this?
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <div className="relative w-6 h-6 overflow-hidden shrink-0">
              <Image
                src={assets.Instructor_5}
                alt=""
                fill
                className="rounded-full"
              />
            </div>
            <p className="text-xs text-gray-600">Time</p>
          </div>
          <p className="text-sm text-gray-900 bg-[#FFEEE8] px-3 py-2 w-fit">
            Yeah sure, tell me zafor
          </p>
        </div>
      </div>
      {/* send button */}
      <div className="border-t border-[#E9EAF0] p-4 md:p-6">
        <form className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
          <div className="relative grow">
            <input
              type="text"
              placeholder="Type your message"
              className="w-full h-12 px-4.5 pl-13 text-base text-gray-500 placeholder:text-base border border-[#E9EAF0] outline-[#FF6636]"
            />
            <button className="absolute top-1/2 left-4.5 -translate-y-1/2 text-[#FF6636]">
              <PencilLineIcon />
            </button>
          </div>
          <button className="flex items-center justify-center gap-3 px-6 h-12 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]">
            Send
            <PaperPlaneRightIcon />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
