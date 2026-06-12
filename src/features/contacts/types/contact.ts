export const leadStatusOptions = [
  "NEW_LEAD",
  "CONNECTION_SENT",
  "CONNECTED",
  "CONTACTED",
  "REPLIED",
  "DISCOVERY_CALL",
  "PROPOSAL_SENT",
  "NEGOTIATION",
  "CLIENT_WON",
  "LOST",
] as const;

export type LeadStatus = (typeof leadStatusOptions)[number];

export type ContactRecord = {
  id: string;
  fullName: string;
  linkedinUrl: string | null;
  company: string | null;
  jobTitle: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  notes: string | null;
  tags: string[];
  leadStatus: LeadStatus;
  lastConversationDate: string | null;
  nextFollowUpDate: string | null;
  createdAt: string;
  updatedAt: string;
};
