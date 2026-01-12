"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import Link from "next/link"
import api from "@/lib/api"

export default function RegisterPage() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const registerMutation = useMutation({
        mutationFn: async () => {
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
        <div className="min-h-screen flex items-center justify-center overflow-hidden relative bg-white">

            <main className="modular-grid">
                {/* Brand / Meta Section */}
                <section className="info-unit">
                    <div>
                        <div className="brand-monogram">CREATE ACCOUNT</div>
                        <h1>Join the<br />Platform</h1>
                        <p className="sub-data" style={{ marginTop: '20px', maxWidth: '280px' }}>
                            Create your credentials to start managing your service operations.
                            <br /><br />
                            Enter your details to register as a new user.
                        </p>
                    </div>

                    <div className="status-module">
                        <div className="sub-data">
                            <span style={{ color: 'var(--accent-pneumatic)' }}>●</span> REGISTRATION: OPEN<br />
                            <span style={{ opacity: 0.5 }}>SECURE ENROLLMENT</span>
                        </div>
                    </div>
                </section>

                {/* Form Section */}
                <section className="ceramic-block login-unit">
                    <div className="joint-line"></div>

                    <form onSubmit={handleRegister}>
                        <div className="input-module">
                            <label htmlFor="username">Username</label>
                            <input
                                type="text"
                                id="username"
                                className="ceramic-input"
                                placeholder="Enter username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-module">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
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

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20px' }}>
                            <div className="text-center text-sm">
                                <span className="sub-data">Already have an account? </span>
                                <Link href="/login" className="sub-data" style={{ color: 'var(--accent-pneumatic)', cursor: 'pointer' }}>
                                    Sign In
                                </Link>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-pneumatic ceramic-active"
                            disabled={registerMutation.isPending}
                        >
                            {registerMutation.isPending ? "REGISTERING..." : "CREATE ACCOUNT"}
                        </button>
                    </form>

                    <div style={{ marginTop: '10px', fontSize: '9px', fontFamily: 'var(--font-mono)', color: '#ccd0d5', textAlign: 'center' }}>
                        NEW USER REGISTRATION PORTAL
                    </div>
                </section>
            </main>
        </div>
    )
}
