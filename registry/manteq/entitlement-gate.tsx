import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function EntitlementGate({ allowed, children, feature, upgradeHref = "/pricing" }: { allowed: boolean; children: ReactNode; feature: string; upgradeHref?: string }) {
  if (allowed) return <>{children}</>;
  return (
    <Card data-locked-feature={feature}>
      <CardHeader>
        <CardTitle>Upgrade to use this</CardTitle>
        <CardDescription>Your plan does not include {feature}.</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button asChild>
          <a href={upgradeHref}>See plans</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
