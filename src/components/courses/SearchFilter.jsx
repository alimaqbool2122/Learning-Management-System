"use client";
import { FadersIcon, MagnifyingGlassIcon } from "../svg/Icons";
import { SORT_OPTIONS, SEARCH_SUGGESTIONS } from "@/lib/courses";
import SearchableSelect from "../common/SearchableSelect";

const SearchFilter = ({
  searchQuery,
  onSearchInput,
  onSearch,
  activeSearchQuery,
  filteredResultsCount,
  sortBy,
  setSortBy,
  selectedFilterCount,
  onFilterClick,
}) => (
  <>
    <div className="flex flex-col lg:items-center lg:flex-row lg:justify-between gap-4">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 xl:gap-6">
        <button
          type="button"
          onClick={onFilterClick}
          className="flex items-center gap-6 text-gray-900 border border-[#FFDDD1] px-6 h-12"
        >
          <div className="flex items-center gap-3">
            <FadersIcon />
            <span className="text-base font-semibold">Filter</span>
          </div>
          <span className="text-[12px] font-semibold bg-[#FFEEE8] text-[#FF6636] px-1.5 py-1">
            {selectedFilterCount ?? 0}
          </span>
        </button>

        <form
          className="w-full xl:min-w-114.25"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
          }}
        >
          <div className="relative">
            <button
              className="absolute top-1/2 left-4.5 -translate-y-1/2"
              type="submit"
              aria-label="Search"
            >
              <MagnifyingGlassIcon />
            </button>
            <input
              type="text"
              placeholder="UI/UX Design"
              value={searchQuery}
              onChange={(e) => onSearchInput(e.target.value)}
              className="w-full h-12 px-4.5 pl-13 border border-[#E9EAF0] outline-[#FF6636] text-base text-gray-900 placeholder:text-base placeholder:text-gray-900"
            />
          </div>
        </form>
      </div>

      <div className="flex items-center justify-center gap-6">
        <p className="text-sm text-gray-700 shrink-0">Sort by:</p>
        <SearchableSelect
          options={SORT_OPTIONS}
          value={sortBy}
          onChange={setSortBy}
          emptyMessage="No option found"
          className="w-50 h-12 mt-0"
          textClassName="text-base! text-gray-700"
          iconClassName="text-gray-700"
        />
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-center lg:justify-between pt-6 pb-4 shadow-[inset_0px_-1px_0px_0px_#E9EAF0]">
      <div className="flex items-center justify-center lg:justify-start flex-wrap gap-3">
        <p className="text-sm text-gray-900 shrink-0 capitalize">Suggestion:</p>
        <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3">
          {SEARCH_SUGGESTIONS.map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => onSearch(name)}
                className="text-sm text-[#FF6636] duration-300 ease-linear hover:text-gray-900"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {activeSearchQuery.trim() && (
        <div className="flex items-center gap-1 mt-3 lg:mt-0">
          <h4 className="text-sm text-gray-900 font-medium">
            {filteredResultsCount}
          </h4>
          <span className="text-sm text-gray-700">results find for</span>
          <span className="text-sm text-gray-900 font-medium">
            &quot;{activeSearchQuery}&quot;
          </span>
        </div>
      )}
    </div>
  </>
);

export default SearchFilter;
