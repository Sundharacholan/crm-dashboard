"use client";

type FilterState = {
    statuses: string[];
    companies: string[];
    startDate: string;
    endDate: string;
    phone: string;
    email: string;
};

type SavedFilter = {
    name: string;
    filters: FilterState;
};

type FilterPanelProps = {
    showFilters: boolean;
    setShowFilters: (value: boolean) => void;
    draftFilters: FilterState;
    setDraftFilters: React.Dispatch<React.SetStateAction<FilterState>>;
    companies: string[];
    filterName: string;
    setFilterName: (value: string) => void;
    savedFilters: SavedFilter[];
    handleStatusChange: (status: string) => void;
    handleCompanyChange: (company: string) => void;
    applyFilters: () => void;
    clearAllFilters: () => void;
    applyTemplate: (template: string) => void;
    saveCustomFilter: () => void;
    loadSavedFilter: (filter: SavedFilter) => void;
};

export default function Filter({
    showFilters,
    setShowFilters,
    draftFilters,
    setDraftFilters,
    companies,
    filterName,
    setFilterName,
    savedFilters,
    handleStatusChange,
    handleCompanyChange,
    applyFilters,
    clearAllFilters,
    applyTemplate,
    saveCustomFilter,
    loadSavedFilter,
}: FilterPanelProps) {
    if (!showFilters) {
        return null;
    }

    return (
        <>
            <div
                className="fixed inset-0 bg-black/60 z-40"
                onClick={() => setShowFilters(false)}
            />
            <div className="fixed top-0 right-0 h-screen w-full sm:w-[420px] max-w-full bg-[#061633] border-l border-gray-800 z-50 flex flex-col">
                <div className="shrink-0 bg-[#061633] border-b border-gray-800 px-4 sm:px-5 py-4 flex justify-between items-center">
                    <div className="min-w-0 pr-3">
                        <h3 className="text-lg sm:text-xl font-bold">Advanced Filters</h3>
                        <p className="text-xs sm:text-sm text-gray-400">Filter your customers</p>
                    </div>
                    <button
                        onClick={() => setShowFilters(false)}
                        className="text-gray-400 hover:text-white text-2xl shrink-0"
                    >
                        ×
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-5">
                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Status</h4>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={draftFilters.statuses.includes("Active")}
                                    onChange={() => handleStatusChange("Active")}
                                    className="w-4 h-4 shrink-0"
                                />
                                <span>Active</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={draftFilters.statuses.includes("Inactive")}
                                    onChange={() => handleStatusChange("Inactive")}
                                    className="w-4 h-4 shrink-0"
                                />
                                <span>Inactive</span>
                            </label>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Company</h4>
                        <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                            {companies.map((company) => (
                                <label key={company} className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={draftFilters.companies.includes(company)}
                                        onChange={() => handleCompanyChange(company)}
                                        className="w-4 h-4 shrink-0"
                                    />
                                    <span className="text-sm wrap-break-word">{company}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Last Contact Date</h4>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">From</label>
                                <input
                                    type="date"
                                    value={draftFilters.startDate}
                                    onChange={(e) => setDraftFilters({ ...draftFilters, startDate: e.target.value })}
                                    className="w-full min-w-0 bg-black/20 border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-[#00FFFF]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">To</label>
                                <input
                                    type="date"
                                    value={draftFilters.endDate}
                                    onChange={(e) => setDraftFilters({ ...draftFilters, endDate: e.target.value })}
                                    className="w-full min-w-0 bg-black/20 border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-[#00FFFF]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h4 className="font-semibold mb-2">Phone Number</h4>
                        <input
                            type="text"
                            placeholder="Search phone number..."
                            value={draftFilters.phone}
                            onChange={(e) => setDraftFilters({ ...draftFilters, phone: e.target.value })}
                            className="w-full min-w-0 bg-black/20 border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-[#00FFFF]"
                        />
                    </div>

                    <div className="mb-6">
                        <h4 className="font-semibold mb-2">Email</h4>
                        <input
                            type="text"
                            placeholder="Search email..."
                            value={draftFilters.email}
                            onChange={(e) => setDraftFilters({ ...draftFilters, email: e.target.value })}
                            className="w-full min-w-0 bg-black/20 border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-[#00FFFF]"
                        />
                    </div>

                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Filter Templates</h4>
                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => applyTemplate("Active Customers")}
                                className="text-left px-4 py-3 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20"
                            >
                                Active Customers
                            </button>
                            <button
                                onClick={() => applyTemplate("Recent Contacts")}
                                className="text-left px-4 py-3 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
                            >
                                Recent Contacts
                            </button>
                            <button
                                onClick={() => applyTemplate("Inactive Leads")}
                                className="text-left px-4 py-3 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                            >
                                Inactive Leads
                            </button>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h4 className="font-semibold mb-3">Save Custom Filter</h4>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input
                                type="text"
                                placeholder="Filter name..."
                                value={filterName}
                                onChange={(e) => setFilterName(e.target.value)}
                                className="flex-1 min-w-0 bg-black/20 border border-gray-700 rounded-lg px-3 py-2 outline-none focus:border-[#00FFFF]"
                            />
                            <button
                                onClick={saveCustomFilter}
                                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
                            >
                                Save
                            </button>
                        </div>
                    </div>

                    {savedFilters.length > 0 && (
                        <div className="mb-6">
                            <h4 className="font-semibold mb-3">Saved Filters</h4>
                            <div className="space-y-2">
                                {savedFilters.map((filter, index) => (
                                    <button
                                        key={index}
                                        onClick={() => loadSavedFilter(filter)}
                                        className="w-full text-left px-4 py-3 rounded-lg border border-gray-700 hover:bg-white/10 wrap-break-word"
                                    >
                                        {filter.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="shrink-0 bg-[#061633] border-t border-gray-800 p-4 flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={clearAllFilters}
                        className="w-full sm:flex-1 px-4 py-3 rounded-lg border border-gray-700 hover:bg-white/10"
                    >
                        Clear All
                    </button>
                    <button
                        onClick={applyFilters}
                        className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-[#00FFFF] text-black font-semibold hover:opacity-80"
                    >
                        Apply Filters
                    </button>
                </div>
            </div>
        </>
    );
}
