export interface ClientEndorsement {
  id: string;
  clientName: string;
  company: string;
  role: string;
  quote: string;
  projectSlug?: string;
  verified: boolean;
}

// Nexora Studio maintains a strict policy: Zero fake testimonials or fake client reviews.
// Real testimonials will be added here as client endorsements are formally approved.
export const TESTIMONIALS: ClientEndorsement[] = [];
