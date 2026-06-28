import { MemoryPanel } from "@/components/dashboard/MemoryPanel";
import { useRun } from "@/context/RunContext";

export function MemoryPage() {
  const run = useRun();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <MemoryPanel memory={run.memory} />
    </div>
  );
}
