"use client";

type SearchBarProps = {
    search: string;
    handleSearch: (value: string) => void;
    setShowFilters: (value: boolean) => void;
    activeFilterCount: number;
};

export default function SearchBar({
    search,
    handleSearch,
    setShowFilters,
    activeFilterCount,
}: SearchBarProps) {
    return (
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="w-full sm:flex-1 md:w-96 min-w-0">
                <input
                    type="text"
                    placeholder="Search by name, email or company..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full min-w-0 bg-white/10 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-[#00FFFF]"
                />
            </div>
            <button
                onClick={() => setShowFilters(true)}
                className="w-full sm:w-auto relative px-5 py-3 rounded-lg border border-gray-700 hover:bg-white/10 whitespace-nowrap"
            >
                🎛 Filters
                {activeFilterCount > 0 && (
                    <span className="ml-2 bg-[#00FFFF] text-black text-xs font-bold px-2 py-1 rounded-full">
                        {activeFilterCount}
                    </span>
                )}
            </button>
        </div>
    );
}
