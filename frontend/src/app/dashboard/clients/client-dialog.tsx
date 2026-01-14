"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Client } from "@/types"

interface ClientDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (client: Partial<Client>) => void
    isLoading?: boolean
}

export function ClientDialog({ open, onOpenChange, onSubmit, isLoading }: ClientDialogProps) {
    const [name, setName] = useState("")
    const [contactInfo, setContactInfo] = useState("")
    const [address, setAddress] = useState("")
    const [status, setStatus] = useState<"ACTIVE" | "INACTIVE">("ACTIVE")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSubmit({
            name,
            contactInfo,
            address,
            status
        })
        // Reset form? Or wait for success?
        // simple reset for now
        setName("")
        setContactInfo("")
        setAddress("")
        setStatus("ACTIVE")
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-white text-slate-900 border-none shadow-xl">
                <DialogHeader>
                    <DialogTitle>Add New Client</DialogTitle>
                    <DialogDescription>
                        Enter the details of the new client here. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="col-span-3 border-slate-200 focus-visible:ring-offset-0 focus-visible:ring-black"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="contact" className="text-right">
                                Contact
                            </Label>
                            <Input
                                id="contact"
                                value={contactInfo}
                                onChange={(e) => setContactInfo(e.target.value)}
                                className="col-span-3 border-slate-200 focus-visible:ring-offset-0 focus-visible:ring-black"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="address" className="text-right">
                                Address
                            </Label>
                            <Input
                                id="address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="col-span-3 border-slate-200 focus-visible:ring-offset-0 focus-visible:ring-black"
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="status" className="text-right">
                                Status
                            </Label>
                            <Select value={status} onValueChange={(value: "ACTIVE" | "INACTIVE") => setStatus(value)}>
                                <SelectTrigger className="col-span-3 border-slate-200">
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border-slate-200">
                                    <SelectItem value="ACTIVE">Active</SelectItem>
                                    <SelectItem value="INACTIVE">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isLoading} className="bg-black text-white hover:bg-slate-800">
                            {isLoading ? "Saving..." : "Save changes"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
