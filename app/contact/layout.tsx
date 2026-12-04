import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact and Request a Quotation",
  description: "Contact Yenzhen Tailoring to discuss custom basketball jerseys, volleyball uniforms, sublimation sportswear, and team packages.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
