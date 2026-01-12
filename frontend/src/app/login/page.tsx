"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import Link from "next/link"
import api from "@/lib/api"
import { AuthResponse } from "@/types"

export default function LoginPage() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const loginMutation = useMutation({
        mutationFn: async () => {
            const response = await api.post<AuthResponse>("/auth/login", { username, password })
            return response.data
        },
        onSuccess: (data) => {
            localStorage.setItem("token", data.token)
            localStorage.setItem("role", data.role)
            localStorage.setItem("username", username)
            router.push("/dashboard")
        },
        onError: (err: any) => {
            console.error(err)
            setError("Invalid credentials. Please try again.")
        },
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        loginMutation.mutate();
    }

    return (
        <div className="min-h-screen flex items-center justify-center overflow-hidden relative bg-white">

            <main className="modular-grid">
                {/* Brand / Meta Section */}
                <section className="info-unit">
                    <div>
                        <div className="brand-monogram">SECURE ACCESS</div>
                        <h1>User<br />Login</h1>
                        <p className="sub-data" style={{ marginTop: '20px', maxWidth: '280px' }}>
                            Access your dashboard to manage clients, providers, and appointments.
                            <br /><br />
                            Enter your credentials to continue.
                        </p>
                    </div>

                    <div className="status-module">
                        <div className="sub-data">
                            <span style={{ color: 'var(--accent-pneumatic)' }}>●</span> SYSTEM STATUS: ONLINE<br />
                            <span style={{ opacity: 0.5 }}>AUTHORIZATION REQUIRED</span>
                        </div>
                    </div>
                </section>

                {/* Form Section */}
                <section className="ceramic-block login-unit">
                    <div className="joint-line"></div>

                    <form onSubmit={handleSubmit}>
                        <div className="input-module">
                            <label htmlFor="identity">Username</label>
                            <input
                                type="text"
                                id="identity"
                                className="ceramic-input"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-module">
                            <label htmlFor="key">Password</label>
                            <input
                                type="password"
                                id="key"
                                className="ceramic-input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <div className="sub-data" style={{ color: 'var(--destructive)', marginTop: '10px' }}>
                                [ERROR] {error}
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 10px', marginTop: '10px' }}>
                            <span className="sub-data" style={{ cursor: 'pointer' }}>Forgot password?</span>
                            <Link href="/register" className="sub-data" style={{ cursor: 'pointer', color: 'var(--accent-pneumatic)' }}>
                                Create Account
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="btn-pneumatic ceramic-active"
                            id="submitBtn"
                            disabled={loginMutation.isPending}
                        >
                            {loginMutation.isPending ? "SIGNING IN..." : "SIGN IN"}
                        </button>
                    </form>

                    <div style={{ marginTop: '10px', fontSize: '9px', fontFamily: 'var(--font-mono)', color: '#ccd0d5', textAlign: 'center' }}>
                        SECURE ENCRYPTED AUTHENTICATION
                    </div>
                </section>
            </main>
        </div>
    )
}
