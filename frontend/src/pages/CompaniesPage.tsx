import { CompaniesTable } from "@/components/dashboard/CompaniesTable";
import { useRun } from "@/context/RunContext";

export function CompaniesPage() {
  const run = useRun();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <CompaniesTable companies={run.companies} />
    </div>
  );
}
