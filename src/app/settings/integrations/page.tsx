import { PlugZap } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function IntegrationsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Phase 1"
        title="Integration architecture"
        description="Google Calendar and email reminders are intentionally staged behind service abstractions so the product can stay vendor-neutral as it evolves into SaaS."
      />
      <EmptyState
        icon={PlugZap}
        title="Providers are not connected yet"
        description="Phase 7 will add calendar and email reminder interfaces, placeholder implementations, and configuration surfaces without enabling production sending."
        actionLabel="See Dashboard"
        actionHref="/"
      />
    </div>
  );
}
