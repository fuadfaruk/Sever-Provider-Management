"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Users, Briefcase, Calendar, FileText, LogOut } from "lucide-react"

const sidebarItems = [
    { href: "/dashboard", label: "DASHBOARD", icon: LayoutDashboard, code: "01" },
    { href: "/dashboard/clients", label: "CLIENTS", icon: Users, code: "02" },
    { href: "/dashboard/providers", label: "PROVIDERS", icon: Briefcase, code: "03" },
    { href: "/dashboard/appointments", label: "SCHEDULE", icon: Calendar, code: "04" },
    { href: "/dashboard/reports", label: "REPORTS", icon: FileText, code: "05" },
]

export function Sidebar() {
    const pathname = usePathname()

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("role")
        window.location.href = "/login"
    }

    return (
        <div className="flex flex-col h-screen w-72 bg-white border-r border-[#e2e8f0] relative z-20">
            <div className="p-8 pb-10">
                <div className="brand-monogram">ServicePro // CORE</div>
                <h1 className="text-xl font-extrabold tracking-tight text-black mt-2" style={{ fontFamily: 'var(--font-jakarta)' }}>
                    PNEUMATIC_MGMT
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {sidebarItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300",
                                isActive
                                    ? "bg-white shadow-[4px_4px_10px_var(--ceramic-shadow)] border border-white"
                                    : "hover:bg-[#f8fafc] text-[var(--text-mono)]"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <Icon className={cn(
                                    "w-4 h-4 transition-colors",
                                    isActive ? "text-[var(--accent-pneumatic)]" : "text-[var(--text-mono)] group-hover:text-black"
                                )} />
                                <span className={cn(
                                    "text-xs font-bold tracking-widest",
                                    isActive ? "text-black" : "group-hover:text-black"
                                )}>
                                    {item.label}
                                </span>
                            </div>
                            <span className="text-[10px] font-mono opacity-20 group-hover:opacity-40">{item.code}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-6 mt-auto border-t border-[#f1f5f9]">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center justify-between px-4 py-3 text-xs font-bold tracking-widest text-[#ef4444] hover:bg-[#fff1f1] rounded-2xl transition-all duration-300"
                >
                    <div className="flex items-center gap-3">
                        <LogOut className="w-4 h-4" />
                        <span>TERMINATE_SESSION</span>
                    </div>
                </button>
            </div>
        </div>
    )
}
