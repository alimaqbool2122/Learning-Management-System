"use client";
import { useState, useEffect, useRef } from "react";
import { CaretDownIcon } from "@/components/svg/Icons";

const DropDownSelector = ({
  options = [],
  selectedOption,
  onChange,
  minWidth = "min-w-60",
  className = "",
}) => {
  const btnRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (btnRef.current && !btnRef.current.contains(e.target)) {
        setActive(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    if (onChange) onChange(option);
    setActive(false);
  };

  return (
    <div className={`relative ${minWidth} ${className}`} ref={btnRef}>
      <button
        type="button"
        onClick={() => setActive(!active)}
        className={`w-full border border-[#E4E7E9] rounded-xs flex items-center justify-between h-12 px-4.5 cursor-pointer bg-white`}
        aria-expanded={active}
        aria-haspopup="listbox"
      >
        <span className="text-base text-gray-700 font-normal">
          {typeof selectedOption === "object"
            ? selectedOption?.label
            : selectedOption}
        </span>
        <span
          className={`transition-transform duration-300 ${
            active ? "rotate-180" : "rotate-0"
          }`}
        >
          <CaretDownIcon />
        </span>
      </button>

      <div
        className={`absolute top-13 left-0 w-full z-10 bg-white border border-[#E4E7E9] rounded-[5px] shadow-[0px_8px_40px_rgba(0,0,0,0.12)] transition-all duration-400 ease-out origin-top ${
          active
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
        role="listbox"
      >
        <ul>
          {options.map((option, i) => {
            const label = typeof option === "object" ? option.label : option;
            const isSelected =
              typeof selectedOption === "object"
                ? selectedOption?.value === option.value
                : selectedOption === option;

            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left text-sm font-medium leading-5 py-2.5 px-5 flex items-center justify-between hover:bg-[#F2F4F5] cursor-pointer ${
                    isSelected
                      ? "bg-[#F2F4F5] font-semibold text-gray-900"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default DropDownSelector;
