export type EnquiryStatus =
  | "new"
  | "contacted"
  | "in_discussion"
  | "converted"
  | "rejected"
  | "read"
  | "in_progress"
  | "archived";

export const ENQUIRY_STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_discussion", label: "In Discussion" },
  { value: "converted", label: "Converted" },
  { value: "rejected", label: "Rejected" },
];

export const VALID_ENQUIRY_STATUSES = new Set<EnquiryStatus>([
  "new",
  "contacted",
  "in_discussion",
  "converted",
  "rejected",
  "read",
  "in_progress",
  "archived",
]);

export interface ClientEnquiry {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
}
