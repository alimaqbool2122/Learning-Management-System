import { assets } from "@/constants/assets";
import Image from "next/image";
import React from "react";

const AttachFile = () => {
  return (
    <div className="space-y-5">
      <h2 className="text-xl md:text-2xl font-semibold text-center sm:text-start">
        Attach Files <span className="font-normal">(01)</span>
      </h2>
      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 sm:gap-0 p-4 sm:p-6 bg-[#F5F7FA]">
        <div className="flex items-center gap-3">
          <Image src={assets.FileText} alt="file" width={48} height={48} />
          <div>
            <p className="text-base font-medium text-gray-900">
              Create account on webflow.pdf
            </p>
            <span className="text-sm text-gray-600">12.6 MB</span>
          </div>
        </div>
        <button className="px-6 py-3.5 border-2 border-[#FF6636] bg-[#FF6636] text-white text-base font-semibold capitalize duration-400 ease-linear hover:bg-transparent hover:text-[#FF6636]">
          Download File
        </button>
      </div>
    </div>
  );
};

export default AttachFile;
