"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import api from "@/lib/api"
import { AuthResponse } from "@/types"

export default function RegisterPage() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const registerMutation = useMutation({
        mutationFn: async () => {
            // In a real app we might want to let the user pick a role or default it in backend
            const response = await api.post("/auth/register", { username, password, role: "STAFF" })
            return response.data
        },
        onSuccess: () => {
            router.push("/login")
        },
        onError: (err: any) => {
            console.error(err)
            const responseData = err.response?.data;
            let errorMessage = "Registration failed. Please try again.";

            if (typeof responseData === 'string') {
                errorMessage = responseData;
            } else if (responseData && typeof responseData === 'object') {
                errorMessage = responseData.error || responseData.message || JSON.stringify(responseData);
            } else if (err.message) {
                errorMessage = err.message;
            }

            setError(errorMessage);
        },
    })

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault()
        registerMutation.mutate()
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Create an Account</CardTitle>
                    <CardDescription>Enter your details below to create your account</CardDescription>
                </CardHeader>
                <form onSubmit={handleRegister}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="username" className="text-sm font-medium leading-none">
                                Username
                            </label>
                            <Input
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Choose a username"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium leading-none">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="******"
                                required
                            />
                        </div>
                        {error && <p className="text-sm text-red-500">{error}</p>}
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-2">
                        <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
                            {registerMutation.isPending ? "Creating account..." : "Register"}
                        </Button>
                        <div className="text-center text-sm">
                            <span className="text-muted-foreground">Already have an account? </span>
                            <a href="/login" className="text-primary hover:underline">Sign In</a>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
