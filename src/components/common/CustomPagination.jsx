"use client";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "../svg/Icons";

const btnClass =
  "size-13 rounded-full grid place-items-center duration-300 ease-linear";

const CustomPagination = ({
  currentPage: currentPageProp,
  totalPages: totalPagesProp,
  onPageChange,
}) => {
  const [internalPage, setInternalPage] = useState(1);
  const isControlled = typeof onPageChange === "function";
  const currentPage = isControlled ? currentPageProp : internalPage;
  const totalPages = isControlled ? totalPagesProp : 5;
  const changePage = isControlled ? onPageChange : setInternalPage;

  if (!totalPages || totalPages < 2) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex items-center justify-center gap-4" aria-label="Pagination">
      <button
        type="button"
        onClick={() => changePage(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
        className={`${btnClass} text-gray-900 bg-white hover:bg-[#FFEEE8] hover:text-[#FF6636] disabled:pointer-events-none disabled:opacity-50`}
      >
        <ArrowLeftIcon />
      </button>
      <div className="flex items-center">
        {pages.map((page) => (
          <button
            type="button"
            key={page}
            onClick={() => changePage(page)}
            className={`${btnClass} ${
              currentPage === page
                ? "bg-[#FF6636] text-white"
                : "text-gray-900 hover:bg-white hover:text-[#FF6636]"
            }`}
          >
            {String(page).padStart(2, "0")}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => changePage(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
        className={`${btnClass} text-gray-900 bg-white hover:bg-[#FFEEE8] hover:text-[#FF6636] disabled:pointer-events-none disabled:opacity-50`}
      >
        <ArrowRightIcon />
      </button>
    </nav>
  );
};

export default CustomPagination;
