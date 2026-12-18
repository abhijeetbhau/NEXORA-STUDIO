import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { getEnquiries } from "@/lib/enquiries-store";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getAuthenticatedAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  const enquiries = await getEnquiries();
  const unreadCount = enquiries.filter((e) => e.status === "new").length;

  return (
    <div className="min-h-screen bg-[#050507] text-white flex">
      {/* Sidebar Navigation */}
      <AdminSidebar initialUnreadCount={unreadCount} />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pt-16 lg:pt-0 p-6 sm:p-8 lg:p-10 max-w-7xl">
        {children}
      </main>
    </div>
  );
}
