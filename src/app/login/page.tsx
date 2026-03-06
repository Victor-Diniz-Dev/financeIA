"use client";

import { signIn } from "next-auth/react";

export default function Login() {
    return (
        <div className="h-screen flex items-center justify-center">
            <div className="text-center space-y-6">
                <h1 className="text-3xl font-bold">FinanceIA</h1>

                <button
                    onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                    className="bg-black text-white px-6 py-3 rounded-xl"
                >
                    Entrar com Google
                </button>
            </div>
        </div>
    );
}