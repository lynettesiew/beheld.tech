export type ApplicationData = {
  firstName: string;
  email: string;
  jobTitle: string;
  location: string;
  linkedin: string;
  goal: string;
  plan: "annual" | "monthly";
  stripePaymentIntentId: string;
};

const HUBSPOT_API_BASE = "https://api.hubapi.com";

/**
 * Creates or updates a HubSpot contact for a submitted application.
 * No-ops with a warning if HUBSPOT_ACCESS_TOKEN isn't configured yet,
 * so the Stripe charge flow can be tested independently.
 */
export async function upsertApplicationContact(data: ApplicationData) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) {
    console.warn(
      "HUBSPOT_ACCESS_TOKEN not set — skipping HubSpot contact creation for",
      data.email
    );
    return { skipped: true };
  }

  const res = await fetch(`${HUBSPOT_API_BASE}/crm/v3/objects/contacts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      properties: {
        email: data.email,
        firstname: data.firstName,
        jobtitle: data.jobTitle,
        beheld_location: data.location,
        beheld_linkedin: data.linkedin,
        beheld_goal: data.goal,
        beheld_plan: data.plan,
        beheld_application_status: "pending_review",
        beheld_stripe_payment_intent_id: data.stripePaymentIntentId,
      },
    }),
  });

  if (!res.ok) {
    // 409 means a contact with this email already exists — update it instead.
    if (res.status === 409) {
      return updateExistingContact(data, token);
    }
    const body = await res.text();
    throw new Error(`HubSpot contact creation failed (${res.status}): ${body}`);
  }

  return res.json();
}

async function updateExistingContact(data: ApplicationData, token: string) {
  const res = await fetch(
    `${HUBSPOT_API_BASE}/crm/v3/objects/contacts/${encodeURIComponent(data.email)}?idProperty=email`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        properties: {
          firstname: data.firstName,
          jobtitle: data.jobTitle,
          beheld_location: data.location,
          beheld_linkedin: data.linkedin,
          beheld_goal: data.goal,
          beheld_plan: data.plan,
          beheld_application_status: "pending_review",
          beheld_stripe_payment_intent_id: data.stripePaymentIntentId,
        },
      }),
    }
  );

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HubSpot contact update failed (${res.status}): ${body}`);
  }

  return res.json();
}
