import "server-only";

import { Manteq } from "@manteq/sdk";

const manteq = () => new Manteq({ apiKey: process.env.MANTEQ_API_KEY! });

export function checkoutRoute(opts: { allowedPriceIds: string[]; successUrl: string; currentUser: (req: Request) => Promise<{ id: string; email: string } | null> }) {
  return async (req: Request) => {
    const form = await req.formData();
    const priceId = String(form.get("price_id") ?? "");
    if (!opts.allowedPriceIds.includes(priceId)) return new Response("Unknown plan", { status: 400 });
    const user = await opts.currentUser(req);
    const checkout = await manteq().checkouts.create({ price_id: priceId, success_url: opts.successUrl, ...(user ? { customer_reference: user.id, customer_email: user.email } : {}) });
    return Response.redirect(String((checkout as { url: string }).url), 303);
  };
}

export function portalRoute(opts: { returnUrl: string; currentCustomer: (req: Request) => Promise<string | null> }) {
  return async (req: Request) => {
    const customerId = await opts.currentCustomer(req);
    if (!customerId) return new Response("Sign in first", { status: 401 });
    const session = await manteq().customerPortal.createSession({ customer_id: customerId, return_url: opts.returnUrl });
    return Response.redirect(session.url, 303);
  };
}
