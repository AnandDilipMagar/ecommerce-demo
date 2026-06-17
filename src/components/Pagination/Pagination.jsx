const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");

      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(totalPages - 1, currentPage + 1);
        i++
      ) {
        if (!pages.includes(i)) pages.push(i);
      }

      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <>
      <div className="mt-20 mb-12">
        {/* Pagination Container */}
        <div className="flex flex-wrap justify-center items-center gap-3 animate-fadeIn">
          {/* Previous Button */}
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`group relative px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 transform flex items-center gap-2 overflow-hidden ${
              currentPage === 1
                ? "bg-slate-800/30 text-slate-600 cursor-not-allowed opacity-50 border border-slate-800/50"
                : "bg-slate-800/50 border-2 border-slate-700/50 text-slate-300 hover:text-white shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 active:translate-y-0 backdrop-blur-xl"
            }`}
          >
            {/* Animated Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
            ></div>

            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="hidden sm:inline">Previous</span>
          </button>

          {/* Page Numbers Container */}
          <div className="flex gap-2 flex-wrap justify-center">
            {getPageNumbers().map((page, index) => (
              <div key={index} className="relative group">
                {page === "..." ? (
                  <div className="px-2 py-3 text-slate-600 font-bold text-lg">
                    {page}
                  </div>
                ) : (
                  <button
                    onClick={() => onPageChange(page)}
                    className={`relative px-4 py-3 rounded-xl font-bold text-sm transition-all duration-300 transform min-w-[44px] overflow-hidden group/btn ${
                      currentPage === page
                        ? "text-white shadow-2xl shadow-purple-500/50 scale-110 border-2 border-purple-500/50"
                        : "text-slate-300 bg-slate-800/50 shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-105 active:scale-95 border-2 border-slate-700/50 hover:border-slate-600/50 backdrop-blur-xl"
                    }`}
                  >
                    {/* Animated Background for Active Page */}
                    {currentPage === page && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 -z-10"></div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-20 -z-10 animate-pulse"></div>
                      </>
                    )}

                    {/* Hover Effect Background */}
                    {currentPage !== page && (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-purple-600/50 opacity-0 group-hover/btn:opacity-30 transition-opacity duration-300 -z-10"></div>
                    )}

                    {/* Shine Effect */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover/btn:opacity-10 transition-opacity duration-300 -z-10 ${
                        currentPage === page ? "opacity-20" : ""
                      }`}
                    ></div>

                    <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-white">
                      {page}
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`group relative px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 transform flex items-center gap-2 overflow-hidden ${
              currentPage === totalPages
                ? "bg-slate-800/30 text-slate-600 cursor-not-allowed opacity-50 border border-slate-800/50"
                : "bg-slate-800/50 border-2 border-slate-700/50 text-slate-300 hover:text-white shadow-xl hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 active:translate-y-0 backdrop-blur-xl"
            }`}
          >
            {/* Animated Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
            ></div>

            <span className="hidden sm:inline">Next</span>
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Page Info Section */}
        <div className="text-center mt-10 animate-fadeIn animation-delay-100">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-500/30 backdrop-blur-xl">
            <p className="text-slate-300 font-semibold">
              Page <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{currentPage}</span> of{" "}
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{totalPages}</span>
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="h-2 bg-gradient-to-r from-slate-800 to-slate-900 rounded-full overflow-hidden shadow-2xl border border-slate-700/50">
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transition-all duration-500 ease-out rounded-full shadow-lg"
              style={{
                width: `${(currentPage / totalPages) * 100}%`,
              }}
            ></div>
          </div>
          <div className="mt-3 flex justify-between text-xs text-slate-500 font-semibold">
            <span>Start</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold">{Math.round((currentPage / totalPages) * 100)}% Complete</span>
            <span>End</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }

        .animation-delay-100 {
          animation-delay: 100ms;
        }
      `}</style>
    </>
  );
};

export default Pagination;