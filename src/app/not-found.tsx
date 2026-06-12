import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-xl rounded-[1.75rem] border border-border/70 bg-card/90 p-8 shadow-panel">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-accent p-3 text-accent-foreground">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary">
              Route not found
            </p>
            <h1 className="mt-2 text-3xl text-foreground">This CRM page has not been built yet.</h1>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Return to the dashboard and continue from the active workflow.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Back to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
