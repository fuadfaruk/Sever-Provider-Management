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
                        <div className="brand-monogram">Pneumatic.Core // 01</div>
                        <h1>Architectural<br />Access</h1>
                        <p className="sub-data" style={{ marginTop: '20px', maxWidth: '280px' }}>
                            Secure modular uplink for ceramic-based neural interfaces.
                            <br /><br />
                            LATENCY: 0.002ms<br />
                            ENCRYPTION: RSA-8192_GEN
                        </p>
                    </div>

                    <div className="status-module">
                        <div className="sub-data">
                            <span style={{ color: 'var(--accent-pneumatic)' }}>●</span> SYSTEM_STATE: NOMINAL<br />
                            <span style={{ opacity: 0.5 }}>LOCATION: CLUSTER_09</span>
                        </div>
                    </div>
                </section>

                {/* Form Section */}
                <section className="ceramic-block login-unit">
                    <div className="joint-line"></div>

                    <form onSubmit={handleSubmit}>
                        <div className="input-module">
                            <label htmlFor="identity">Entity Identity</label>
                            <input
                                type="text"
                                id="identity"
                                className="ceramic-input"
                                placeholder="A_001_X"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-module">
                            <label htmlFor="key">Access Cipher</label>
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
                            <span className="sub-data" style={{ cursor: 'pointer' }}>Lost Cipher?</span>
                            <Link href="/register" className="sub-data" style={{ cursor: 'pointer', color: 'var(--accent-pneumatic)' }}>
                                Register Unit
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="btn-pneumatic"
                            id="submitBtn"
                            disabled={loginMutation.isPending}
                        >
                            {loginMutation.isPending ? "PRESSURIZING..." : "INITIATE SEQUENCE"}
                        </button>
                    </form>

                    <div style={{ marginTop: '10px', fontSize: '9px', fontFamily: 'var(--font-mono)', color: '#ccd0d5', textAlign: 'center' }}>
                        PROTECTED BY BIOMETRIC-HEURISTIC LAYER 4
                    </div>
                </section>
            </main>
        </div>
    )
}
