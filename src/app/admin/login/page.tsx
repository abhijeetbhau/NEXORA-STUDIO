"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSupabase, setIsSupabase] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth/session")
      .then((res) => res.json())
      .then((data) => {
        setIsSupabase(Boolean(data.isSupabaseConfigured));
        if (data.authenticated) {
          router.replace("/admin");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please provide both email and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Authentication failed. Check your credentials.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during login.");
      setLoading(false);
    }
  };

  const handleUseDefault = () => {
    setEmail("admin@nexorastudio.com");
    setPassword("nexora2026");
  };

  return (
    <div className="min-h-screen bg-[#060608] flex flex-col justify-between p-6 sm:p-10 text-white relative overflow-hidden select-none">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Bar */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO PUBLIC PORTFOLIO</span>
        </Link>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>SSL ENCRYPTED</span>
        </div>
      </div>

      {/* Center Login Box */}
      <div className="max-w-md w-full mx-auto my-auto py-10 z-10">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0c0c12] border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.9)] space-y-8">
          {/* Brand header */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg">
              <Image
                src="/branding/nexora-monogram.webp"
                alt="NEXORA STUDIO"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-[0.2em] text-white">
                NEXORA STUDIO
              </h1>
              <p className="text-xs font-mono text-cyan-400 tracking-widest uppercase mt-1">
                PRIVATE MANAGEMENT CONSOLE
              </p>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-start gap-3 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@nexorastudio.com"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#121218] border border-white/10 text-sm font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#121218] border border-white/10 text-sm font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-[#121218] border-white/20 text-cyan-400 focus:ring-0 cursor-pointer"
                />
                <span>Remember session</span>
              </label>

              {!isSupabase && (
                <button
                  type="button"
                  onClick={handleUseDefault}
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  Fill Default Admin
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold font-mono tracking-widest transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group/btn disabled:opacity-50 cursor-pointer"
            >
              <span>{loading ? "AUTHENTICATING..." : "SIGN IN TO DASHBOARD"}</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          </form>

          {/* Mode Info Notice */}
          <div className="pt-4 border-t border-white/8 text-[11px] font-mono text-zinc-500 text-center space-y-1">
            <span className="block text-zinc-400">
              {isSupabase ? "Cloud Authentication: Supabase Auth Active" : "Local Development Mode Active"}
            </span>
            <span className="block text-zinc-600">
              {isSupabase
                ? "Sign in with your registered admin account."
                : "Default credentials: admin@nexorastudio.com / nexora2026"}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl w-full mx-auto text-center text-xs font-mono text-zinc-600 z-10">
        NEXORA STUDIO © 2026 • PRIVATE PORTAL • ALL ACTIONS LOGGED
      </div>
    </div>
  );
}
