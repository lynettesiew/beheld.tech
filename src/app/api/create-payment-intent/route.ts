import { NextRequest, NextResponse } from "next/server";
import { stripe, APPLICATION_FEE_CENTS } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { firstName, email, jobTitle, location, linkedin, goal, plan } = body;

  if (!email || !firstName) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount: APPLICATION_FEE_CENTS,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
    receipt_email: email,
    description: "BeHeld Founding 100 application fee",
    metadata: {
      firstName: String(firstName).slice(0, 500),
      email: String(email).slice(0, 500),
      jobTitle: String(jobTitle ?? "").slice(0, 500),
      location: String(location ?? "").slice(0, 500),
      linkedin: String(linkedin ?? "").slice(0, 500),
      goal: String(goal ?? "").slice(0, 500),
      plan: String(plan ?? "annual").slice(0, 500),
    },
  });

  return NextResponse.json({ clientSecret: paymentIntent.client_secret });
}
