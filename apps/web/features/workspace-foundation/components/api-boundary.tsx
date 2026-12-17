import type { ReactElement } from "react";

type ApiBoundaryProps = Readonly<{
  baseUrl: string;
}>;

export const ApiBoundary = ({ baseUrl }: ApiBoundaryProps): ReactElement => (
  <footer className="mt-auto flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
    <span>API boundary</span>
    <div className="flex flex-wrap items-center gap-3">
      <code className="w-fit rounded bg-muted px-2 py-1 font-mono text-xs text-foreground">{baseUrl}</code>
      <a className="rounded border border-border px-3 py-1.5 text-foreground" href={`${baseUrl}/health`}>API health</a>
    </div>
  </footer>
);
