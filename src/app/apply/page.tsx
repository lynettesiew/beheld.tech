"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import Nav from "@/components/Nav";

const STEPS = 3;

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""
);

function ProgressBar({ step }: { step: number }) {
  const label = ["Your profile", "Goals & plan", "Reserve your spot"][step - 1];
  return (
    <div className="flex flex-col gap-2.5">
      <span className="font-semibold text-[13px] tracking-[0.04em] uppercase text-sage">
        Step {step} of {STEPS} &middot; {label}
      </span>
      <div className="flex gap-1.5 w-full">
        {Array.from({ length: STEPS }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-1 rounded-full ${
              i < step ? "bg-moss" : "bg-hairline"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function TextField({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-2 mt-8">
      <label className="font-semibold text-[14px]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-[13px] bg-[#F7F5EE] border border-hairline rounded-lg text-[15px] placeholder:text-ink/40 outline-none focus:border-moss"
      />
    </div>
  );
}

function RadioRow({
  label,
  selected,
  onSelect,
  tag,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
  tag?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex items-center flex-wrap justify-between gap-x-3 gap-y-2 w-full px-4 py-3.5 rounded-lg text-left ${
        selected ? "bg-[#EEF1E9] border-2 border-moss" : "bg-white border border-hairline"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`flex items-center justify-center w-[18px] h-[18px] rounded-full border-2 shrink-0 ${
            selected ? "border-moss" : "border-hairline"
          }`}
        >
          {selected && <span className="w-[9px] h-[9px] rounded-full bg-moss" />}
        </span>
        <span className={`text-[15px] ${selected ? "font-semibold" : "opacity-70"}`}>
          {label}
        </span>
      </div>
      {tag && (
        <span className="font-bold text-[11px] tracking-[0.04em] uppercase text-moss border border-moss px-2.5 py-1 rounded-full shrink-0">
          {tag}
        </span>
      )}
    </button>
  );
}

const GOALS = [
  "Advance into a more senior, better-paid role",
  "Build independent income through consulting or products",
  "Learn AI skills that make me more valuable",
  "Find collaborators or community",
];

type FormData = {
  firstName: string;
  email: string;
  jobTitle: string;
  location: string;
  linkedin: string;
  goal: string;
  plan: "annual" | "monthly";
};

function PaymentForm({
  onError,
}: {
  onError: (message: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (!stripe || !elements) return;
    setSubmitting(true);
    onError("");

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      onError(error.message ?? "Something went wrong. Please try again.");
      setSubmitting(false);
      return;
    }

    if (paymentIntent?.status === "succeeded") {
      router.push("/apply/received");
    } else {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="mt-8">
        <PaymentElement />
      </div>
      <button
        onClick={handleSubmit}
        disabled={submitting || !stripe}
        className="flex items-center justify-center w-full py-[15px] bg-moss text-bone rounded-lg font-semibold text-[16px] mt-7 disabled:opacity-60"
      >
        {submitting ? "Processing…" : "Pay $5 & submit application"}
      </button>
    </>
  );
}

export default function ApplyPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    firstName: "",
    email: "",
    jobTitle: "",
    location: "",
    linkedin: "",
    goal: GOALS[0],
    plan: "annual",
  });
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState("");
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [step1Error, setStep1Error] = useState("");

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function goToStep1Continue() {
    if (!form.firstName.trim() || !form.email.trim()) {
      setStep1Error("First name and work email are required.");
      return;
    }
    setStep1Error("");
    setStep(2);
  }

  async function goToPayment() {
    setLoadingPayment(true);
    setPaymentError("");
    try {
      const res = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to start payment");
      setClientSecret(data.clientSecret);
      setStep(3);
    } catch (err) {
      setPaymentError(
        err instanceof Error ? err.message : "Failed to start payment"
      );
    } finally {
      setLoadingPayment(false);
    }
  }

  return (
    <main className="flex flex-col w-full min-h-screen">
      <Nav variant="simple" />
      <div className="flex flex-col items-center w-full px-6 sm:px-16 pt-16 sm:pt-20 pb-24">
        <div className="flex flex-col w-full max-w-[560px] bg-white border border-hairline rounded-xl p-8 sm:p-12">
          <ProgressBar step={step} />

          {step === 1 && (
            <>
              <h1 className="font-display font-medium text-[30px] sm:text-[34px] leading-tight mt-7">
                Tell us about you.
              </h1>
              <p className="font-body text-[16px] leading-relaxed opacity-70 mt-2.5">
                Founding 100 membership is by application — this helps us get
                to know you.
              </p>
              <TextField
                label="First name"
                placeholder="Jordan"
                value={form.firstName}
                onChange={(v) => update("firstName", v)}
              />
              <TextField
                label="Current job title"
                placeholder="Senior Product Manager"
                value={form.jobTitle}
                onChange={(v) => update("jobTitle", v)}
              />
              <TextField
                label="Work email"
                placeholder="jordan@email.com"
                type="email"
                value={form.email}
                onChange={(v) => update("email", v)}
              />
              <TextField
                label="City, state / country"
                placeholder="Brooklyn, NY, USA"
                value={form.location}
                onChange={(v) => update("location", v)}
              />
              <TextField
                label="LinkedIn profile"
                placeholder="linkedin.com/in/yourname"
                value={form.linkedin}
                onChange={(v) => update("linkedin", v)}
              />
              {step1Error && (
                <p className="text-[13px] text-[#B3261E] mt-3">{step1Error}</p>
              )}
              <button
                onClick={goToStep1Continue}
                className="flex items-center justify-center w-full py-[15px] bg-moss text-bone rounded-lg font-semibold text-[16px] mt-9"
              >
                Continue
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="font-display font-medium text-[30px] sm:text-[34px] leading-tight mt-7">
                What are you working toward?
              </h1>

              <div className="flex flex-col gap-3 mt-8">
                <label className="font-semibold text-[14px]">
                  What do you hope to achieve?
                </label>
                <div className="flex flex-col gap-2.5">
                  {GOALS.map((g) => (
                    <RadioRow
                      key={g}
                      label={g}
                      selected={form.goal === g}
                      onSelect={() => update("goal", g)}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                <label className="font-semibold text-[14px]">Choose your plan</label>
                <div className="flex flex-col gap-2.5">
                  <RadioRow
                    label="Annual — $299/year"
                    selected={form.plan === "annual"}
                    onSelect={() => update("plan", "annual")}
                    tag="Founding 100 rate"
                  />
                  <RadioRow
                    label="Monthly — $29/month for 12 months"
                    selected={form.plan === "monthly"}
                    onSelect={() => update("plan", "monthly")}
                  />
                </div>
                <p className="text-[13px] leading-relaxed opacity-55 mt-1">
                  You&apos;re one of our first 100 members — this rate is
                  locked in for as long as you stay a member. Pricing goes up
                  for everyone who joins after.
                </p>
              </div>

              {paymentError && (
                <p className="text-[13px] text-[#B3261E] mt-4">{paymentError}</p>
              )}

              <div className="flex items-center gap-5 w-full mt-9">
                <button
                  onClick={() => setStep(1)}
                  className="font-semibold text-[15px] opacity-60"
                >
                  Back
                </button>
                <button
                  onClick={goToPayment}
                  disabled={loadingPayment}
                  className="flex items-center justify-center flex-1 py-[15px] bg-moss text-bone rounded-lg font-semibold text-[16px] disabled:opacity-60"
                >
                  {loadingPayment ? "Loading…" : "Continue"}
                </button>
              </div>
            </>
          )}

          {step === 3 && clientSecret && (
            <>
              <h1 className="font-display font-medium text-[30px] sm:text-[34px] leading-tight mt-7">
                A $5 fee to reserve your spot.
              </h1>
              <p className="font-body text-[16px] leading-relaxed opacity-70 mt-2.5">
                This isn&apos;t your membership fee. If you&apos;re approved,
                it&apos;s credited toward your $299 founding membership. If
                you&apos;re not, it&apos;s fully refunded.
              </p>

              <Elements
                stripe={stripePromise}
                options={{
                  clientSecret,
                  appearance: {
                    variables: {
                      colorPrimary: "#3F5435",
                      colorBackground: "#F7F5EE",
                      colorText: "#1E2117",
                      borderRadius: "8px",
                      fontFamily: "Inter, sans-serif",
                    },
                  },
                }}
              >
                <PaymentForm onError={setPaymentError} />
              </Elements>

              {paymentError && (
                <p className="text-[13px] text-[#B3261E] mt-3">{paymentError}</p>
              )}

              <div className="flex items-center gap-2 mt-4">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="11" width="14" height="9" rx="2" stroke="#7C8F68" strokeWidth="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="#7C8F68" strokeWidth="2" />
                </svg>
                <span className="text-[13px] font-semibold text-sage">
                  Payments secured by Stripe
                </span>
              </div>

              <div className="flex items-start gap-3 w-full p-4 bg-[#EEF1E9] rounded-lg mt-6">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="9" stroke="#3F5435" strokeWidth="2" />
                  <path d="M12 8v5M12 16h.01" stroke="#3F5435" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="text-[14px] leading-relaxed">
                  <span className="font-bold">Not a membership charge.</span>{" "}
                  Your $5 goes toward your $299 founding membership if
                  approved, or is refunded in full if it&apos;s not a fit
                  right now.
                </p>
              </div>

              <button
                onClick={() => setStep(2)}
                className="font-semibold text-[15px] opacity-60 mt-7"
              >
                Back
              </button>

              <p className="text-[13px] leading-relaxed opacity-50 text-center mt-4">
                We&apos;ll review your application and follow up by email,
                typically within 3 business days.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
