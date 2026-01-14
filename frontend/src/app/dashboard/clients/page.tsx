"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Trash2, Edit } from "lucide-react"
import api from "@/lib/api"
import { Client } from "@/types"

import { ClientDialog } from "./client-dialog"

export default function ClientsPage() {
    const queryClient = useQueryClient()
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState("")

    const { data: clients, isLoading } = useQuery({
        queryKey: ["clients"],
        queryFn: async () => {
            const res = await api.get<Client[]>("/clients")
            return res.data
        },
    })

    const addClientMutation = useMutation({
        mutationFn: async (newClient: Partial<Client>) => {
            const res = await api.post<Client>("/clients", newClient)
            return res.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["clients"] })
            setIsDialogOpen(false)
        },
    })

    const deleteClientMutation = useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/clients/${id}`)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["clients"] })
        },
    })

    // Filter clients
    const filteredClients = clients?.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Clients</h1>
                <Button onClick={() => setIsDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Client
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <Input
                        placeholder="Search clients..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Client List</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
                                <tr>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Contact</th>
                                    <th className="px-4 py-3">Address</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {isLoading ? (
                                    <tr><td colSpan={5} className="p-4 text-center">Loading...</td></tr>
                                ) : filteredClients?.length === 0 ? (
                                    <tr><td colSpan={5} className="p-4 text-center text-slate-500">No clients found</td></tr>
                                ) : (
                                    filteredClients?.map((client) => (
                                        <tr key={client.id} className="hover:bg-slate-50/50">
                                            <td className="px-4 py-3 font-medium">{client.name}</td>
                                            <td className="px-4 py-3">{client.contactInfo}</td>
                                            <td className="px-4 py-3">{client.address}</td>
                                            <td className="px-4 py-3">
                                                <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${client.status === 'ACTIVE'
                                                    ? 'bg-green-50 text-green-700 ring-green-600/20'
                                                    : 'bg-slate-50 text-slate-600 ring-slate-500/10'
                                                    }`}>
                                                    {client.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-right space-x-2">
                                                <Button variant="ghost" size="sm"><Edit className="h-4 w-4 text-slate-500" /></Button>
                                                <Button variant="ghost" size="sm" onClick={() => deleteClientMutation.mutate(client.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <ClientDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={(client) => addClientMutation.mutate(client)}
                isLoading={addClientMutation.isPending}
            />
        </div>
    )
}
