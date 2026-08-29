"use client";

type CustomerFormData = {
    name: string;
    email: string;
    phone: string;
    company: string;
    status: "Active" | "Inactive";
    lastContact: string;
    notes: string;
};

type CustomerFormProps = {
    showCustomerForm: boolean;
    customerForm: CustomerFormData;
    setCustomerForm: React.Dispatch<React.SetStateAction<CustomerFormData>>;
    formErrors: Record<string, string>;
    isEditing: boolean;
    setShowCustomerForm: (value: boolean) => void;
    saveCustomer: () => void;
};

export default function CustomerForm({
    showCustomerForm,
    customerForm,
    setCustomerForm,
    formErrors,
    isEditing,
    setShowCustomerForm,
    saveCustomer,
}: CustomerFormProps) {
    if (!showCustomerForm) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[70] bg-black/70 flex items-center justify-center p-3 sm:p-4"
            onClick={() => setShowCustomerForm(false)}
        >
            <div
                className="w-full max-w-xl max-h-[92vh] overflow-y-auto custom-scrollbar bg-[#061633] border border-gray-800 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-[#061633] border-b border-gray-800 px-4 sm:px-6 py-5 flex justify-between items-center">
                    <div className="min-w-0 pr-3">
                        <h3 className="text-lg sm:text-xl font-bold">
                            {isEditing ? "Edit Customer" : "Add Customer"}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                            {isEditing ? "Update customer information" : "Add a new customer"}
                        </p>
                    </div>

                    <button
                        onClick={() => setShowCustomerForm(false)}
                        className="text-gray-400 hover:text-white text-2xl shrink-0"
                    >
                        ×
                    </button>
                </div>

                <div className="p-4 sm:p-6 space-y-5">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Name *</label>
                        <input
                            type="text"
                            value={customerForm.name}
                            onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                            placeholder="Enter customer name"
                            className={`w-full min-w-0 bg-black/20 border rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF] ${formErrors.name ? "border-red-500" : "border-gray-700"
                                }`}
                        />
                        {formErrors.name && (
                            <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Email *</label>
                        <input
                            type="email"
                            value={customerForm.email}
                            onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })}
                            placeholder="customer@email.com"
                            className={`w-full min-w-0 bg-black/20 border rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF] ${formErrors.email ? "border-red-500" : "border-gray-700"
                                }`}
                        />
                        {formErrors.email && (
                            <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Phone *</label>
                        <input
                            type="text"
                            value={customerForm.phone}
                            onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className={`w-full min-w-0 bg-black/20 border rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF] ${formErrors.phone ? "border-red-500" : "border-gray-700"
                                }`}
                        />
                        {formErrors.phone && (
                            <p className="text-red-400 text-sm mt-1">{formErrors.phone}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Company *</label>
                        <input
                            type="text"
                            value={customerForm.company}
                            onChange={(e) => setCustomerForm({ ...customerForm, company: e.target.value })}
                            placeholder="Company name"
                            className={`w-full min-w-0 bg-black/20 border rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF] ${formErrors.company ? "border-red-500" : "border-gray-700"}`}
                        />
                        {formErrors.company && (
                            <p className="text-red-400 text-sm mt-1">{formErrors.company}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Status</label>
                        <select
                            value={customerForm.status}
                            onChange={(e) =>
                                setCustomerForm({
                                    ...customerForm,
                                    status: e.target.value as "Active" | "Inactive",
                                })
                            }
                            className="w-full bg-[#061633] border border-gray-700 rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF]"
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Last Contact Date *</label>
                        <input
                            type="date"
                            value={customerForm.lastContact}
                            onChange={(e) => setCustomerForm({ ...customerForm, lastContact: e.target.value })}
                            className={`w-full min-w-0 bg-black/20 border rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF] ${formErrors.lastContact ? "border-red-500" : "border-gray-700"}`}
                        />
                        {formErrors.lastContact && (
                            <p className="text-red-400 text-sm mt-1">{formErrors.lastContact}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-2">Customer Notes</label>
                        <textarea
                            value={customerForm.notes}
                            onChange={(e) => setCustomerForm({ ...customerForm, notes: e.target.value })}
                            placeholder="Add notes about this customer..."
                            rows={4}
                            className="w-full min-w-0 bg-black/20 border border-gray-700 rounded-lg px-3 py-3 outline-none focus:border-[#00FFFF] resize-none"
                        />
                    </div>
                </div>

                <div className="sticky bottom-0 bg-[#061633] border-t border-gray-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={() => setShowCustomerForm(false)}
                        className="w-full sm:flex-1 px-4 py-3 rounded-lg border border-gray-700 hover:bg-white/10"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={saveCustomer}
                        className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-[#00FFFF] text-black font-semibold hover:opacity-80"
                    >
                        {isEditing ? "Update Customer" : "Add Customer"}
                    </button>
                </div>
            </div>
        </div>
    );
}
