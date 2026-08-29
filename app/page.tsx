"use client";

import { useState } from "react";

import Header from "./components/header";
import Sidebar from "./components/sideBar";
import Dashboard from "./components/dashboard";
import Customers from "./components/customer";
import Settings from "./components/settings";

export type Customer = {
    id: number;
    name: string;
    email: string;
    phone: string;
    company: string;
    status: "Active" | "Inactive";
    lastContact: string;
    notes: string;
};

const initialCustomers: Customer[] = [
    {
        id: 1,
        name: "Arun Kumar",
        email: "arun@gmail.com",
        phone: "+91 98765 43210",
        company: "Tech Solutions",
        status: "Active",
        lastContact: "Aug 25, 2026",
        notes: "Interested in our premium plan.",
    },
    {
        id: 2,
        name: "Divya S",
        email: "divya@gmail.com",
        phone: "+91 99887 66554",
        company: "Creative Studio",
        status: "Active",
        lastContact: "Aug 18, 2026",
        notes: "Follow up regarding design requirements.",
    },
    {
        id: 3,
        name: "Harish Kumar",
        email: "harish@gmail.com",
        phone: "+91 98765 11122",
        company: "Smart Systems",
        status: "Active",
        lastContact: "Aug 17, 2026",
        notes: "Discussed upcoming project.",
    },
    {
        id: 4,
        name: "Karthik Raj",
        email: "karthik@gmail.com",
        phone: "+91 91234 55678",
        company: "Future Tech",
        status: "Active",
        lastContact: "Aug 16, 2026",
        notes: "Waiting for final confirmation.",
    },
    {
        id: 5,
        name: "Meena Devi",
        email: "meena@gmail.com",
        phone: "+91 99887 11223",
        company: "Digital Works",
        status: "Inactive",
        lastContact: "Aug 15, 2026",
        notes: "Customer currently inactive.",
    },
    {
        id: 6,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        phone: "+91 98765 12345",
        company: "Green Innovations",
        status: "Active",
        lastContact: "Aug 24, 2026",
        notes: "Interested in a new service package.",
    },
    {
        id: 7,
        name: "Rahul Raj",
        email: "rahul@gmail.com",
        phone: "+91 91234 56789",
        company: "Digital Works",
        status: "Inactive",
        lastContact: "Aug 20, 2026",
        notes: "Needs another follow-up.",
    },
    {
        id: 8,
        name: "Ramesh Kumar",
        email: "ramesh@gmail.com",
        phone: "+91 98765 77889",
        company: "Web Solutions",
        status: "Active",
        lastContact: "Aug 14, 2026",
        notes: "Regular customer.",
    },
    {
        id: 9,
        name: "Sangeetha R",
        email: "sangeetha@gmail.com",
        phone: "+91 99887 44556",
        company: "Creative Hub",
        status: "Active",
        lastContact: "Aug 13, 2026",
        notes: "Requested additional information.",
    },
    {
        id: 10,
        name: "Sanjay Kumar",
        email: "sanjay@gmail.com",
        phone: "+91 91234 77889",
        company: "Cloud Systems",
        status: "Active",
        lastContact: "Aug 12, 2026",
        notes: "Cloud migration discussion completed.",
    },
    {
        id: 11,
        name: "Swetha Priya",
        email: "swetha@gmail.com",
        phone: "+91 98765 88990",
        company: "FinTech Solutions",
        status: "Inactive",
        lastContact: "Aug 11, 2026",
        notes: "No recent communication.",
    },
    {
        id: 12,
        name: "Vignesh S",
        email: "vignesh@gmail.com",
        phone: "+91 99887 22334",
        company: "Software Works",
        status: "Active",
        lastContact: "Aug 10, 2026",
        notes: "Potential long-term customer.",
    },
];

export default function Home() {

    const [active, setActive] =
        useState("Dashboard");

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const [customers, setCustomers] =
        useState<Customer[]>(
            initialCustomers
        );

    return (
        <div className="min-h-screen bg-linear-to-br from-[#081a3b] to-[#00050e]">
            <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
            <Sidebar active={active} setActive={setActive} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
            {/* Contents*/}
            <main className="pt-[73px] md:ml-60 min-h-screen">
                <div className="p-4 sm:p-6 md:p-7">
                    {active === "Dashboard" && (<Dashboard customers={customers}/>)}
                    {active === "Customers" && (<Customers customers={customers}setCustomers={setCustomers}/>)}
                    {active === "Settings" && (<Settings />)}
                </div>
            </main>
        </div>
    );
}