"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowDownIcon, CaretDownIcon, CheckIcon } from "../svg/Icons";
import { accordionData } from "@/data/courses";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toggleFilter } from "@/redux/services/courseFiltersSlice";

const CourseCategory = ({ onClose }) => {
  const dispatch = useDispatch();
  const selectedSubcategories = useSelector(
    (state) => state.courseFilters.selectedIds,
  );
  const [openSubItems, setOpenSubItems] = useState({});

  const toggleCategory = (id) => dispatch(toggleFilter(id));

  const handleSubAccordionChange = (sectionIndex, value) =>
    setOpenSubItems((prev) => ({ ...prev, [sectionIndex]: value }));

  const renderSubcategory = (sub) => {
    const checked = selectedSubcategories.includes(sub.id);
    return (
      <li key={sub.id} className="">
        <label className="flex items-center justify-between px-5 cursor-pointer">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={checked}
              onChange={() => toggleCategory(sub.id)}
              className="hidden!"
            />
            <div
              className={`w-4.5 h-4.5 border grid place-items-center text-white transition-all duration-300 ${checked ? "bg-[#FF6636] border-[#FF6636]" : "bg-transparent border-[#CED1D9]"}`}
            >
              {checked && <CheckIcon />}
            </div>
            <span
              className={`text-sm transition-colors duration-300 ${checked ? "text-[#FF6636] font-medium" : "text-gray-700 font-normal"}`}
            >
              {sub.name}
            </span>
          </div>
          {sub.count !== undefined && (
            <span
              className={`text-xs transition-colors duration-300 ${checked ? "text-gray-700 font-medium" : "text-gray-500 font-normal"}`}
            >
              {sub.count}
            </span>
          )}
        </label>
      </li>
    );
  };

  const renderListItem = (listItem, sectionIndex) => {
    const hasSubcategories = listItem.subcategories?.length > 0;

    // ── No subcategories: flat checkbox row (checkbox + name + count) ──
    if (!hasSubcategories) {
      const checked = selectedSubcategories.includes(listItem.id);
      return (
        <li key={listItem.id} className="last:mb-4">
          <label className="flex items-center justify-between px-5 cursor-pointer">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleCategory(listItem.id)}
                className="hidden!"
              />
              <div
                className={`w-4.5 h-4.5 border grid place-items-center text-white transition-all duration-300 ${
                  checked
                    ? "bg-[#FF6636] border-[#FF6636]"
                    : "bg-transparent border-[#CED1D9]"
                }`}
              >
                {checked && <CheckIcon />}
              </div>
              <div className="flex items-center gap-1.5 text-[#FD8E1F]">
                {listItem.icon}
                <span
                  className={`text-sm transition-colors duration-300 ${
                    checked
                      ? "text-[#FF6636] font-medium"
                      : "text-gray-700 font-normal"
                  }`}
                >
                  {listItem.name}
                </span>
              </div>
            </div>
            {listItem.count !== undefined && (
              <span
                className={`text-xs transition-colors duration-300 ${
                  checked
                    ? "text-gray-700 font-medium"
                    : "text-gray-500 font-normal"
                }`}
              >
                {listItem.count}
              </span>
            )}
          </label>
        </li>
      );
    }

    // ── Has subcategories: nested accordion with icon + name + arrow ──
    const currentValue =
      openSubItems[sectionIndex] === `subitem-${listItem.id}`
        ? `subitem-${listItem.id}`
        : "";

    const isOpen = currentValue !== "";

    return (
      <li
        key={listItem.id}
        className="border-b border-[#E9EAF0] last:border-b-0 pb-3 mb-3 last:mb-0"
      >
        <Accordion
          type="single"
          collapsible
          className="w-full"
          value={currentValue}
          onValueChange={(value) =>
            handleSubAccordionChange(sectionIndex, value)
          }
        >
          <AccordionItem
            value={`subitem-${listItem.id}`}
            className="border-0! border-b-0!"
          >
            <AccordionTrigger className="w-full px-5 py-0 flex items-center justify-between text-left hover:no-underline border-b-0! focus:outline-none **:data-[slot=accordion-trigger-icon]:hidden! group/sub cursor-pointer">
              <div className="flex items-center gap-3">
                <span
                  className={`transition-colors duration-300 ${isOpen ? "text-[#FF6636]" : "text-gray-500"}`}
                >
                  {listItem.icon}
                </span>
                <p
                  className={`text-sm capitalize transition-colors duration-300 ${isOpen ? "text-gray-900 font-medium" : "text-gray-900 font-normal"}`}
                >
                  {listItem.name}
                </p>
              </div>
              <span
                className={`transition-transform duration-300 rotate-0 group-data-[state=open]/sub:rotate-180 shrink-0 ${isOpen ? "text-[#FF6636]" : "text-gray-500"}`}
              >
                <CaretDownIcon width={16} height={16} />
              </span>
            </AccordionTrigger>

            <AccordionContent className="pb-0">
              <ul className="mt-4 space-y-3">
                {listItem.subcategories.map(renderSubcategory)}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </li>
    );
  };

  return (
    <div className="relative">
      {/* Mobile close button */}
      {onClose && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9EAF0] xl:hidden">
          <span className="text-base font-semibold text-gray-900">Filter</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F2F4F5] transition-colors duration-200 text-gray-500 hover:text-gray-900"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}

      <Accordion
        type="single"
        collapsible
        defaultValue="item-0"
        className="space-y-6"
      >
        {accordionData.map((item, index) => (
          <AccordionItem
            key={`item-${index}`}
            value={`item-${index}`}
            className="border-b-0! transition-all duration-500 ease-in-out data-[state=open]:relative data-[state=open]:z-10"
          >
            <AccordionTrigger className="w-full border border-[#E9EAF0] py-4 px-5 flex items-center justify-between rounded-none hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden! group cursor-pointer">
              <span className="text-base text-gray-900 font-medium uppercase text-left">
                {item.title}
              </span>
              <span className="transition-transform duration-400 rotate-180 group-data-[state=open]:rotate-0 shrink-0">
                <ArrowDownIcon />
              </span>
            </AccordionTrigger>

            <AccordionContent className="border border-t-0 border-[#E9EAF0] py-4 pb-0">
              <ul className="space-y-3">
                {item.content_list?.map((listItem) =>
                  renderListItem(listItem, index),
                )}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default CourseCategory;
