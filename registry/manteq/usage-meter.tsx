import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function UsageMeter({ label, used, limit, unit = "" }: { label: string; used: number; limit: number | null; unit?: string }) {
  const pct = limit && limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{label}</CardTitle>
        <CardDescription className="tabular-nums">
          {used.toLocaleString("en-US")}
          {limit === null ? ` ${unit} (unlimited)` : ` / ${limit.toLocaleString("en-US")} ${unit}`}
        </CardDescription>
      </CardHeader>
      {limit !== null && (
        <CardContent>
          <Progress value={pct} aria-label={`${label}: ${pct}% used`} />
        </CardContent>
      )}
    </Card>
  );
}
