import debounce from "lodash.debounce";
import { useMemo, useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        onSearch(value);
      }, 500),
    [onSearch]
  );

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    debouncedSearch(newValue);
  };

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <div
          className={`relative transition-all duration-300 transform ${
            isFocused ? "scale-105" : "scale-100"
          }`}
        >
          {/* Animated Background Gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 transition-opacity duration-300 blur-lg ${
              isFocused ? "opacity-75" : "opacity-0"
            }`}
          ></div>

          {/* Main Container */}
          <div className="relative bg-slate-800/50 rounded-2xl shadow-2xl border-2 border-slate-700/50 hover:border-slate-600/50 flex items-center px-5 py-4 overflow-hidden transition-all duration-300 backdrop-blur-xl">
            {/* Search Icon */}
            <svg
              className={`w-5 h-5 flex-shrink-0 transition-all duration-300 ${
                isFocused ? "text-blue-400 scale-110" : "text-slate-500"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>

            {/* Input Field */}
            <input
              type="text"
              placeholder="Search for premium products..."
              value={value}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="w-full bg-transparent py-2 px-4 text-white placeholder-slate-500 focus:outline-none font-semibold text-lg"
            />

            {/* Clear Button */}
            {value && (
              <button
                onClick={() => {
                  setValue("");
                  onSearch("");
                }}
                className="group p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 transform hover:scale-110"
              >
                <svg
                  className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}

            {/* Filter Button */}
            <button className="group p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 transform hover:scale-110 ml-2">
              <svg
                className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
            </button>
          </div>

          {/* Focus Indicator */}
          {isFocused && (
            <div className="absolute inset-0 rounded-2xl border-2 border-blue-400/50 pointer-events-none animate-pulse"></div>
          )}
        </div>

        {/* Quick Search Tags */}
        {!value && (
          <div className="mt-6 flex flex-wrap gap-3 justify-center animate-fadeIn">
            <p className="w-full text-center text-sm text-slate-500 font-semibold mb-2">
              Popular Searches
            </p>
            {["Watches", "Shoes", "Accessories", "Electronics", "Fashion"].map(
              (tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setValue(tag);
                    onSearch(tag);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-slate-800/50 to-slate-900/50 text-slate-300 rounded-full text-sm font-semibold hover:from-blue-900/50 hover:to-purple-900/50 hover:text-blue-300 transition-all duration-300 transform hover:scale-105 border border-slate-700/50 hover:border-blue-500/50"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </>
  );
};

export default SearchBar;