import type { Metadata } from "next";
import { LandingPage } from "@/app/_components/landing-page";

export const metadata: Metadata = {
  title: "Custom Team Uniform Packages Philippines",
  description: "Request coordinated custom team uniform packages with jerseys, shorts, warmers, and sublimated team branding from Yenzhen Tailoring.",
  alternates: { canonical: "/custom-team-uniform-packages" },
};

export default function Page() {
  return <LandingPage h1="Custom Team Uniform Packages" intro="Coordinate jerseys, shorts, warmers, and related sportswear into a complete team look for basketball and other organizations." category="Package" features={["Coordinated designs", "Size management", "Jersey and shorts", "Optional warmer pieces"]} faqs={[
    { question: "What can be included in a package?", answer: "Available items vary by project. Discuss jerseys, shorts, warmers, and other pieces when requesting a quotation." },
  ]} />;
}
