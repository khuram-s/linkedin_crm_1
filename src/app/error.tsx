"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-xl rounded-[1.75rem] border border-border/70 bg-card/90 p-8 shadow-panel">
        <div className="flex items-center gap-3 text-destructive">
          <div className="rounded-2xl bg-destructive/10 p-3">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em]">Something went wrong</p>
            <h1 className="mt-2 text-3xl text-foreground">The CRM hit an unexpected state.</h1>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {error.message || "Try the action again. If the issue persists, inspect the latest change before moving to the next phase."}
        </p>
        <Button className="mt-6" onClick={reset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      </div>
    </div>
  );
}
