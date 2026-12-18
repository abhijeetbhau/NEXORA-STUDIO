"use client";

import { useState, useEffect } from "react";
import {
  MessageSquare,
  Search,
  Filter,
  RefreshCw,
  Phone,
  Mail,
  Building,
  Calendar,
  CheckCircle,
  Clock,
  Archive,
  Trash2,
  ExternalLink,
  MessageCircle,
  AlertCircle
} from "lucide-react";
import type { ClientEnquiry, EnquiryStatus } from "@/lib/enquiries-store";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<ClientEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Search
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Selected enquiry modal / detail view
  const [selectedEnquiry, setSelectedEnquiry] = useState<ClientEnquiry | null>(null);

  // Status updating state
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Delete modal
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchEnquiries = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiries");
      if (!res.ok) throw new Error("Failed to load enquiries");
      const data = await res.json();
      setEnquiries(data.enquiries || []);
    } catch (err: any) {
      setError(err.message || "Error fetching enquiries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleStatusChange = async (id: string, newStatus: EnquiryStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update status");
      }

      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );

      if (selectedEnquiry && selectedEnquiry.id === id) {
        setSelectedEnquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    } catch (err: any) {
      alert(err.message || "Status update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete enquiry");

      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      setDeletingId(null);
    } catch (err: any) {
      alert(err.message || "Failed to delete enquiry");
    }
  };

  // WhatsApp helper
  const getWhatsAppLink = (enquiry: ClientEnquiry) => {
    const cleanPhone = enquiry.phone.replace(/[^0-9]/g, "");
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const msg = encodeURIComponent(
      `Hello ${enquiry.name}, thank you for reaching out to NEXORA STUDIO regarding your ${enquiry.service} project. We reviewed your enquiry and would love to discuss the details.`
    );
    return `https://wa.me/${formattedPhone}?text=${msg}`;
  };

  // Filter enquiries
  const filtered = enquiries.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchEmail = item.email.toLowerCase().includes(q);
      const matchPhone = item.phone.toLowerCase().includes(q);
      const matchService = item.service.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchPhone && !matchService && !matchDesc) {
        return false;
      }
    }
    return true;
  });

  const getStatusBadge = (status: EnquiryStatus) => {
    switch (status) {
      case "new":
        return <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-xs font-semibold text-blue-400">New</span>;
      case "read":
        return <span className="rounded-md border border-neutral-500/30 bg-neutral-500/10 px-2 py-0.5 text-xs font-semibold text-neutral-300">Read</span>;
      case "in_progress":
        return <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-400">In Progress</span>;
      case "converted":
        return <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400">Converted</span>;
      case "archived":
        return <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-semibold text-neutral-500">Archived</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Client Enquiries
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            View customer enquiries received from the NEXORA STUDIO website contact form.
          </p>
        </div>

        <button
          onClick={fetchEnquiries}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors w-fit"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-[#0a0a0a] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search by customer name, email, phone, or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#121212] pl-10 pr-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-white/30 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {["all", "new", "in_progress", "converted", "archived"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                statusFilter === st
                  ? "bg-white text-black font-semibold"
                  : "bg-white/5 text-neutral-400 hover:text-white"
              }`}
            >
              {st === "all" ? "All" : st.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 rounded-2xl bg-neutral-900 animate-pulse border border-white/5" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0c0c0c] p-12 text-center">
          <MessageSquare className="mx-auto h-12 w-12 text-neutral-600 mb-3" />
          <h3 className="text-base font-semibold text-white">No enquiries found</h3>
          <p className="mt-1 text-sm text-neutral-400">
            {search || statusFilter !== "all"
              ? "No enquiries match your search criteria."
              : "Client submissions through the contact form will appear here in real time."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((enquiry) => (
            <div
              key={enquiry.id}
              className={`group rounded-2xl border transition-all ${
                enquiry.status === "new"
                  ? "border-blue-500/30 bg-[#0c0e14]"
                  : "border-white/10 bg-[#0c0c0c] hover:border-white/20"
              } p-5`}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                {/* Left: Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-bold text-white">{enquiry.name}</h3>
                    {enquiry.company && (
                      <span className="flex items-center gap-1 text-xs text-neutral-400">
                        <Building className="h-3 w-3" />
                        {enquiry.company}
                      </span>
                    )}
                    {getStatusBadge(enquiry.status)}
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-neutral-300">
                      {enquiry.service}
                    </span>
                    {enquiry.budget && (
                      <span className="text-[11px] text-neutral-400">
                        Budget: <strong className="text-neutral-200">{enquiry.budget}</strong>
                      </span>
                    )}
                  </div>

                  {/* Project description snippet */}
                  <p className="text-sm text-neutral-300 line-clamp-3 bg-black/40 rounded-xl p-3 border border-white/5 font-mono leading-relaxed">
                    {enquiry.description}
                  </p>

                  {/* Contact details row */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 pt-1">
                    <a
                      href={`mailto:${enquiry.email}`}
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 text-neutral-500" />
                      {enquiry.email}
                    </a>
                    <a
                      href={`tel:${enquiry.phone}`}
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-neutral-500" />
                      {enquiry.phone}
                    </a>
                    <span className="flex items-center gap-1.5 text-neutral-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(enquiry.createdAt).toLocaleString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                {/* Right: Quick actions & Status controller */}
                <div className="flex flex-row lg:flex-col items-end justify-between gap-3 border-t lg:border-t-0 border-white/10 pt-3 lg:pt-0">
                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-500">Status:</span>
                    <select
                      value={enquiry.status}
                      disabled={updatingId === enquiry.id}
                      onChange={(e) => handleStatusChange(enquiry.id, e.target.value as EnquiryStatus)}
                      className="rounded-lg border border-white/10 bg-[#161616] px-2.5 py-1.5 text-xs font-medium text-white focus:outline-none focus:border-white/30"
                    >
                      <option value="new">New</option>
                      <option value="read">Read</option>
                      <option value="in_progress">In Progress</option>
                      <option value="converted">Converted</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  {/* Contact Links */}
                  <div className="flex items-center gap-2">
                    <a
                      href={getWhatsAppLink(enquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                      title="Open WhatsApp chat with client"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={`mailto:${enquiry.email}?subject=NEXORA STUDIO - Project Enquiry: ${enquiry.service}`}
                      className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                      title="Reply via Email"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email</span>
                    </a>

                    <button
                      onClick={() => setDeletingId(enquiry.id)}
                      className="rounded-lg p-1.5 text-neutral-500 hover:bg-rose-500/10 hover:text-rose-400 transition-colors"
                      title="Delete enquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="max-w-md w-full rounded-2xl border border-white/15 bg-[#121212] p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-rose-500" />
              Delete Enquiry?
            </h3>
            <p className="mt-2 text-sm text-neutral-400">
              Are you sure you want to permanently delete this client enquiry? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeletingId(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-neutral-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deletingId)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
