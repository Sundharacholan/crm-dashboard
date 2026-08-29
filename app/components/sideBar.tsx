"use client";

type SlidebarProps = {
    active: string;
    setActive: (value: string) => void;
    sidebarOpen: boolean;
    setSidebarOpen: (value: boolean) => void;
};

export default function Sidebar({
    active,
    setActive,
    sidebarOpen,
    setSidebarOpen,
}: SlidebarProps) {

    const menus = ["Dashboard", "Customers", "Settings",];

    return (
        <>
            {sidebarOpen && (
                <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 md:hidden" />
            )}
            <aside className={`fixed top-[61.4px] md:top-[73px] left-0 z-50 h-[calc(100vh-61.5px)] md:h-[calc(100vh-73px)] w-64 bg-[#071127] border-r border-gray-800 transition-transform duration-300
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0 md:w-60`}
            >
                <nav className="flex flex-col gap-3 py-8 font-medium">

                    {menus.map((data, i) => (
                        <button
                            key={i}
                            onClick={() => { setActive(data); setSidebarOpen(false); }}
                            className={`mx-4 px-4 py-3 rounded-lg text-left transition
                                    ${active === data ? "bg-white/5 border-l-4 border-l-[#00FFFF]" : "hover:bg-white/5"}
                                `}
                        >
                            {data}
                        </button>
                    ))}
                </nav>
            </aside>
        </>
    );
}
