import { CalendarClock } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function FollowUpsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Phase 1"
        title="Follow-up system foundation"
        description="The dedicated follow-up inbox lands in Phase 5. This route exists now so the shell, navigation, and information architecture are ready."
      />
      <EmptyState
        icon={CalendarClock}
        title="Follow-up queues are staged"
        description="Upcoming work will add overdue, due-today, upcoming, and recurring follow-up views with urgency styling and completion workflows."
        actionLabel="Review Contacts"
        actionHref="/contacts"
      />
    </div>
  );
}
