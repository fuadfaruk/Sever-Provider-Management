import { Users, Briefcase, Calendar, FolderCheck } from "lucide-react"

export default function DashboardPage() {
    // Mock stats for now
    const stats = [
        { label: "Total Clients", value: "124", icon: Users, color: "var(--accent-pneumatic)" },
        { label: "Service Providers", value: "45", icon: Briefcase, color: "var(--accent-pneumatic)" },
        { label: "Active Appointments", value: "12", icon: Calendar, color: "var(--accent-pneumatic)" },
        { label: "Completed Services", value: "892", icon: FolderCheck, color: "var(--accent-pneumatic)" },
    ]

    return (
        <div className="space-y-10">
            <header className="flex flex-col gap-2">
                <div className="brand-monogram" style={{ marginBottom: 0 }}>DASHBOARD // OVERVIEW</div>
                <h1 className="text-4xl font-extrabold tracking-tight text-black" style={{ fontFamily: 'var(--font-jakarta)' }}>
                    System Status
                </h1>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div key={index} className="ceramic-block" style={{ padding: '24px' }}>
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
                                +20.1% <span style={{ opacity: 0.5 }}>FROM LAST CYCLE</span>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="ceramic-block col-span-4" style={{ padding: '32px' }}>
                    <div className="brand-monogram" style={{ marginBottom: '20px' }}>ACTIVITY // RECENT</div>
                    <h3 className="text-xl font-bold mb-6 text-black">Operational Logs</h3>
                    <div className="sub-data">
                        NO RECENT ANOMALIES DETECTED. <br />
                        FUNCTIONALITY DEPLOYMENT IN PROGRESS...
                    </div>
                </div>

                <div className="ceramic-block col-span-3" style={{ padding: '32px' }}>
                    <div className="brand-monogram" style={{ marginBottom: '20px' }}>SCHEDULE // UPCOMING</div>
                    <h3 className="text-xl font-bold mb-6 text-black">Scheduled Syncs</h3>
                    <div className="sub-data">
                        WAITING FOR DOWNLINK... <br />
                        NO APPOINTMENTS PENDING FOR THIS NODE.
                    </div>
                </div>
            </div>
        </div>
    )
}
