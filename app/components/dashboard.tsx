"use client";

import type { Customer } from "../page";

type DashboardProps = {
    customers: Customer[];
};

export default function Dashboard({
    customers,
}: DashboardProps) {

    const activeCustomers = customers.filter((customer) => customer.status === "Active").length;
    const cardDetails = [
        {
            logo: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8"> <path fillRule="evenodd" d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z" clipRule="evenodd" /> <path d="M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z" /> </svg>),
            count: customers.length,
            title: "Total Customers",
            trend: "+17%",
        },
        {
            logo: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8"><path fillRule="evenodd" d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.176 7.547 7.547 0 0 1-1.705-1.715.75.75 0 0 0-1.152-.082A9 9 0 1 0 15.68 4.534a7.46 7.46 0 0 1-2.717-2.248ZM15.75 14.25a3.75 3.75 0 1 1-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 0 1 1.925-3.546 3.75 3.75 0 0 1 3.255 3.718Z" clipRule="evenodd" /></svg>),
            count: activeCustomers,
            title: "Active Leads",
            trend: "+70%",
        },
        {
            logo: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8"><path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" /></svg>),
            count: "02",
            title: "Contacted This Week",
            NegTrend: "-16%",
        },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold">
                Dashboard
            </h2>
            <div className="flex flex-col md:flex-row gap-8 w-full mt-5">
                {cardDetails.map(function (data, i) {
                    return(
                        <div key={i} className="bg-white/10 rounded-xl flex-1 flex flex-col px-3 py-5 items-center">
                            <div className="flex items-center gap-2 py-2">
                                <p> {data.logo} </p>
                                <h2 className="pt-1 font-bold"> {data.count} </h2>
                            </div>
                            <h3 className="font-medium text-xl py-1">{data.title}</h3>
                            <div className="flex gap-1 pt-1">
                                <p>Trend</p>
                                {data.trend && (<p className="text-green-500">{data.trend}</p>)}
                                {data.NegTrend && (<p className="text-red-500">{data.NegTrend}</p>)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}