"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Calendar as CalendarIcon, Clock, CheckCircle, XCircle } from "lucide-react"
import api from "@/lib/api"
import { Appointment } from "@/types"

export default function AppointmentsPage() {
    const [searchTerm, setSearchTerm] = useState("")

    const { data: appointments, isLoading } = useQuery({
        queryKey: ["appointments"],
        queryFn: async () => {
            try {
                const res = await api.get<Appointment[]>("/appointments")
                return res.data
            } catch (e) {
                // Mock data
                return [
                    {
                        id: 1,
                        clientId: 1,
                        providerId: 1,
                        clientName: "Acme Corp",
                        providerName: "Alice Smith",
                        appointmentDate: "2023-10-25T10:00:00",
                        status: "CONFIRMED",
                        notes: "Routine maintenance"
                    },
                    {
                        id: 2,
                        clientId: 2,
                        providerId: 2,
                        clientName: "Globex",
                        providerName: "Bob Jones",
                        appointmentDate: "2023-10-26T14:00:00",
                        status: "PENDING",
                        notes: "Electrical checkup"
                    },
                ] as Appointment[]
            }
        },
    })

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'CONFIRMED': return 'bg-blue-50 text-blue-700 ring-blue-700/10'
            case 'COMPLETED': return 'bg-green-50 text-green-700 ring-green-600/20'
            case 'CANCELLED': return 'bg-red-50 text-red-700 ring-red-600/10'
            default: return 'bg-yellow-50 text-yellow-800 ring-yellow-600/20'
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'CONFIRMED': return <CheckCircle className="w-3 h-3 mr-1" />
            case 'COMPLETED': return <CheckCircle className="w-3 h-3 mr-1" />
            case 'CANCELLED': return <XCircle className="w-3 h-3 mr-1" />
            default: return <Clock className="w-3 h-3 mr-1" />
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Appointments</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    New Appointment
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
                                <tr>
                                    <th className="px-4 py-3">Client</th>
                                    <th className="px-4 py-3">Provider</th>
                                    <th className="px-4 py-3">Date & Time</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Notes</th>
                                    <th className="px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {isLoading ? (
                                    <tr><td colSpan={6} className="p-4 text-center">Loading...</td></tr>
                                ) : appointments?.length === 0 ? (
                                    <tr><td colSpan={6} className="p-4 text-center text-slate-500">No appointments found</td></tr>
                                ) : (
                                    appointments?.map((appt) => (
                                        <tr key={appt.id} className="hover:bg-slate-50/50">
                                            <td className="px-4 py-3 font-medium">{appt.clientName || `Client #${appt.clientId}`}</td>
                                            <td className="px-4 py-3">{appt.providerName || `Provider #${appt.providerId}`}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <CalendarIcon className="w-4 h-4 text-slate-400" />
                                                    {new Date(appt.appointmentDate).toLocaleDateString()}
                                                    <span className="text-slate-400">|</span>
                                                    {new Date(appt.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getStatusColor(appt.status)}`}>
                                                    {getStatusIcon(appt.status)}
                                                    {appt.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500 max-w-xs truncate">{appt.notes || "-"}</td>
                                            <td className="px-4 py-3 text-right">
                                                <Button variant="ghost" size="sm">Details</Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
