"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";

const STEPS = 3;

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
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-2 mt-8">
      <label className="font-semibold text-[14px]">{label}</label>
      <input
        type={type}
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

export default function ApplyPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState(GOALS[0]);
  const [plan, setPlan] = useState<"annual" | "monthly">("annual");

  function submit() {
    router.push("/apply/received");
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
              <TextField label="First name" placeholder="Jordan" />
              <TextField label="Current job title" placeholder="Senior Product Manager" />
              <TextField label="Work email" placeholder="jordan@email.com" type="email" />
              <TextField label="City, state / country" placeholder="Brooklyn, NY, USA" />
              <TextField label="LinkedIn profile" placeholder="linkedin.com/in/yourname" />
              <button
                onClick={() => setStep(2)}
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
                    <RadioRow key={g} label={g} selected={goal === g} onSelect={() => setGoal(g)} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                <label className="font-semibold text-[14px]">Choose your plan</label>
                <div className="flex flex-col gap-2.5">
                  <RadioRow
                    label="Annual — $299/year"
                    selected={plan === "annual"}
                    onSelect={() => setPlan("annual")}
                    tag="Founding 100 rate"
                  />
                  <RadioRow
                    label="Monthly — $29/month for 12 months"
                    selected={plan === "monthly"}
                    onSelect={() => setPlan("monthly")}
                  />
                </div>
                <p className="text-[13px] leading-relaxed opacity-55 mt-1">
                  You&apos;re one of our first 100 members — this rate is
                  locked in for as long as you stay a member. Pricing goes up
                  for everyone who joins after.
                </p>
              </div>

              <div className="flex items-center gap-5 w-full mt-9">
                <button
                  onClick={() => setStep(1)}
                  className="font-semibold text-[15px] opacity-60"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center justify-center flex-1 py-[15px] bg-moss text-bone rounded-lg font-semibold text-[16px]"
                >
                  Continue
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="font-display font-medium text-[30px] sm:text-[34px] leading-tight mt-7">
                A $5 fee to reserve your spot.
              </h1>
              <p className="font-body text-[16px] leading-relaxed opacity-70 mt-2.5">
                This isn&apos;t your membership fee. If you&apos;re approved,
                it&apos;s credited toward your $299 founding membership. If
                you&apos;re not, it&apos;s fully refunded.
              </p>

              <TextField label="Card details" placeholder="4242 4242 4242 4242" />
              <div className="flex gap-2.5 mt-2.5">
                <input
                  placeholder="MM / YY"
                  className="flex-1 px-4 py-[13px] bg-[#F7F5EE] border border-hairline rounded-lg text-[15px] placeholder:text-ink/40 outline-none focus:border-moss"
                />
                <input
                  placeholder="CVC"
                  className="flex-1 px-4 py-[13px] bg-[#F7F5EE] border border-hairline rounded-lg text-[15px] placeholder:text-ink/40 outline-none focus:border-moss"
                />
              </div>
              <div className="flex items-center gap-2 mt-2.5">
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

              <div className="flex items-center gap-5 w-full mt-7">
                <button
                  onClick={() => setStep(2)}
                  className="font-semibold text-[15px] opacity-60"
                >
                  Back
                </button>
                <button
                  onClick={submit}
                  className="flex items-center justify-center flex-1 py-[15px] bg-moss text-bone rounded-lg font-semibold text-[16px]"
                >
                  Pay $5 &amp; submit application
                </button>
              </div>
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
