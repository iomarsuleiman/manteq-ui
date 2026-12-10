import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export type Plan = {
  priceId: string;
  name: string;
  description?: string;
  priceLabel: string;
  features: string[];
  highlighted?: boolean;
  cta?: string;
};

export function PricingPlans({ plans, checkoutPath = "/api/manteq/checkout", badge = "Popular" }: { plans: Plan[]; checkoutPath?: string; badge?: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((p) => (
        <Card key={p.priceId} data-plan={p.priceId} className={p.highlighted ? "border-primary shadow-md" : undefined}>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>{p.name}</CardTitle>
              {p.highlighted && <Badge>{badge}</Badge>}
            </div>
            {p.description && <CardDescription>{p.description}</CardDescription>}
          </CardHeader>
          <CardContent className="grid gap-4">
            <p className="text-2xl font-semibold tabular-nums">{p.priceLabel}</p>
            <ul className="grid gap-1.5 text-sm text-muted-foreground">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <form action={checkoutPath} method="post" className="w-full">
              <input type="hidden" name="price_id" value={p.priceId} />
              <Button type="submit" className="w-full" variant={p.highlighted ? "default" : "outline"}>
                {p.cta ?? "Subscribe"}
              </Button>
            </form>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
