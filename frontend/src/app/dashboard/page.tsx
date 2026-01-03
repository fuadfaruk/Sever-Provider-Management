import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, Calendar, FolderCheck } from "lucide-react"

export default function DashboardPage() {
    // Mock stats for now
    const stats = [
        { label: "Total Clients", value: "124", icon: Users, color: "text-blue-600" },
        { label: "Service Providers", value: "45", icon: Briefcase, color: "text-purple-600" },
        { label: "Active Appointments", value: "12", icon: Calendar, color: "text-orange-600" },
        { label: "Completed Services", value: "892", icon: FolderCheck, color: "text-green-600" },
    ]

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <Card key={index}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.label}
                                </CardTitle>
                                <Icon className={`h-4 w-4 ${stat.color}`} />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground">
                                    +20.1% from last month
                                </p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm text-slate-500">
                            Functionality coming soon...
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Upcoming Appointments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm text-slate-500">
                            Functionality coming soon...
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
