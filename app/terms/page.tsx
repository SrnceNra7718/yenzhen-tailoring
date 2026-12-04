import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Website and quotation terms for Yenzhen Tailoring custom sportswear inquiries.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-32 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Terms of Service</h1>
      <p className="mt-6 text-muted-foreground">Product examples shown on this website are portfolio references. Sizes, materials, production timelines, and final pricing must be confirmed through a quotation before an order is placed.</p>
      <h2 className="mt-10 text-xl font-semibold">Artwork and approval</h2>
      <p className="mt-3 text-muted-foreground">Customers are responsible for confirming artwork, names, numbers, sizes, and specifications shown in the approved proof before production begins.</p>
    </main>
  );
}
