"use client";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import CourseCategory from "@/components/courses/CourseCategory";
import CourseProducts from "@/components/courses/CourseProducts";
import SearchFilter from "@/components/courses/SearchFilter";
import { accordionData, courses } from "@/data/courses";
import { filterAndSortCourses } from "@/lib/courses";

const normalizeCategoryName = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/s$/, "");

const categoryFilterMap = Object.fromEntries(
  (accordionData.find((section) => section.title === "Category")?.content_list ?? []).map(
    (item) => [
      normalizeCategoryName(item.name),
      [item.id, ...(item.subcategories || []).map((sub) => sub.id)],
    ],
  ),
);

const CoursesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchQuery, setActiveSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Trending");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const selectedFilterIds = useSelector((state) => state.courseFilters.selectedIds);

  const handleSearch = (query) => {
    const term = query !== undefined ? query : searchQuery;
    setSearchQuery(term);
    setActiveSearchQuery(term);
  };

  const handleSearchInput = (value) => {
    setSearchQuery(value);
    if (activeSearchQuery !== "") setActiveSearchQuery(value);
  };

  const processedCourses = useMemo(() => {
    const filteredByCategory = selectedFilterIds.length
      ? courses.filter((course) => {
          const matchedIds = categoryFilterMap[normalizeCategoryName(course.category)] || [];
          return matchedIds.some((id) => selectedFilterIds.includes(id));
        })
      : courses;

    return filterAndSortCourses(filteredByCategory, activeSearchQuery, sortBy);
  }, [activeSearchQuery, selectedFilterIds, sortBy]);

  const filteredResultsCount = activeSearchQuery.trim()
    ? processedCourses.length
    : 0;

  return (
    <div className="container pt-28">
      <SearchFilter
        searchQuery={searchQuery}
        onSearchInput={handleSearchInput}
        onSearch={handleSearch}
        activeSearchQuery={activeSearchQuery}
        filteredResultsCount={filteredResultsCount}
        selectedFilterCount={selectedFilterIds.length}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onFilterClick={() => setIsCategoryOpen(true)}
      />

      {/* ── Mobile slide-in drawer (hidden on xl) ── */}
      {/* Backdrop overlay */}
      <div
        onClick={() => setIsCategoryOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 xl:hidden ${
          isCategoryOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide panel */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[min(320px,90vw)] bg-white overflow-y-auto transition-transform duration-300 ease-in-out xl:hidden ${
          isCategoryOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <CourseCategory onClose={() => setIsCategoryOpen(false)} />
      </aside>

      {/* ── Main grid (xl: side-by-side, below xl: full width) ── */}
      <div className="grid grid-cols-12 gap-6 pt-5 xl:pt-9 pb-12 xl:pb-20">
        {/* Static sidebar — visible only on xl */}
        <div className="hidden xl:block xl:col-span-3 h-fit">
          <CourseCategory />
        </div>
        <div className="col-span-12 xl:col-span-9">
          <CourseProducts courses={processedCourses} />
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
