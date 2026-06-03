"use client";

import { useState, useEffect } from "react";

export default function AdminAuth({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const authStatus = sessionStorage.getItem("cortazzo_admin_auth");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "cortazzo2026") {
      setIsAuthenticated(true);
      sessionStorage.setItem("cortazzo_admin_auth", "true");
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!mounted) return null; // Evitar hydration mismatch

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-md bg-surface p-8 border border-white/5 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-serif text-white tracking-widest uppercase">Cortazzo</h1>
            <p className="text-secondary text-sm tracking-[0.2em] mt-1 font-sans">Admin Panel</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-text-secondary text-xs uppercase tracking-widest mb-2">
                Senha de Acesso
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-primary border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-secondary transition-colors"
                placeholder="••••••••"
              />
              {error && <p className="text-secondary text-xs mt-2">Senha incorreta.</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-secondary text-white px-6 py-3 text-sm uppercase tracking-widest font-medium hover:bg-secondary/80 transition-colors"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
