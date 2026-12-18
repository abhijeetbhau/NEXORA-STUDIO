"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Database, Sparkles, ShieldCheck } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  actionHref?: string;
}

export default function AdminHeader({
  title,
  subtitle,
  actionText,
  actionHref,
}: AdminHeaderProps) {
  const [sessionInfo, setSessionInfo] = useState<{
    authenticated: boolean;
    user: any;
    isSupabaseConfigured: boolean;
  } | null>(null);

  useEffect(() => {
    fetch("/api/admin/auth/session")
      .then((res) => res.json())
      .then((data) => setSessionInfo(data))
      .catch(() => {});
  }, []);

  const isSupabase = Boolean(sessionInfo?.isSupabaseConfigured);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white uppercase">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-zinc-400 font-mono mt-1">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Supabase / Local Mode Indicator */}
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono tracking-wider ${
            isSupabase
              ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-300"
              : "bg-amber-950/40 border-amber-500/30 text-amber-300"
          }`}
          title={
            isSupabase
              ? "Connected to Supabase PostgreSQL & Cloud Storage"
              : "Running on persistent local store. Add Supabase keys to .env.local to activate cloud sync."
          }
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isSupabase ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
            }`}
          />
          <span>{isSupabase ? "SUPABASE CLOUD ACTIVE" : "LOCAL STORAGE MODE"}</span>
        </div>

        {/* Action Button if provided */}
        {actionText && actionHref && (
          <Link
            href={actionHref}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-bold font-mono tracking-wider transition-all shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{actionText}</span>
          </Link>
        )}
      </div>
    </div>
  );
}
