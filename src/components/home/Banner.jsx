import Image from "next/image";
import { assets } from "@/constants/assets";
import { MagnifyingGlassIcon } from "@/components/svg/Icons";

export default function Banner() {
  return (
    <div
      className="bg-cover bg-center bg-no-repeat py-30"
      style={{ backgroundImage: `url(${assets.banner_bg.src})` }}
    >
      <div className="container grid grid-cols-12 items-center">
        <div className="col-span-12 lg:col-span-7 max-w-162">
          <h1 className="text-[#1D2026] font-semibold text-[32px] sm:text-5xl md:text-[56px] leading-10 sm:leading-14 md:leading-17.5 mb-5 capitalize">
            Learn with expert anytime anywhere
          </h1>
          <p className="text-[#4E5566] text-base md:text-xl leading-7 mb-7.5 max-w-142">
            Our mision is to help people to find the best course online and
            learn with expert anytime, anywhere.
          </p>
          <form className="relative flex items-center bg-white w-full max-w-143.75 h-18.75 shadow-[0px_32px_60px_rgba(2,100,237,0.08)] pl-12.5 pr-2.5 rounded-md">
            <span className="absolute top-1/2 left-7.5 -translate-y-1/2 pointer-events-none">
              <MagnifyingGlassIcon />
            </span>
            <input
              type="text"
              placeholder="what do you want to learn today..."
              className="flex-1 text-base px-4 outline-0"
            />
            <button
              type="submit"
              className="hidden sm:block bg-[#FF6636] uppercase py-4 px-8 text-base rounded-sm font-semibold text-white duration-500 hover:bg-[#1D2026]"
            >
              Search
            </button>
          </form>
        </div>
        <div className="col-span-12 lg:col-span-5 hidden sm:block sm:mt-10 lg:mt-0 relative w-full h-183.75 overflow-hidden">
          <Image
            src={assets.banner_image}
            alt="banner-image"
            fill
            priority
            className="object-contain"
            sizes="(max-width: 1024px) 42vw, 600px"
          />
        </div>
      </div>
    </div>
  );
}
