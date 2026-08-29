"use client";

type HeaderProps = {
    sidebarOpen: boolean;
    setSidebarOpen: (value: boolean) => void;
};

export default function Header({
    sidebarOpen,
    setSidebarOpen,
}: HeaderProps) {

    return (
        <header className="fixed top-0 left-0 right-0 z-50 w-full p-4 md:p-5 text-xl md:text-2xl font-bold bg-black/30 backdrop-blur-md border-b border-gray-800">
            <div className="flex items-center justify-between">
                <h1>CRM Dashboard</h1>
                <div>
                    {/* Desktop*/}
                    <div className="hidden md:flex gap-5 items-center">
                        <button className="transition" type="button" aria-label="Notifications">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5"/>
                            </svg>
                        </button>
                        <button type="button" aria-label="Profile" className="hover:text-[#00FFFF] transition">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-8">
                                <path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438A7.486 7.486 0 0 1 6.145 17.812ZM15.75 9a3.75 3.75 0 1 1-7.5 0Z" clipRule="evenodd"/>
                            </svg>
                        </button>
                    </div>
                    
                    {/* Mobile*/}
                    <button type="button" onClick={() =>setSidebarOpen( !sidebarOpen)}
                        className="flex md:hidden hover:text-[#00FFFF] transition"
                        aria-label="Open menu"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/>
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}