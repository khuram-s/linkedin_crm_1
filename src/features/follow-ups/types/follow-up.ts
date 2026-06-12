export const followUpStatuses = ["PENDING", "COMPLETED", "SKIPPED"] as const;

export type FollowUpStatus = (typeof followUpStatuses)[number];

export type FollowUpRecord = {
  id: string;
  contactId: string;
  title: string;
  description: string | null;
  dueAt: string;
  completedAt: string | null;
  recurrenceRule: string | null;
  reminderChannel: "IN_APP" | "EMAIL" | "CALENDAR";
  status: FollowUpStatus;
  createdAt: string;
  updatedAt: string;
};
