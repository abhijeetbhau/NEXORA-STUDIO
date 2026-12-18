"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  PlusCircle,
  Image as ImageIcon,
  MessageSquare,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "All Projects", href: "/admin/projects", icon: FolderKanban },
  { name: "Add Project", href: "/admin/projects/new", icon: PlusCircle },
  { name: "Media Assets", href: "/admin/media", icon: ImageIcon },
  { name: "Client Enquiries", href: "/admin/enquiries", icon: MessageSquare },
];

interface AdminSidebarProps {
  initialUnreadCount?: number;
}

export default function AdminSidebar({ initialUnreadCount = 0 }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [unreadCount, setUnreadCount] = useState(initialUnreadCount);

  useEffect(() => {
    const handleUpdate = (event: Event) => {
      const custom = event as CustomEvent<{ unreadCount?: number }>;
      if (typeof custom.detail?.unreadCount === "number") {
        setUnreadCount(custom.detail.unreadCount);
      }
    };

    window.addEventListener("nexora:enquiries-updated", handleUpdate);
    return () => window.removeEventListener("nexora:enquiries-updated", handleUpdate);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/enquiries")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.unreadCount === "number") {
          setUnreadCount(data.unreadCount);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };

  const NavContent = (
    <div className="flex flex-col h-full justify-between p-6 bg-[#08080c] border-r border-white/8 text-white">
      <div className="space-y-8">
        {/* Brand Lockup */}
        <Link href="/admin" className="flex items-center gap-3 focus:outline-none">
          <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <Image
              src="/branding/nexora-monogram.webp"
              alt="NEXORA"
              width={26}
              height={26}
              className="object-contain"
            />
          </div>
          <div>
            <span className="font-extrabold tracking-[0.2em] text-white text-sm block leading-none">
              NEXORA
            </span>
            <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-semibold">
              ADMIN PANEL
            </span>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest px-3 block mb-2">
            MANAGEMENT
          </span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            const isEnquiriesItem = item.href === "/admin/enquiries";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-white text-black font-bold shadow-md shadow-white/5"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-black" : "text-zinc-400"}`} />
                  <span>{item.name}</span>
                </span>

                {isEnquiriesItem && unreadCount > 0 && (
                  <span
                    aria-label={`${unreadCount} unread enquiries`}
                    className={`min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                      isActive
                        ? "bg-rose-600 text-white"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    }`}
                  >
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-3 pt-6 border-t border-white/8">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono text-zinc-400 hover:text-white hover:bg-white/5 transition-colors border border-white/5"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
            <span>Public Site</span>
          </span>
          <span className="text-[10px] text-zinc-500">View</span>
        </Link>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-mono text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 transition-colors border border-rose-900/20"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{loggingOut ? "Signing out..." : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed left) */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 shrink-0 z-30">
        {NavContent}
      </aside>

      {/* Mobile Header Bar & Hamburger */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#08080c]/90 backdrop-blur-md border-b border-white/8 px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Image
            src="/branding/nexora-monogram.webp"
            alt="NEXORA"
            width={24}
            height={24}
            className="object-contain"
          />
          <span className="font-extrabold tracking-widest text-white text-xs">
            NEXORA // ADMIN
          </span>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-mono font-bold">
              {unreadCount} new
            </span>
          )}
        </Link>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/80 backdrop-blur-md pt-16">
          <div className="h-full max-w-xs">{NavContent}</div>
        </div>
      )}
    </>
  );
}
