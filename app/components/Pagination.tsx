"use client";

type PaginationProps = {
    filteredCustomersLength: number;
    startIndex: number;
    itemsPerPage: number;
    currentPage: number;
    totalPages: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
};

export default function Pagination({
    filteredCustomersLength,
    startIndex,
    itemsPerPage,
    currentPage,
    totalPages,
    setCurrentPage,
}: PaginationProps) {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-5 min-w-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
                {filteredCustomersLength > 0
                    ? `Showing ${startIndex + 1}-${Math.min(startIndex + itemsPerPage, filteredCustomersLength)} of ${filteredCustomersLength} customers`
                    : "Showing 0 customers"}
            </p>

            <div className="w-full md:w-auto flex items-center justify-center gap-2 overflow-x-auto pb-1">
                <button
                    onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                    disabled={currentPage === 1}
                    className="shrink-0 px-3 py-2 rounded-lg border border-gray-700 disabled:opacity-40 hover:bg-white/10"
                >
                    Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`shrink-0 px-3 py-2 rounded-lg border ${currentPage === page
                            ? "bg-[#00FFFF] text-black border-[#00FFFF]"
                            : "border-gray-700 hover:bg-white/10"
                            }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="shrink-0 px-3 py-2 rounded-lg border border-gray-700 disabled:opacity-40 hover:bg-white/10"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
