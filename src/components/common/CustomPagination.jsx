import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "../svg/Icons";

const btnClass =
  "size-13 rounded-full grid place-items-center duration-300 ease-linear";

const CustomPagination = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="flex items-center justify-center gap-4">
      <button
        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        className={`${btnClass} text-gray-900 hover:bg-[#FFEEE8] hover:text-[#FF6636]`}
      >
        <ArrowLeftIcon />
      </button>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`${btnClass} ${
              currentPage === page
                ? "bg-[#FF6636] text-white"
                : "text-gray-900 hover:bg-[#FFEEE8] hover:text-[#FF6636]"
            }`}
          >
            {`0${page}`}
          </button>
        ))}
      </div>
      <button
        onClick={() => setCurrentPage((p) => Math.min(p + 1, 5))}
        className={`${btnClass} text-gray-900 hover:bg-[#FFEEE8] hover:text-[#FF6636]`}
      >
        <ArrowRightIcon />
      </button>
    </div>
  );
};

export default CustomPagination;
