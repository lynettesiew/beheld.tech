import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { upsertApplicationContact } from "@/lib/hubspot";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 500 }
    );
  }

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${message}` },
      { status: 400 }
    );
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object as Stripe.PaymentIntent;
    const meta = paymentIntent.metadata;

    try {
      await upsertApplicationContact({
        firstName: meta.firstName ?? "",
        email: meta.email ?? "",
        jobTitle: meta.jobTitle ?? "",
        location: meta.location ?? "",
        linkedin: meta.linkedin ?? "",
        goal: meta.goal ?? "",
        plan: (meta.plan as "annual" | "monthly") ?? "annual",
        stripePaymentIntentId: paymentIntent.id,
      });
    } catch (err) {
      console.error("Failed to create HubSpot contact after payment:", err);
      // Still return 200 — the charge succeeded, and we don't want Stripe
      // to keep retrying the webhook for a HubSpot-side issue. Fix the
      // contact manually in HubSpot using the payment intent ID above.
    }
  }

  return NextResponse.json({ received: true });
}
