import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRun } from "@/context/RunContext";

export function SettingsPage() {
  const run = useRun();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Business configuration</CardTitle>
          <CardDescription>
            Current ICP and qualification settings used for agent runs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs">
            {JSON.stringify(run.businessConfig, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
