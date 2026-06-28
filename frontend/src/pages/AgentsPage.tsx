import { AgentTimeline } from "@/components/dashboard/AgentTimeline";
import { PlannerStatus } from "@/components/dashboard/PlannerStatus";
import { useRun } from "@/context/RunContext";

export function AgentsPage() {
  const run = useRun();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PlannerStatus planner={run.plannerStatus} />
      <AgentTimeline steps={run.steps} />
    </div>
  );
}
