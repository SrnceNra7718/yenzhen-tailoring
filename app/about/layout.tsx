import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Yenzhen Tailoring",
  description: "Learn about Yenzhen Tailoring's custom sublimation sportswear process for basketball teams and organizations in the Philippines.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
