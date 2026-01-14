"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ServiceProvider } from "@/types"

interface ProviderDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (provider: Partial<ServiceProvider>) => void
    isLoading?: boolean
}

export function ProviderDialog({ open, onOpenChange, onSubmit, isLoading }: ProviderDialogProps) {
    const [name, setName] = useState("")
    const [specialization, setSpecialization] = useState("")
    const [contactInfo, setContactInfo] = useState("")
    const [availability, setAvailability] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSubmit({
            name,
            specialization,
            contactInfo,
            availability
        })
        setName("")
        setSpecialization("")
        setContactInfo("")
        setAvailability("")
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] bg-white text-slate-900 border-none shadow-xl">
                <DialogHeader>
                    <DialogTitle>Add New Provider</DialogTitle>
                    <DialogDescription>
                        Enter the details of the new service provider here. Click save when you're done.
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
                            <Label htmlFor="specialization" className="text-right">
                                Specialization
                            </Label>
                            <Input
                                id="specialization"
                                value={specialization}
                                onChange={(e) => setSpecialization(e.target.value)}
                                className="col-span-3 border-slate-200 focus-visible:ring-offset-0 focus-visible:ring-black"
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
                            <Label htmlFor="availability" className="text-right">
                                Availability
                            </Label>
                            <Input
                                id="availability"
                                value={availability}
                                onChange={(e) => setAvailability(e.target.value)}
                                className="col-span-3 border-slate-200 focus-visible:ring-offset-0 focus-visible:ring-black"
                            />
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
