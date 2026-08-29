"use client";

import { useMemo, useState } from "react";
import type { Customer } from "../page";
import SearchBar from "./SearchBar";
import Filter from "./filter";
import CustomerForm from "./CustomerForm";
import CustomerDetails from "./CustomerDetails";
import Pagination from "./Pagination";

type CustomersProps = {
    customers: Customer[];
    setCustomers: React.Dispatch<
        React.SetStateAction<Customer[]>
    >;
};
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
type CustomerForm = {
    name: string;
    email: string;
    phone: string;
    company: string;
    status: "Active" | "Inactive";
    lastContact: string;
    notes: string;
};

const emptyFilters: FilterState = {
    statuses: [],
    companies: [],
    startDate: "",
    endDate: "",
    phone: "",
    email: "",
};
const emptyCustomerForm: CustomerForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "Active",
    lastContact: "",
    notes: "",
};


export default function Customers({
    customers,
    setCustomers,
}: CustomersProps) {

    const [search, setSearch] = useState("");
    const [sortColumn, setSortColumn] = useState<"name" | "email" | "lastContact">("name");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const [showFilters, setShowFilters] = useState(false);
    const [draftFilters, setDraftFilters] = useState<FilterState>(emptyFilters);
    const [appliedFilters, setAppliedFilters] = useState<FilterState>(emptyFilters);
    const [savedFilters, setSavedFilters] = useState<SavedFilter[]>([]);
    const [filterName, setFilterName] = useState("");

    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const [showCustomerForm, setShowCustomerForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingCustomerId, setEditingCustomerId] = useState<number | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
    const [customerForm, setCustomerForm] = useState<CustomerForm>(emptyCustomerForm);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    const companies = Array.from(new Set(customers.map((customer) => customer.company)));
    const activeFilterCount = appliedFilters.statuses.length + appliedFilters.companies.length + (appliedFilters.startDate ? 1 : 0) + (appliedFilters.endDate ? 1 : 0) + (appliedFilters.phone ? 1 : 0) + (appliedFilters.email ? 1 : 0);

    //SEARCH
    function handleSearch(value: string) {
        setSearch(value);
        setCurrentPage(1);
    }

    // STATUS FILTER
    function handleStatusChange(status: string) {
        setDraftFilters((previous) => {
            const exists = previous.statuses.includes(status);
            return {
                ...previous, statuses: exists
                    ? previous.statuses.filter((item) => item !== status)
                    : [...previous.statuses, status,],
            };
        }
        );
    }

    // COMPANY FILTER
    function handleCompanyChange(company: string) {
        setDraftFilters((previous) => {
            const exists = previous.companies.includes(company);
            return {
                ...previous, companies: exists
                    ? previous.companies.filter((item) => item !== company)
                    : [...previous.companies, company,],
            };
        });
    }

    // APPLY FILTERS
    function applyFilters() {
        setAppliedFilters(draftFilters);
        setCurrentPage(1);
        setShowFilters(false);
    }

    // CLEAR FILTERS
    function clearAllFilters() {
        setDraftFilters(emptyFilters);
        setAppliedFilters(emptyFilters);
        setCurrentPage(1);
    }

    // FILTER TEMPLATE
    function applyTemplate(template: string) {
        let filters: FilterState = emptyFilters;
        if (template === "Active Customers") {
            filters = { ...emptyFilters, statuses: ["Active"], };
        }
        if (template === "Inactive Leads") {
            filters = { ...emptyFilters, statuses: ["Inactive"], };
        }
        if (template === "Recent Contacts") {
            filters = { ...emptyFilters, startDate: "2026-08-20", };
        }

        setDraftFilters(filters);
        setAppliedFilters(filters);
        setCurrentPage(1);
    }

    // SAVE FILTER
    function saveCustomFilter() {
        if (!filterName.trim()) {
            return;
        }
        const newFilter: SavedFilter = { name: filterName.trim(), filters: draftFilters, };

        setSavedFilters((previous) => [...previous, newFilter,]);
        setFilterName("");
    }

    // LOAD FILTER
    function loadSavedFilter(filter: SavedFilter) {
        setDraftFilters(filter.filters);
        setAppliedFilters(filter.filters);
        setCurrentPage(1);
        setShowFilters(false);
    }

    // FILTER + SEARCH + SORT
    const filteredCustomers = useMemo(() => {
        const result = customers.filter((customer) => {
            const searchValue = search.toLowerCase();
            const matchesSearch = customer.name.toLowerCase().includes(searchValue) || customer.email.toLowerCase().includes(searchValue) || customer.company.toLowerCase().includes(searchValue);
            const matchesStatus = appliedFilters.statuses.length === 0 || appliedFilters.statuses.includes(customer.status);
            const matchesCompany = appliedFilters.companies.length === 0 || appliedFilters.companies.includes(customer.company);
            const matchesPhone = appliedFilters.phone === "" || customer.phone.toLowerCase().includes(appliedFilters.phone.toLowerCase());
            const matchesEmail = appliedFilters.email === "" || customer.email.toLowerCase().includes(appliedFilters.email.toLowerCase());
            const customerDate = new Date(customer.lastContact);
            const matchesStartDate = appliedFilters.startDate === "" || customerDate >= new Date(appliedFilters.startDate);
            const matchesEndDate = appliedFilters.endDate === "" || customerDate <= new Date(appliedFilters.endDate + "T23:59:59");

            return (matchesSearch && matchesStatus && matchesCompany && matchesPhone && matchesEmail && matchesStartDate && matchesEndDate);
        });

        result.sort((a, b) => {
            if (sortColumn === "lastContact") {
                const dateA = new Date(a.lastContact).getTime();
                const dateB = new Date(b.lastContact).getTime();
                return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
            }

            const valueA = a[sortColumn].toLowerCase();
            const valueB = b[sortColumn].toLowerCase();
            if (valueA < valueB) {
                return sortOrder === "asc" ? -1 : 1;
            }
            if (valueA > valueB) {
                return sortOrder === "asc" ? 1 : -1;
            }
            return 0;
        }
        );
        return result;

    }, [customers, search, sortColumn, sortOrder, appliedFilters,]);

    // PAGINATION
    const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentCustomers = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

    // SORT
    function handleSort(column: | "name" | "email" | "lastContact") {
        if (sortColumn === column) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortColumn(column);
            setSortOrder("asc");
        }
        setCurrentPage(1);
    }

    // CUSTOMER DETAILS

    function openCustomerDetails(customer: Customer) {
        setSelectedCustomer(customer);
        setShowCustomerModal(true);
    }

    // ADD CUSTOMER
    function openAddCustomer() {
        setCustomerForm({ ...emptyCustomerForm, lastContact: getTodayDate(), });
        setFormErrors({});
        setIsEditing(false);
        setEditingCustomerId(null);
        setShowCustomerForm(true);
    }

    // EDIT CUSTOMER
    function openEditCustomer(customer: Customer) {
        setCustomerForm({
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            company: customer.company,
            status: customer.status,
            lastContact: convertDateToInput(customer.lastContact),
            notes: customer.notes,
        });
        setFormErrors({});
        setIsEditing(true);
        setEditingCustomerId(customer.id);
        setShowCustomerForm(true);
        setShowCustomerModal(false);
    }

    // DATE
    function getTodayDate() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
    function convertDateToInput(dateString: string) {
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            return "";
        }
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }
    function formatDate(dateString: string) {
        if (!dateString) { return ""; }
        const date = new Date(dateString + "T00:00:00");
        if (isNaN(date.getTime())) {
            return dateString;
        }

        return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", });
    }

    // FORM VALIDATION
    function validateCustomerForm() {
        const errors: Record<string, string> = {};
        if (!customerForm.name.trim()) {
            errors.name = "Name is required";
        }
        if (!customerForm.email.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerForm.email)) {
            errors.email = "Enter a valid email";
        }
        if (!customerForm.phone.trim()) {
            errors.phone = "Phone number is required";
        } else if (!/^[+0-9\s()-]{8,20}$/.test(customerForm.phone)) {
            errors.phone = "Enter a valid phone number";
        }
        if (!customerForm.company.trim()) {
            errors.company = "Company is required";
        }
        if (!customerForm.lastContact) {
            errors.lastContact = "Last contact date is required";
        }
        setFormErrors(errors);
        return (Object.keys(errors).length === 0);
    }

    // SAVE CUSTOMER
    function saveCustomer() {
        if (!validateCustomerForm()) {
            return;
        }
        if (isEditing && editingCustomerId !== null) {
            setCustomers((previous) => previous.map(
                (customer) => customer.id === editingCustomerId ? {
                    ...customer,
                    name: customerForm.name.trim(),
                    email: customerForm.email.trim(),
                    phone: customerForm.phone.trim(),
                    company: customerForm.company.trim(),
                    status: customerForm.status,
                    lastContact: formatDate(customerForm.lastContact),
                    notes: customerForm.notes.trim(),
                } : customer)
            );
            setShowCustomerForm(false);
            setEditingCustomerId(null);
            return;
        }
        const newCustomer: Customer = {
            id: Date.now(),
            name: customerForm.name.trim(),
            email: customerForm.email.trim(),
            phone: customerForm.phone.trim(),
            company: customerForm.company.trim(),
            status: customerForm.status,
            lastContact: formatDate(customerForm.lastContact),
            notes: customerForm.notes.trim(),
        };
        setCustomers((previous) => [...previous, newCustomer,]);
        setShowCustomerForm(false);
        setCurrentPage(Math.ceil((customers.length + 1) / itemsPerPage));
    }

    // UPDATE LAST CONTACT
    function updateLastContact(customer: Customer) {
        const today = formatDate(getTodayDate());
        setCustomers((previous) => previous.map(
            (item) => item.id === customer.id ? { ...item, lastContact: today, } : item)
        );
        setSelectedCustomer({ ...customer, lastContact: today, });
    }

    // DELETE
    function openDeleteConfirmation(customer: Customer) {
        setCustomerToDelete(customer);
        setShowDeleteConfirm(true);
    }
    function confirmDelete() {
        if (!customerToDelete) {
            return;
        }

        const remainingCustomers = customers.filter((customer) => customer.id !== customerToDelete.id);
        setCustomers(remainingCustomers);
        setShowDeleteConfirm(false);
        setCustomerToDelete(null);
        setShowCustomerModal(false);

        const newTotalPages = Math.ceil(remainingCustomers.length / itemsPerPage);
        if (currentPage > newTotalPages) {
            setCurrentPage(Math.max(newTotalPages, 1));
        }
    }


    return (
        <div className="w-full min-w-0">

            {/* HEADER */}
            <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="min-w-0">
                    <h2 className="text-2xl font-bold">Customers</h2>
                    <p className="text-gray-400 mt-1 text-sm sm:text-base">Manage and view all your customers</p>
                </div>
                <button
                    onClick={openAddCustomer}
                    className="w-full md:w-auto px-5 py-3 rounded-lg bg-[#00FFFF] text-black font-semibold hover:opacity-80 whitespace-nowrap"
                >
                    + Add Customer
                </button>
            </div>

            <SearchBar
                search={search}
                handleSearch={handleSearch}
                setShowFilters={setShowFilters}
                activeFilterCount={activeFilterCount}
            />

            <Filter
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                draftFilters={draftFilters}
                setDraftFilters={setDraftFilters}
                companies={companies}
                filterName={filterName}
                setFilterName={setFilterName}
                savedFilters={savedFilters}
                handleStatusChange={handleStatusChange}
                handleCompanyChange={handleCompanyChange}
                applyFilters={applyFilters}
                clearAllFilters={clearAllFilters}
                applyTemplate={applyTemplate}
                saveCustomFilter={saveCustomFilter}
                loadSavedFilter={loadSavedFilter}
            />

            {/* DESKTOP CUSTOMER TABLE */}
            <div className="hidden md:block w-full min-w-0 overflow-hidden border border-gray-800 rounded-xl">
                <table className="w-full table-fixed">
                    <thead className="bg-white/5">
                        <tr>
                            <th className="text-left px-5 py-4 w-[17%]">
                                <button
                                    onClick={() => handleSort("name")}
                                    className="flex items-center gap-2 hover:text-[#00FFFF]"
                                >
                                    Name
                                    <span>
                                        {sortColumn === "name" ? sortOrder === "asc" ? "↑" : "↓" : "↕"}
                                    </span>
                                </button>
                            </th>
                            <th className="text-left px-5 py-4 w-[20%]">
                                <button
                                    onClick={() => handleSort("email")}
                                    className="flex items-center gap-2 hover:text-[#00FFFF]"
                                >
                                    Email
                                    <span>
                                        {sortColumn === "email" ? sortOrder === "asc" ? "↑" : "↓" : "↕"}
                                    </span>
                                </button>
                            </th>
                            <th className="text-left px-5 py-4 w-[17%]">Phone</th>
                            <th className="text-left px-5 py-4 w-[18%]">Company</th>
                            <th className="text-left px-5 py-4 w-[13%]">Status</th>
                            <th className="text-left px-5 py-4 w-[15%]">
                                <button
                                    onClick={() => handleSort("lastContact")}
                                    className="flex items-center gap-2 hover:text-[#00FFFF]"
                                >
                                    Last Contact
                                    <span>
                                        {sortColumn === "lastContact" ? sortOrder === "asc" ? "↑" : "↓" : "↕"}
                                    </span>
                                </button>
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentCustomers.length > 0 ? (
                            currentCustomers.map((customer) => (
                                <tr
                                    key={customer.id}
                                    onClick={() => openCustomerDetails(customer)}
                                    className="border-t border-gray-800 hover:bg-white/5 cursor-pointer"
                                >
                                    <td className="px-5 py-4 font-medium truncate">{customer.name}</td>
                                    <td className="px-5 py-4 text-gray-300 truncate">{customer.email}</td>
                                    <td className="px-5 py-4 text-gray-300 truncate">{customer.phone}</td>
                                    <td className="px-5 py-4 truncate">{customer.company}</td>
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-sm whitespace-nowrap ${customer.status === "Active"
                                                ? "bg-green-500/10 text-green-400"
                                                : "bg-red-500/10 text-red-400"
                                                }`}
                                        >
                                            {customer.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-gray-300 truncate">
                                        {customer.lastContact}
                                    </td>
                                </tr>
                            )
                            )
                        ) : (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-gray-400">No customers found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* MOBILE CUSTOMER CARDS */}
            <div className="md:hidden w-full min-w-0">
                {currentCustomers.length > 0 ? (
                    <div className="w-full min-w-0 space-y-3">
                        {currentCustomers.map((customer) => (
                            <button key={customer.id}
                                type="button"
                                onClick={() => openCustomerDetails(customer)}
                                className="w-full min-w-0 text-left bg-white/5 border border-gray-800 rounded-xl p-4 hover:bg-white/10 active:bg-white/10 transition"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-semibold truncate">{customer.name}</h3>
                                        <p className="text-sm text-gray-400 mt-1 truncate">{customer.company}</p>
                                    </div>
                                    <span
                                        className={`shrink-0 px-2.5 py-1 rounded-full text-xs ${customer.status ===
                                            "Active"
                                            ? "bg-green-500/10 text-green-400"
                                            : "bg-red-500/10 text-red-400"
                                            }`}
                                    >
                                        {customer.status}
                                    </span>
                                </div>
                                <div className="mt-4 space-y-2">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <svg className="w-4 h-4 shrink-0 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" /> </svg>
                                        <span className="text-sm text-gray-300 truncate">{customer.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <svg className="w-4 h-4 shrink-0 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h2l2 5-2 1a16 16 0 007 7l1-2 5 2v2a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5" />
                                        </svg>
                                        <span className="text-sm text-gray-300 truncate">{customer.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 shrink-0 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round"strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"/>
                                        </svg>
                                        <span className="text-sm text-gray-400">
                                            Last contact:{" "}
                                            <span className="text-gray-300">{customer.lastContact}</span>
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-gray-400 border border-gray-800 rounded-xl">
                        No customers found
                    </div>
                )}
            </div>

            <Pagination
                filteredCustomersLength={filteredCustomers.length}
                startIndex={startIndex}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
            />

            <CustomerDetails
                showCustomerModal={showCustomerModal}
                selectedCustomer={selectedCustomer}
                setShowCustomerModal={setShowCustomerModal}
                openEditCustomer={openEditCustomer}
                openDeleteConfirmation={openDeleteConfirmation}
            />

            <CustomerForm
                showCustomerForm={showCustomerForm}
                customerForm={customerForm}
                setCustomerForm={setCustomerForm}
                formErrors={formErrors}
                isEditing={isEditing}
                setShowCustomerForm={setShowCustomerForm}
                saveCustomer={saveCustomer}
            />

            {/* DELETE CONFIRMATION */}
            {showDeleteConfirm &&
                customerToDelete && (
                    <div
                        className="fixed inset-0 z-[80] bg-black/75 flex items-center justify-center p-3 sm:p-4"
                        onClick={() =>setShowDeleteConfirm(false)}
                    >
                        <div
                            className="w-full max-w-md bg-[#061633] border border-gray-800 rounded-2xl shadow-2xl"
                            onClick={(e) =>e.stopPropagation()}
                        >
                            <div className="p-5 sm:p-6">
                                <div className="text-4xl mb-4">⚠️</div>

                                <h3 className="text-xl font-bold">Delete Customer?</h3>
                                <p className="text-gray-400 mt-2 wrap-break-wordords">Are you sure you want todelete{" "}
                                    <span className="text-white font-semibold">
                                        {customerToDelete.name}
                                    </span>? This action cannot beundone.
                                </p>
                            </div>
                            <div className="px-5 sm:px-6 py-4 border-t border-gray-800 flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={() =>setShowDeleteConfirm(false)}
                                    className="w-full sm:flex-1 px-4 py-3 rounded-lg border border-gray-700 hover:bg-white/10"
                                >
                                    Cancel
                                </button>
                                <button onClick={confirmDelete}
                                    className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
        </div>
    );
}