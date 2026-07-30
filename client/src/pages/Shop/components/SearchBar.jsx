import { Search, SlidersHorizontal } from "lucide-react";

function SearchBar({ value, onChange, onFilterClick }) {
  return (
    <div className="sticky top-16 z-30 bg-white border-b border-gray-100">

      <div className="mx-auto max-w-7xl px-4 py-4">

        <div className="flex items-center gap-3">

          {/* Search Input */}

          <div className="relative flex-1">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={value}
              onChange={onChange}
              placeholder="Search vegetables, fruits..."
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
            />

          </div>

          {/* Filter Button */}

          <button
            onClick={onFilterClick}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 transition hover:bg-green-50"
          >
            <SlidersHorizontal
              size={20}
              className="text-gray-700"
            />
          </button>

        </div>

      </div>

    </div>
  );
}

export default SearchBar;