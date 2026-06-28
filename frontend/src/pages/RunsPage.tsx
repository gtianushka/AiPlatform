import { AlertCircle } from "lucide-react";
import { AgentTimeline } from "@/components/dashboard/AgentTimeline";
import { BusinessConfigurationForm } from "@/components/dashboard/BusinessConfigurationForm";
import { HumanApprovalPanel } from "@/components/dashboard/HumanApprovalPanel";
import { PlannerStatus } from "@/components/dashboard/PlannerStatus";
import { useRun } from "@/context/RunContext";

export function RunsPage() {
  const run = useRun();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <BusinessConfigurationForm
        goal={run.goal}
        onGoalChange={run.setGoal}
        config={run.businessConfig}
        onConfigChange={run.setBusinessConfig}
        onRun={run.startRun}
        isRunning={run.isRunning}
      />

      {run.error && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {run.error}
        </div>
      )}

      <PlannerStatus planner={run.plannerStatus} />
      <AgentTimeline steps={run.steps} />

      <HumanApprovalPanel
        phase={run.phase}
        recommendation={run.recommendation}
        approvalStatus={run.approvalStatus}
        onApprove={run.approve}
        onReject={run.reject}
      />
    </div>
  );
}
