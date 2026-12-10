export const ITEMS = [
  { name: "manteq-pricing-plans", type: "registry:block", title: "Pricing plans", description: "Plan cards with a subscribe button that posts to your own server route.", file: "pricing-plans.tsx", ui: ["card", "button", "badge"], deps: [] },
  { name: "manteq-subscription-card", type: "registry:block", title: "Subscription card", description: "The customer's plan, status and a button to Manteq's customer portal.", file: "subscription-card.tsx", ui: ["card", "button", "badge"], deps: [] },
  { name: "manteq-entitlement-gate", type: "registry:block", title: "Entitlement gate", description: "Show a feature only when your server says the customer has it.", file: "entitlement-gate.tsx", ui: ["card", "button"], deps: [] },
  { name: "manteq-usage-meter", type: "registry:block", title: "Usage meter", description: "Usage this period against the plan's limit.", file: "usage-meter.tsx", ui: ["card", "progress"], deps: [] },
  { name: "manteq-routes", type: "registry:lib", title: "Billing server routes", description: "Checkout and portal routes that keep your secret key on the server.", file: "manteq-routes.ts", ui: [], deps: ["@manteq/sdk", "server-only"] },
];
