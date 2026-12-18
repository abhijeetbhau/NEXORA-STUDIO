import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  subtitle?: string;
  accent?: "cyan" | "emerald" | "indigo" | "rose" | "amber" | "zinc";
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  subtitle,
  accent = "cyan",
}: StatCardProps) {
  const getAccentStyles = () => {
    switch (accent) {
      case "emerald":
        return {
          iconBg: "bg-emerald-950/40 border-emerald-500/20 text-emerald-400",
          glow: "group-hover:border-emerald-500/30",
        };
      case "indigo":
        return {
          iconBg: "bg-indigo-950/40 border-indigo-500/20 text-indigo-400",
          glow: "group-hover:border-indigo-500/30",
        };
      case "rose":
        return {
          iconBg: "bg-rose-950/40 border-rose-500/20 text-rose-400",
          glow: "group-hover:border-rose-500/30",
        };
      case "amber":
        return {
          iconBg: "bg-amber-950/40 border-amber-500/20 text-amber-400",
          glow: "group-hover:border-amber-500/30",
        };
      case "zinc":
        return {
          iconBg: "bg-zinc-900 border-zinc-700/40 text-zinc-300",
          glow: "group-hover:border-zinc-500/30",
        };
      case "cyan":
      default:
        return {
          iconBg: "bg-cyan-950/40 border-cyan-500/20 text-cyan-400",
          glow: "group-hover:border-cyan-500/30",
        };
    }
  };

  const styles = getAccentStyles();

  return (
    <div
      className={`group p-5 sm:p-6 rounded-2xl bg-[#0b0b10] border border-white/8 hover:bg-[#0e0e16] transition-all duration-300 flex flex-col justify-between ${styles.glow}`}
    >
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="text-xs font-mono font-semibold tracking-wider text-zinc-400 uppercase">
          {label}
        </span>
        <div
          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${styles.iconBg}`}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-1">
        <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {value}
        </div>
        {subtitle && (
          <p className="text-[11px] font-mono text-zinc-500 truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
