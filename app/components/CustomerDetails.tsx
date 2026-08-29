"use client";

import type { Customer } from "../page";

type CustomerDetailsProps = {
    showCustomerModal: boolean;
    selectedCustomer: Customer | null;
    setShowCustomerModal: (value: boolean) => void;
    openEditCustomer: (customer: Customer) => void;
    openDeleteConfirmation: (customer: Customer) => void;
};

export default function CustomerDetails({
    showCustomerModal,
    selectedCustomer,
    setShowCustomerModal,
    openEditCustomer,
    openDeleteConfirmation,
}: CustomerDetailsProps) {
    if (!showCustomerModal || !selectedCustomer) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-3 sm:p-4"
            onClick={() => setShowCustomerModal(false)}
        >
            <div
                className="w-full max-w-lg max-h-[92vh] overflow-y-auto custom-scrollbar bg-[#061633] border border-gray-800 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-[#061633] flex items-center justify-between px-4 sm:px-6 py-5 border-b border-gray-800">
                    <div className="min-w-0 pr-3">
                        <h3 className="text-lg sm:text-xl font-bold">Customer Details</h3>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">View customer information</p>
                    </div>
                    <button
                        onClick={() => setShowCustomerModal(false)}
                        className="text-gray-400 hover:text-white text-2xl shrink-0"
                    >
                        ×
                    </button>
                </div>

                <div className="p-4 sm:p-6 space-y-5">
                    <div>
                        <p className="text-sm text-gray-400">Name</p>
                        <p className="font-semibold mt-1 wrap-break-word">{selectedCustomer.name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Email</p>
                        <p className="mt-1 break-all">{selectedCustomer.email}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Phone</p>
                        <p className="mt-1 wrap-break-word">{selectedCustomer.phone}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Company</p>
                        <p className="mt-1 wrap-break-word">{selectedCustomer.company}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                        <div>
                            <p className="text-sm text-gray-400">Status</p>
                            <span
                                className={`inline-block mt-1 px-3 py-1 rounded-full text-sm ${selectedCustomer.status === "Active"
                                    ? "bg-green-500/10 text-green-400"
                                    : "bg-red-500/10 text-red-400"
                                    }`}
                            >
                                {selectedCustomer.status}
                            </span>
                        </div>
                        <div className="text-left sm:text-right">
                            <p className="text-sm text-gray-400">Last Contact</p>
                            <p className="mt-1">{selectedCustomer.lastContact}</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Notes</p>
                        <div className="mt-2 bg-black/20 border border-gray-800 rounded-lg p-3 text-sm text-gray-300 min-h-[70px] wrap-break-word">
                            {selectedCustomer.notes || "No notes added."}
                        </div>
                    </div>
                </div>

                <div className="px-4 sm:px-6 py-4 border-t border-gray-800 flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={() => openEditCustomer(selectedCustomer)}
                        className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-[#00FFFF] text-black font-semibold hover:opacity-80"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => openDeleteConfirmation(selectedCustomer)}
                        className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-red-500/50 text-black hover:bg-red-500/80"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
