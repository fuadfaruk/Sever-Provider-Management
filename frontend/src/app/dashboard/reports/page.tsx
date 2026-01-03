"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"
import api from "@/lib/api"

export default function ReportsPage() {

    const handleDownload = async (reportType: string) => {
        try {
            // In a real app, use Blob to download file
            const res = await api.get(`/reports/${reportType}`, { responseType: 'blob' })
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${reportType}.pdf`);
            document.body.appendChild(link);
            link.click();
        } catch (e) {
            console.error("Failed to download report", e)
            alert("Failed to download report (Backend might be offline)")
        }
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Reports</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-blue-600" />
                            Appointments Report
                        </CardTitle>
                        <CardDescription>
                            Generate a PDF report of all scheduled and completed appointments.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={() => handleDownload('appointments/pdf')} className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Download PDF
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-purple-600" />
                            Service Logs
                        </CardTitle>
                        <CardDescription>
                            Export detailed service logs for compliance and auditing.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="outline" className="w-full" disabled>
                            Coming Soon
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-green-600" />
                            Client Activity
                        </CardTitle>
                        <CardDescription>
                            Summary of client interactions and active services.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button variant="outline" className="w-full" disabled>
                            Coming Soon
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
