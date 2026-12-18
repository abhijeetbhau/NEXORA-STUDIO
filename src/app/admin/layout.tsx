import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | NEXORA STUDIO",
  description: "Private management dashboard for NEXORA STUDIO projects, media, and client enquiries.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-[#050507] text-white">{children}</div>;
}
