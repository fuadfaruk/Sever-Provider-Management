"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
// Lucide icons will be available once npm install finishes
import { LayoutDashboard, Users, Briefcase, Calendar, FileText, LogOut } from "lucide-react"

const sidebarItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/clients", label: "Clients", icon: Users },
    { href: "/dashboard/providers", label: "Service Providers", icon: Briefcase },
    { href: "/dashboard/appointments", label: "Appointments", icon: Calendar },
    { href: "/dashboard/reports", label: "Reports", icon: FileText },
]

export function Sidebar() {
    const pathname = usePathname()

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("role")
        window.location.href = "/login"
    }

    return (
        <div className="flex flex-col h-screen w-64 bg-slate-900 text-white border-r">
            <div className="p-6">
                <h1 className="text-xl font-bold tracking-tight">ServicePro</h1>
                <p className="text-xs text-slate-400">Management System</p>
            </div>
            <nav className="flex-1 px-4 space-y-1">
                {sidebarItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {item.label}
                        </Link>
                    )
                })}
            </nav>
            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-3 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-slate-800 rounded-md transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                </button>
            </div>
        </div>
    )
}
