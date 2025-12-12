"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { users } from "../../data/users";

export default function AuthPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const user = users.find((u) => u.email === email && u.password === password);

        if (user) {
            // Simulate setting a session
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("userRole", user.role);

            // Redirect to dashboard
            router.push("/crm/dashboard");
        } else {
            setError("Invalid email or password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">Welcome Back</h1>
                    <p className="text-slate-500">Please sign in to your account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                            placeholder="user@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <div className="pt-2">
                        <button
                            type="submit"
                            className="w-full py-3 px-4 bg-[#2C30E8] hover:bg-[#2023b8] text-white font-semibold rounded-xl transition-colors shadow-md hover:shadow-lg active:scale-95 duration-200"
                        >
                            Sign In
                        </button>
                    </div>

                    <div className="text-center mt-6">
                        <p className="text-slate-400 text-sm">
                            Use <span className="text-slate-600 font-mono">user@example.com</span> / <span className="text-slate-600 font-mono">password123</span>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
