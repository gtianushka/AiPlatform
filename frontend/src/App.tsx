import { Sidebar } from "@/components/dashboard/Sidebar";
import { RunProvider } from "@/context/RunContext";
import { useAgentRun } from "@/hooks/useAgentRun";
import { useNavigation } from "@/hooks/useNavigation";
import { resolvePage } from "@/navigation/pageRegistry";

export default function App() {
  const run = useAgentRun();
  const { path, navigate } = useNavigation();
  const page = resolvePage(path);
  const PageComponent = page.component;

  return (
    <RunProvider value={run}>
      <div className="flex min-h-screen bg-background">
        <Sidebar activePath={path} onNavigate={navigate} />

        <div className="flex flex-1 flex-col overflow-hidden">
          <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-6">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">{page.label}</h1>
              <p className="text-xs text-muted-foreground">
                B2B discovery
              </p>
            </div>
            {run.plannerStatus.runId && (
              <code className="hidden rounded-lg bg-muted px-2 py-1 text-[10px] sm:block">
                {run.plannerStatus.runId}
              </code>
            )}
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <PageComponent />
          </main>
        </div>
      </div>
    </RunProvider>
  );
}
