"use client"

import { useEffect, useState } from "react"

export function Header() {
    const [userRole, setUserRole] = useState("")

    useEffect(() => {
        setUserRole(localStorage.getItem("role") || "GUEST")
    }, [])

    return (
        <header className="h-16 border-b bg-white flex items-center justify-between px-6">
            <h2 className="text-lg font-semibold text-slate-800">Overview</h2>
            <div className="flex items-center gap-4">
                <div className="text-sm text-slate-500">
                    Logged in as <span className="font-medium text-slate-900">{userRole}</span>
                </div>
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                    {userRole.charAt(0)}
                </div>
            </div>
        </header>
    )
}
