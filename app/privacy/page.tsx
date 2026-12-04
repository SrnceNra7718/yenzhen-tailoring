import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Yenzhen Tailoring handles information submitted through its website inquiry form.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-32 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
      <p className="mt-6 text-muted-foreground">Yenzhen Tailoring uses website inquiry information only to respond to customer questions and discuss requested custom sportswear. Submitted details are not sold or used for unrelated marketing.</p>
      <h2 className="mt-10 text-xl font-semibold">Website inquiries</h2>
      <p className="mt-3 text-muted-foreground">An inquiry may include a name, email address, phone number, team or organization name, product category, quantity, deadline, and project message. Please do not submit sensitive personal information.</p>
    </main>
  );
}
