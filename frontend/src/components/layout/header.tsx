"use client"

import { useEffect, useState } from "react"

export function Header() {
    const [userRole, setUserRole] = useState("")

    useEffect(() => {
        setUserRole(localStorage.getItem("role") || "GUEST")
    }, [])

    return (
        <header className="h-20 border-b border-[#f1f5f9] bg-white flex items-center justify-between px-8 relative z-10">
            <div className="flex items-center gap-4">
                <div className="brand-monogram" style={{ fontSize: '10px', marginBottom: 0 }}>
                    SYSTEM_LINK // {new Date().toLocaleDateString()}
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                    <div className="text-[10px] font-bold tracking-widest text-[var(--text-mono)]">ACCESS_LEVEL</div>
                    <div className="text-sm font-extrabold text-black tracking-tight">{userRole}</div>
                </div>

                <div className="ceramic-block" style={{ padding: '8px', borderRadius: '12px' }}>
                    <div className="h-8 w-8 rounded-lg bg-[var(--accent-pneumatic)] flex items-center justify-center text-white font-black text-xs">
                        {userRole.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    )
}
