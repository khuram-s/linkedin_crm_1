import { Files } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function ImportsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Phase 1"
        title="CSV workflow foundation"
        description="CSV import and export arrive in Phase 6. The route and UX framing are prepared now so the later implementation can plug into a stable shell."
      />
      <EmptyState
        icon={Files}
        title="Import wizard comes later"
        description="The upcoming workflow will support upload, field mapping, row validation, error review, and commit confirmation for contact records."
        actionLabel="Open Dashboard"
        actionHref="/"
      />
    </div>
  );
}
