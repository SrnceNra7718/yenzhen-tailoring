import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Sportswear Products",
  description: "Browse Yenzhen Tailoring's basketball jerseys, volleyball uniforms, sublimation shirts, team packages, warmers, and riding sleeves.",
  alternates: { canonical: "/products" },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
