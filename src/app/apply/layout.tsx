import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply — BeHeld",
  description:
    "Apply for Founding 100 membership — a $5 reservation fee holds your spot, credited toward your $299 founding rate if approved.",
};

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
