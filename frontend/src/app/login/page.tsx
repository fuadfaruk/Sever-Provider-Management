"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import api from "@/lib/api"
import { AuthResponse } from "@/types"

export default function LoginPage() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const loginMutation = useMutation({
        mutationFn: async () => {
            // For now, hitting a mock endpoint or the real one if ready
            // Reverting to direct axios call since we defined the interceptor in api.ts
            // Adjust endpoint based on backend UserController
            const response = await api.post<AuthResponse>("/auth/login", { username, password })
            return response.data
        },
        onSuccess: (data) => {
            localStorage.setItem("token", data.token)
            localStorage.setItem("role", data.role)
            router.push("/dashboard")
        },
        onError: (err: any) => {
            console.error(err)
            setError("Invalid credentials. Please try again.")
        },
    })

    // Temporary mock handle for demo if backend isn't 100% ready/connected yet
    const handleMockLogin = (e: React.FormEvent) => {
        e.preventDefault()
        if (username === "admin" && password === "admin") {
            localStorage.setItem("token", "mock-token-admin")
            localStorage.setItem("role", "ADMIN")
            router.push("/dashboard")
        } else if (username === "staff" && password === "staff") {
            localStorage.setItem("token", "mock-token-staff")
            localStorage.setItem("role", "STAFF")
            router.push("/dashboard")
        } else {
            // Try real login if mock fails or strictly use real login
            // loginMutation.mutate()
            setError("Invalid mock credentials (try admin/admin)")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Welcome Back</CardTitle>
                    <CardDescription>Sign in to your account to continue</CardDescription>
                </CardHeader>
                <form onSubmit={handleMockLogin}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="username" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Username
                            </label>
                            <Input
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {error && <p className="text-sm text-red-500">{error}</p>}
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                            {loginMutation.isPending ? "Signing in..." : "Sign In"}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
