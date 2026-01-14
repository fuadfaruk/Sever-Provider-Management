"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Trash2, Edit } from "lucide-react"
import api from "@/lib/api"
import { ServiceProvider } from "@/types"
import { ProviderDialog } from "./provider-dialog"

export default function ProvidersPage() {
    const queryClient = useQueryClient()
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState("")

    const { data: providers, isLoading } = useQuery({
        queryKey: ["providers"],
        queryFn: async () => {
            const res = await api.get<ServiceProvider[]>("/providers")
            return res.data
        },
    })

    const addProviderMutation = useMutation({
        mutationFn: async (newProvider: Partial<ServiceProvider>) => {
            const res = await api.post<ServiceProvider>("/providers", newProvider)
            return res.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["providers"] })
            setIsDialogOpen(false)
        },
    })

    const deleteProviderMutation = useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/providers/${id}`)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["providers"] })
        },
    })

    // Filter providers
    const filteredProviders = providers?.filter(provider =>
        provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Service Providers</h1>
                <Button onClick={() => setIsDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Provider
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <Input
                        placeholder="Search providers..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Provider List</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium border-b">
                                <tr>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Specialization</th>
                                    <th className="px-4 py-3">Contact</th>
                                    <th className="px-4 py-3">Availability</th>
                                    <th className="px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {isLoading ? (
                                    <tr><td colSpan={5} className="p-4 text-center">Loading...</td></tr>
                                ) : filteredProviders?.length === 0 ? (
                                    <tr><td colSpan={5} className="p-4 text-center text-slate-500">No providers found</td></tr>
                                ) : (
                                    filteredProviders?.map((provider) => (
                                        <tr key={provider.id} className="hover:bg-slate-50/50">
                                            <td className="px-4 py-3 font-medium">{provider.name}</td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                                    {provider.specialization}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">{provider.contactInfo}</td>
                                            <td className="px-4 py-3 text-slate-500">{provider.availability}</td>
                                            <td className="px-4 py-3 text-right space-x-2">
                                                <Button variant="ghost" size="sm"><Edit className="h-4 w-4 text-slate-500" /></Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => deleteProviderMutation.mutate(provider.id)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <ProviderDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSubmit={(provider) => addProviderMutation.mutate(provider)}
                isLoading={addProviderMutation.isPending}
            />
        </div>
    )
}
