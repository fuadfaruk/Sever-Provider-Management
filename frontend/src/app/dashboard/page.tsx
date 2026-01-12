import { Users, Briefcase, Calendar, FolderCheck } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
    // Mock stats for now
    const stats = [
        { label: "Total Clients", value: "124", icon: Users, color: "var(--accent-pneumatic)", href: "/dashboard/clients" },
        { label: "Service Providers", value: "45", icon: Briefcase, color: "var(--accent-pneumatic)", href: "/dashboard/providers" },
        { label: "Active Appointments", value: "12", icon: Calendar, color: "var(--accent-pneumatic)", href: "/dashboard/appointments" },
        { label: "Completed Services", value: "892", icon: FolderCheck, color: "var(--accent-pneumatic)", href: "/dashboard/reports" },
    ]

    return (
        <div className="space-y-10">
            <header className="flex flex-col gap-2">
                <div className="brand-monogram" style={{ marginBottom: 0 }}>DASHBOARD OVERVIEW</div>
                <h1 className="text-4xl font-extrabold tracking-tight text-black" style={{ fontFamily: 'var(--font-jakarta)' }}>
                    System Dashboard
                </h1>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <Link
                            key={index}
                            href={stat.href}
                            className="ceramic-block block transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] decoration-transparent no-underline"
                            style={{ padding: '24px' }}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="brand-monogram" style={{ fontSize: '10px', marginBottom: 0 }}>
                                    {stat.label}
                                </div>
                                <Icon className="h-4 w-4" style={{ color: stat.color }} />
                            </div>
                            <div className="text-3xl font-bold text-black" style={{ fontFamily: 'var(--font-jakarta)' }}>
                                {stat.value}
                            </div>
                            <div className="sub-data" style={{ fontSize: '11px', marginTop: '8px' }}>
                                +20.1% <span style={{ opacity: 0.5 }}>SINCE LAST MONTH</span>
                            </div>
                        </Link>
                    )
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="ceramic-block col-span-4" style={{ padding: '32px' }}>
                    <div className="brand-monogram" style={{ marginBottom: '20px' }}>RECENT ACTIVITY</div>
                    <h3 className="text-xl font-bold mb-6 text-black">Operational Updates</h3>
                    <div className="sub-data">
                        System is running normally. <br />
                        No synchronization issues detected.
                    </div>
                </div>

                <div className="ceramic-block col-span-3" style={{ padding: '32px' }}>
                    <div className="brand-monogram" style={{ marginBottom: '20px' }}>UPCOMING SCHEDULE</div>
                    <h3 className="text-xl font-bold mb-6 text-black">Today's Appointments</h3>
                    <div className="sub-data">
                        No appointments scheduled for today. <br />
                        Check later for updates.
                    </div>
                </div>
            </div>
        </div>
    )
}
