import type { ReactElement } from "react";
import { Activity } from "lucide-react";
import { ApiBoundary } from "./api-boundary";
import { RuntimeFoundation } from "./runtime-foundation";

type WorkspaceFoundationProps = Readonly<{
  apiBaseUrl: string;
}>;

export const WorkspaceFoundation = ({ apiBaseUrl }: WorkspaceFoundationProps): ReactElement => (
  <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-10">
    <header className="flex items-center gap-3">
      <Activity aria-hidden="true" className="size-5" />
      <p className="text-sm font-semibold">Workspace ready</p>
    </header>
    <h1 className="mt-5 text-3xl font-semibold">The application foundation is running.</h1>
    <p className="mt-2 text-sm text-muted-foreground">Web and API runtimes are configured as separate workspace units and ready for the first vertical slice.</p>
    <RuntimeFoundation />
    <ApiBoundary baseUrl={apiBaseUrl} />
  </main>
);
