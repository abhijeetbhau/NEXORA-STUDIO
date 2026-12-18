"use client";

import { useState, useEffect, useCallback } from "react";
import {
  MessageSquare,
  Search,
  RefreshCw,
  Phone,
  Mail,
  Building,
  Calendar,
  Trash2,
  MessageCircle,
  AlertCircle,
  Eye,
  X,
  Clock,
  Save,
} from "lucide-react";
import {
  ENQUIRY_STATUS_OPTIONS,
  type ClientEnquiry,
  type EnquiryStatus,
} from "@/lib/enquiry-types";

const STATUS_BADGE_MAP: Record<string, { label: string; classes: string }> = {
  new: {
    label: "New",
    classes: "border-blue-500/30 bg-blue-500/15 text-blue-300",
  },
  contacted: {
    label: "Contacted",
    classes: "border-cyan-500/30 bg-cyan-500/15 text-cyan-300",
  },
  in_discussion: {
    label: "In Discussion",
    classes: "border-amber-500/30 bg-amber-500/15 text-amber-300",
  },
  converted: {
    label: "Converted",
    classes: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
  },
  rejected: {
    label: "Rejected",
    classes: "border-rose-500/30 bg-rose-500/15 text-rose-300",
  },
  // Legacy fallback styles
  read: {
    label: "Contacted",
    classes: "border-cyan-500/30 bg-cyan-500/15 text-cyan-300",
  },
  in_progress: {
    label: "In Discussion",
    classes: "border-amber-500/30 bg-amber-500/15 text-amber-300",
  },
  archived: {
    label: "Rejected",
    classes: "border-white/15 bg-white/5 text-neutral-400",
  },
};

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<ClientEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Search
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Selected enquiry detail modal
  const [selectedEnquiry, setSelectedEnquiry] = useState<ClientEnquiry | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  // Status updating state
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Delete modal
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const syncSidebarUnread = (list: ClientEnquiry[]) => {
    const unreadCount = list.filter((e) => e.status === "new").length;
    window.dispatchEvent(
      new CustomEvent("nexora:enquiries-updated", { detail: { unreadCount } })
    );
  };

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiries");
      if (!res.ok) throw new Error("Failed to load enquiries");
      const data = await res.json();
      const list: ClientEnquiry[] = data.enquiries || [];
      setEnquiries(list);
      syncSidebarUnread(list);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error fetching enquiries");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/enquiries")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load enquiries");
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const list: ClientEnquiry[] = data.enquiries || [];
        setEnquiries(list);
        syncSidebarUnread(list);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Error fetching enquiries");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const openDetails = (enquiry: ClientEnquiry) => {
    setSelectedEnquiry(enquiry);
    setNotesDraft(enquiry.adminNotes || "");
  };

  const handleStatusChange = async (id: string, newStatus: EnquiryStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to update status");
      }

      const nowIso = new Date().toISOString();
      setEnquiries((prev) => {
        const next = prev.map((item) =>
          item.id === id ? { ...item, status: newStatus, updatedAt: nowIso } : item
        );
        syncSidebarUnread(next);
        return next;
      });

      if (selectedEnquiry && selectedEnquiry.id === id) {
        setSelectedEnquiry((prev) =>
          prev ? { ...prev, status: newStatus, updatedAt: nowIso } : null
        );
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedEnquiry) return;
    setSavingNotes(true);
    try {
      const res = await fetch(`/api/enquiries/${selectedEnquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: notesDraft }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save notes");
      }

      const nowIso = new Date().toISOString();
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === selectedEnquiry.id
            ? { ...item, adminNotes: notesDraft, updatedAt: nowIso }
            : item
        )
      );
      setSelectedEnquiry((prev) =>
        prev ? { ...prev, adminNotes: notesDraft, updatedAt: nowIso } : null
      );
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save notes");
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete enquiry");

      setEnquiries((prev) => {
        const next = prev.filter((item) => item.id !== id);
        syncSidebarUnread(next);
        return next;
      });
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      setDeletingId(null);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete enquiry");
    }
  };

  const getWhatsAppLink = (enquiry: ClientEnquiry) => {
    const cleanPhone = enquiry.phone.replace(/[^0-9]/g, "");
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const msg = encodeURIComponent(
      `Hello ${enquiry.name}, thank you for reaching out to NEXORA STUDIO regarding your ${enquiry.service} project. We reviewed your enquiry and would love to discuss the details.`
    );
    return `https://wa.me/${formattedPhone}?text=${msg}`;
  };

  const unreadCount = enquiries.filter((item) => item.status === "new").length;

  const filtered = enquiries.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchCompany = (item.company || "").toLowerCase().includes(q);
      const matchEmail = item.email.toLowerCase().includes(q);
      const matchPhone = item.phone.toLowerCase().includes(q);
      const matchService = item.service.toLowerCase().includes(q);
      const matchBudget = item.budget.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (
        !matchName &&
        !matchCompany &&
        !matchEmail &&
        !matchPhone &&
        !matchService &&
        !matchBudget &&
        !matchDesc
      ) {
        return false;
      }
    }
    return true;
  });

  const getStatusBadge = (status: EnquiryStatus) => {
    const config = STATUS_BADGE_MAP[status] || STATUS_BADGE_MAP.new;
    return (
      <span
        className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${config.classes}`}
      >
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Client Enquiries
            </h1>
            {unreadCount > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-mono font-bold text-rose-300">
                <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-neutral-400">
            View, manage statuses, and respond to enquiries submitted through the NEXORA STUDIO website.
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
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-[#0a0a0a] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search by client name, company, email, phone, service, or budget..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#121212] pl-10 pr-4 py-2 text-sm text-white placeholder-neutral-500 focus:border-white/30 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setStatusFilter("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === "all"
                ? "bg-white text-black font-semibold"
                : "bg-white/5 text-neutral-400 hover:text-white"
            }`}
          >
            All ({enquiries.length})
          </button>
          {ENQUIRY_STATUS_OPTIONS.map((opt) => {
            const count = enquiries.filter((e) => e.status === opt.value).length;
            return (
              <button
                key={opt.value}
                onClick={() => setStatusFilter(opt.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  statusFilter === opt.value
                    ? "bg-white text-black font-semibold"
                    : "bg-white/5 text-neutral-400 hover:text-white"
                }`}
              >
                {opt.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
          {error}
        </div>
      )}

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
              ? "No enquiries match your search or status filter."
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
                  ? "border-blue-500/35 bg-[#0c0f18]"
                  : "border-white/10 bg-[#0c0c0c] hover:border-white/20"
              } p-5`}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                {/* Left: Info */}
                <div className="space-y-2.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {enquiry.status === "new" && (
                      <span
                        className="w-2 h-2 rounded-full bg-blue-400 shrink-0"
                        title="Unread inquiry"
                      />
                    )}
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

                  {/* Contact details & timestamps row */}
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
                    <span className="flex items-center gap-1.5 text-neutral-400">
                      <Calendar className="h-3.5 w-3.5 text-neutral-500" />
                      Submitted: {formatDateTime(enquiry.createdAt)}
                    </span>
                    {enquiry.updatedAt && enquiry.updatedAt !== enquiry.createdAt && (
                      <span className="flex items-center gap-1.5 text-neutral-500">
                        <Clock className="h-3.5 w-3.5" />
                        Updated: {formatDateTime(enquiry.updatedAt)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Quick actions & Status controller */}
                <div className="flex flex-row flex-wrap lg:flex-col items-center lg:items-end justify-between gap-3 border-t lg:border-t-0 border-white/10 pt-3 lg:pt-0 shrink-0">
                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-500">Status:</span>
                    <select
                      aria-label={`Status for ${enquiry.name}`}
                      value={enquiry.status}
                      disabled={updatingId === enquiry.id}
                      onChange={(e) =>
                        handleStatusChange(enquiry.id, e.target.value as EnquiryStatus)
                      }
                      className="rounded-lg border border-white/10 bg-[#161616] px-2.5 py-1.5 text-xs font-medium text-white focus:outline-none focus:border-white/30"
                    >
                      {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Contact & Details Links */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openDetails(enquiry)}
                      className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                      title="View full inquiry details"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Details</span>
                    </button>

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

      {/* Inquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0f14] p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-xl font-bold text-white">{selectedEnquiry.name}</h2>
                  {getStatusBadge(selectedEnquiry.status)}
                </div>
                <p className="text-xs font-mono text-neutral-400 mt-1">
                  ID: {selectedEnquiry.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-lg p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white"
                aria-label="Close inquiry details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/8 space-y-1">
                <span className="text-neutral-500 font-mono uppercase block">Company / Brand</span>
                <span className="text-sm text-white font-medium">
                  {selectedEnquiry.company || "Not provided"}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/8 space-y-1">
                <span className="text-neutral-500 font-mono uppercase block">Service &amp; Budget</span>
                <span className="text-sm text-white font-medium">
                  {selectedEnquiry.service} • {selectedEnquiry.budget}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/8 space-y-1">
                <span className="text-neutral-500 font-mono uppercase block">Email</span>
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="text-sm text-blue-400 hover:underline break-all"
                >
                  {selectedEnquiry.email}
                </a>
              </div>
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/8 space-y-1">
                <span className="text-neutral-500 font-mono uppercase block">Phone / WhatsApp</span>
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="text-sm text-white hover:underline"
                >
                  {selectedEnquiry.phone}
                </a>
              </div>
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/8 space-y-1">
                <span className="text-neutral-500 font-mono uppercase block">Submitted At</span>
                <span className="text-sm text-neutral-300">
                  {formatDateTime(selectedEnquiry.createdAt)}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/8 space-y-1">
                <span className="text-neutral-500 font-mono uppercase block">Last Updated</span>
                <span className="text-sm text-neutral-300">
                  {formatDateTime(selectedEnquiry.updatedAt || selectedEnquiry.createdAt)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-neutral-400 uppercase block">
                Full Project Description
              </span>
              <div className="rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-neutral-200 leading-relaxed whitespace-pre-wrap">
                {selectedEnquiry.description}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400 uppercase">
                  Status &amp; Internal Notes
                </span>
                <select
                  aria-label="Update inquiry status"
                  value={selectedEnquiry.status}
                  disabled={updatingId === selectedEnquiry.id}
                  onChange={(e) =>
                    handleStatusChange(selectedEnquiry.id, e.target.value as EnquiryStatus)
                  }
                  className="rounded-lg border border-white/10 bg-[#161616] px-3 py-1.5 text-xs font-medium text-white focus:outline-none focus:border-white/30"
                >
                  {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add follow-up notes, call summary, or proposal link..."
                className="w-full rounded-xl border border-white/10 bg-[#14151c] p-3 text-sm text-white placeholder-neutral-500 focus:border-white/30 focus:outline-none resize-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <a
                    href={getWhatsAppLink(selectedEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${selectedEnquiry.email}?subject=NEXORA STUDIO - Project Enquiry: ${selectedEnquiry.service}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reply Email
                  </a>
                </div>

                <button
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-black hover:bg-neutral-200 disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingNotes ? "Saving..." : "Save Notes"}
                </button>
              </div>
            </div>
          </div>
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
