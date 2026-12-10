import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export type SubscriptionSummary = {
  planName: string;
  status: "trialing" | "active" | "past_due" | "incomplete" | "canceled";
  amountLabel: string;
  periodEnd: string;
  cancelAtPeriodEnd: boolean;
};

const STATUS: Record<SubscriptionSummary["status"], { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  trialing: { label: "Trial", variant: "secondary" },
  active: { label: "Active", variant: "default" },
  past_due: { label: "Payment failed", variant: "destructive" },
  incomplete: { label: "Waiting for payment", variant: "outline" },
  canceled: { label: "Canceled", variant: "outline" },
};

export function SubscriptionCard({ subscription, portalPath = "/api/manteq/portal" }: { subscription: SubscriptionSummary | null; portalPath?: string }) {
  if (!subscription) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No subscription</CardTitle>
          <CardDescription>Choose a plan to get started.</CardDescription>
        </CardHeader>
      </Card>
    );
  }
  const s = STATUS[subscription.status];
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>{subscription.planName}</CardTitle>
          <Badge variant={subscription.cancelAtPeriodEnd ? "outline" : s.variant}>{subscription.cancelAtPeriodEnd ? "Ends soon" : s.label}</Badge>
        </div>
        <CardDescription>{subscription.amountLabel}</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        {subscription.status === "canceled"
          ? `Ended ${subscription.periodEnd}.`
          : subscription.cancelAtPeriodEnd
            ? `Access until ${subscription.periodEnd}. You will not be charged again.`
            : subscription.status === "past_due"
              ? "Your last payment failed. Update your card to keep access."
              : `Renews ${subscription.periodEnd}.`}
      </CardContent>
      <CardFooter>
        <form action={portalPath} method="post">
          <Button type="submit" variant={subscription.status === "past_due" ? "default" : "outline"}>
            {subscription.status === "past_due" ? "Update card" : "Manage billing"}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
