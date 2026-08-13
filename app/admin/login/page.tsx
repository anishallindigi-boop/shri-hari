'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
    });

    if (response.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const data = await response.json();
      setError(data.error || "Login failed.");
    }
  }

  return (
    <main className="min-h-screen pt-40 pb-20 bg-gray-50">
      <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-10 rounded-3xl shadow-xl space-y-6">
        <div>
          <span className="micro-label !text-hospital-primary">Admin</span>
          <h1 className="text-4xl font-black text-hospital-accent mt-3">Login</h1>
        </div>
        <input name="username" required placeholder="Username" className="w-full rounded-2xl bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-hospital-primary" />
        <input name="password" required type="password" placeholder="Password" className="w-full rounded-2xl bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-hospital-primary" />
        <button className="pill-button bg-hospital-primary text-white w-full justify-center">Login</button>
        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
        <p className="text-xs text-gray-400">Default: admin / admin123. Change with ADMIN_USERNAME and ADMIN_PASSWORD.</p>
      </form>
    </main>
  );
}
